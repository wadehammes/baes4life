#!/usr/bin/env bash
set -euo pipefail

root="$(pwd)"
map_file="$root/docs/handbook/llms.md"

[ -f "$map_file" ] || exit 0

jq -n '{
  additional_context: "Handbook: docs/handbook/ — route all work via docs/handbook/llms.md before editing (AGENTS.md + .cursor/rules/baes4life-handbook.mdc). Wedding copy + Zola: static-content.md + integrations.md. Per-edit: handbook-pre-edit-reminder + handbook-sync-nudge; end-of-turn: handbook-drift-check.mjs, lint-all-check.sh."
}'

exit 0
