#!/usr/bin/env node
// Runs Biome on the edited file before and after each edit, and tells the agent
// about any handbook rule (the plugins in tools/biome/plugins/) the edit broke
// that the file didn't already break. Editing an older file that already breaks
// a rule still works; only new breaks are reported.
//
//   lint-handbook-edit.mjs before   (pre tool use: records what Biome reports now)
//   lint-handbook-edit.mjs after    (post tool use: reports what the edit added)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
} from "node:path";

const TOOLING = "cursor";
const HANDBOOK_RULES = new Set([
  "plugin",
  "lint/style/noEnum",
  "lint/style/noRestrictedImports",
  "lint/performance/noBarrelFile",
  "lint/performance/noReExportAll",
  "lint/suspicious/noLeakedRender",
  "lint/suspicious/noExplicitAny",
  "lint/suspicious/useExpect",
  "lint/suspicious/noConditionalExpect",
  "lint/suspicious/noFocusedTests",
  "lint/suspicious/noSkippedTests",
  "lint/a11y/useSemanticElements",
  "lint/a11y/useFocusableInteractive",
  "lint/a11y/noStaticElementInteractions",
  "lint/a11y/noNoninteractiveElementInteractions",
]);

const readPayload = () => {
  try {
    return JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return {};
  }
};

// Biome fails on a path that goes through a symlink (macOS /var, for one), so
// work with real paths. A file a Write is about to create doesn't exist yet.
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
const toolInput = payload.tool_input ?? {};
const rawPath = toolInput.file_path ?? toolInput.path ?? "";
const filePath = rawPath ? realPath(resolve(projectDir, rawPath)) : "";

const isLintedFile = (path) => {
  const fromRoot = relative(projectDir, path);

  return (
    path !== "" &&
    !fromRoot.startsWith("..") &&
    !isAbsolute(fromRoot) &&
    !fromRoot.split("/").includes("node_modules") &&
    /\.(?:tsx?|css)$/.test(path) &&
    !path.endsWith(".d.ts")
  );
};

const decode = (text) =>
  text
    .replaceAll("%0D", "")
    .replaceAll("%0A", " ")
    .replaceAll("%3A", ":")
    .replaceAll("%2C", ",")
    .replaceAll("%25", "%");

const biomeOutput = (path) => {
  try {
    return execFileSync(
      biomeBin,
      ["lint", path, "--reporter=github", "--max-diagnostics=none"],
      {
        cwd: projectDir,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      },
    );
  } catch (error) {
    return typeof error.stdout === "string" ? error.stdout : "";
  }
};

const handbookDiagnostics = (path) =>
  existsSync(path)
    ? biomeOutput(path)
        .split("\n")
        .map((line) =>
          line.match(
            /^::(?:error|warning|notice) title=([^,]+),.*?,line=(\d+),.*?::(.*)$/,
          ),
        )
        .filter((match) => match && HANDBOOK_RULES.has(match[1]))
        .map(([, rule, line, message]) => ({
          key: `${rule}: ${decode(message)}`,
          line: Number(line),
          message: decode(message),
        }))
    : [];

const countsByKey = (diagnostics) =>
  diagnostics.reduce(
    (counts, { key }) => ({ ...counts, [key]: (counts[key] ?? 0) + 1 }),
    {},
  );

const stateDir = () => {
  try {
    const gitDir = execFileSync("git", ["rev-parse", "--git-dir"], {
      cwd: projectDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();

    return join(resolve(projectDir, gitDir), "kickoff-handbook-lint");
  } catch {
    return join(tmpdir(), "kickoff-handbook-lint");
  }
};

const stateFile = () => {
  const edit =
    payload.tool_use_id ||
    `${payload.session_id ?? payload.conversation_id ?? "session"}:${filePath}`;

  return join(
    stateDir(),
    `${createHash("sha256").update(edit).digest("hex").slice(0, 16)}.json`,
  );
};

const recordBaseline = () => {
  const file = stateFile();
  mkdirSync(join(file, ".."), { recursive: true });
  writeFileSync(file, JSON.stringify(countsByKey(handbookDiagnostics(filePath))));
};

const readBaseline = () => {
  const file = stateFile();

  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  } finally {
    rmSync(file, { force: true });
  }
};

const newViolations = () => {
  const baseline = readBaseline();

  if (baseline === null) {
    return [];
  }

  const after = handbookDiagnostics(filePath);
  const afterCounts = countsByKey(after);

  return Object.keys(afterCounts)
    .filter((key) => afterCounts[key] > (baseline[key] ?? 0))
    .map((key) => {
      const matching = after.filter((diagnostic) => diagnostic.key === key);
      const lines = matching.map((diagnostic) => diagnostic.line).join(", ");

      return `${matching[0].message} (line ${lines})`;
    });
};

const report = (reasons) => {
  const reason = `This edit to ${relative(projectDir, filePath)} broke a handbook rule that Biome checks. Fix it before moving on:\n- ${reasons.join("\n- ")}`;

  process.stdout.write(
    JSON.stringify(
      TOOLING === "cursor"
        ? { additional_context: reason }
        : { decision: "block", reason },
    ),
  );
};

const main = () => {
  if (!isLintedFile(filePath) || !existsSync(biomeBin)) {
    return;
  }

  if (process.argv[2] === "before") {
    recordBaseline();
    return;
  }

  const reasons = newViolations();

  if (reasons.length > 0) {
    report(reasons);
  }
};

main();
