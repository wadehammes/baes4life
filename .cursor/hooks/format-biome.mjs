#!/usr/bin/env node
// Formats with Biome the way CI checks it, so an agent's work never fails
// `pnpm lint:ci` on formatting alone. Formatting and import sorting only: the
// lint fixes stay off, so an import an agent adds before using it survives.
//
//   format-biome.mjs edit   (post tool use: formats the file the agent edited)
//   format-biome.mjs stop   (stop: formats every changed file, including ones a
//                            shell command wrote, and asks the agent to keep
//                            the result)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path";

const TOOLING = "cursor";
const FORMATTED = /\.(?:tsx?|mts|cts|css)$/;

const readPayload = () => {
  try {
    return JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return {};
  }
};

// Biome fails on a path that goes through a symlink (macOS /var, for one), so
// work with real paths.
const realPath = (path) => {
  try {
    return realpathSync(path);
  } catch {
    try {
      return join(realpathSync(dirname(path)), basename(path));
    } catch {
      return path;
    }
  }
};

const payload = readPayload();
const projectDir = realPath(
  process.env.CLAUDE_PROJECT_DIR ||
    payload.workspace_roots?.[0] ||
    payload.cwd ||
    process.cwd(),
);
const biomeBin = join(projectDir, "node_modules/.bin/biome");

const isFormattedFile = (path) => {
  const fromRoot = relative(projectDir, path);

  return (
    path !== "" &&
    !fromRoot.startsWith("..") &&
    !isAbsolute(fromRoot) &&
    !fromRoot.split("/").includes("node_modules") &&
    FORMATTED.test(path) &&
    existsSync(path)
  );
};

const format = (paths) => {
  try {
    execFileSync(
      biomeBin,
      [
        "check",
        "--write",
        "--linter-enabled=false",
        "--no-errors-on-unmatched",
        ...paths,
      ],
      { cwd: projectDir, stdio: "ignore" },
    );
  } catch {
    // A file Biome can't parse stays as it is; the linter reports why.
  }
};

const changedFiles = () => {
  try {
    const records = execFileSync(
      "git",
      ["status", "--porcelain", "-z", "--untracked-files=all"],
      { cwd: projectDir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).split("\0");
    const files = [];

    for (let index = 0; index < records.length; index += 1) {
      const record = records[index];

      if (record.length > 3) {
        files.push(join(projectDir, record.slice(3)));
      }
      // A rename or copy lists its old path next; skip it.
      if (/^[RC]/.test(record)) {
        index += 1;
      }
    }

    return files.filter(isFormattedFile);
  } catch {
    return [];
  }
};

const hash = (path) =>
  createHash("sha256").update(readFileSync(path)).digest("hex");

const formatOnEdit = () => {
  const toolInput = payload.tool_input ?? {};
  const rawPath = toolInput.file_path ?? toolInput.path ?? "";
  const filePath = rawPath ? realPath(resolve(projectDir, rawPath)) : "";

  if (isFormattedFile(filePath)) {
    format([filePath]);
  }
};

const formatOnStop = () => {
  if (payload.stop_hook_active) {
    return;
  }

  const files = changedFiles();

  if (files.length === 0) {
    return;
  }

  const before = files.map(hash);
  format(files);
  const reformatted = files
    .filter((file, index) => hash(file) !== before[index])
    .map((file) => relative(projectDir, file));

  if (reformatted.length === 0) {
    return;
  }

  const reason = `Biome formatted files you changed, the same way CI checks them: ${reformatted.join(", ")}. Keep these changes in your work, and if you already committed, amend the commit.`;

  process.stdout.write(
    JSON.stringify(
      TOOLING === "cursor"
        ? { followup_message: reason }
        : { decision: "block", reason },
    ),
  );
};

const main = () => {
  if (!existsSync(biomeBin)) {
    return;
  }

  if (process.argv[2] === "stop") {
    formatOnStop();
    return;
  }

  formatOnEdit();
};

main();
