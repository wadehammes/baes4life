# Repository rulesets

GitHub **rulesets** for **`staging`** (trunk) and **`main`** (production). Policy summary in [`docs/handbook/platform.md`](../../docs/handbook/platform.md#branching-and-github-rulesets).

| File | Ruleset | ID |
| --- | --- | --- |
| `production-main.json` | Production — main | 28844373 |
| `trunk-staging-protect-ref.json` | Trunk — staging (protect ref) | 28844370 |
| `trunk-staging-pr-ci.json` | Trunk — staging (PR & CI) | 28844371 |

Apply after editing JSON (requires admin auth):

```bash
gh api --method PUT repos/wadehammes/baes4life/rulesets/28844373 --input .github/rulesets/production-main.json
gh api --method PUT repos/wadehammes/baes4life/rulesets/28844370 --input .github/rulesets/trunk-staging-protect-ref.json
gh api --method PUT repos/wadehammes/baes4life/rulesets/28844371 --input .github/rulesets/trunk-staging-pr-ci.json
```

Updates use `PUT repos/wadehammes/baes4life/rulesets/<id> --input …`.

List live rulesets: `gh api repos/wadehammes/baes4life/rulesets`