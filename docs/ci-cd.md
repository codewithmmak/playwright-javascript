# CI/CD

This framework runs on GitHub Actions with Bun. Three workflows cover pull requests, nightly runs, and production
checks. Each job uses a GitHub Environment, which scopes the credentials to that environment.

## Workflows

| Workflow         | File                               | Trigger                          | Environment                 | Tests                        |
| ---------------- | ---------------------------------- | -------------------------------- | --------------------------- | ---------------------------- |
| CI               | `.github/workflows/ci.yml`         | pull request and push to `main`  | `dev`                       | format check, lint, `@smoke` |
| Nightly          | `.github/workflows/nightly.yml`    | 02:00 UTC daily, or manual       | `qa` and `staging` (matrix) | `@smoke` and `@integration`  |
| Production smoke | `.github/workflows/prod-smoke.yml` | 06:00 UTC on weekdays, or manual | `production`                | `@prod` only                 |

```mermaid
flowchart TD
    PR["Pull request to main"] --> CI["ci.yml: format, lint, @smoke on dev"]
    PUSH["Push to main"] --> CI
    SCHED1["Schedule 02:00 UTC"] --> NIGHT["nightly.yml: matrix qa, staging"]
    MANUAL1["Manual run"] --> NIGHT
    SCHED2["Schedule weekdays 06:00 UTC"] --> PROD["prod-smoke.yml: @prod on production"]
    MANUAL2["Manual run"] --> PROD
    CI --> ART["Upload reports/ artifact"]
    NIGHT --> ART
    PROD --> ART
```

_Text alternative:_ pull requests and pushes to `main` run CI on the `dev` environment. A nightly schedule runs smoke and
integration tests on `qa` and `staging`. A weekday schedule runs `@prod` tests on `production`. All three upload
`reports/` as an artifact.

## Environments and secrets

Each job selects a GitHub Environment with `environment:`. The environment's secrets are the only credentials the job
can read.

| GitHub Environment | Secrets                        | Protection                     |
| ------------------ | ------------------------------ | ------------------------------ |
| `dev`              | `E2E_USERNAME`, `E2E_PASSWORD` | none                           |
| `qa`               | `E2E_USERNAME`, `E2E_PASSWORD` | none                           |
| `staging`          | `E2E_USERNAME`, `E2E_PASSWORD` | optional                       |
| `production`       | `E2E_USERNAME`, `E2E_PASSWORD` | required reviewers recommended |

Set them up once. Replace `<owner>/<repo>` with the repository, for example `codewithmmak/playwright-javascript`.

```bash
# Create the environments (idempotent)
gh api --method PUT repos/<owner>/<repo>/environments/dev
gh api --method PUT repos/<owner>/<repo>/environments/qa
gh api --method PUT repos/<owner>/<repo>/environments/staging
gh api --method PUT repos/<owner>/<repo>/environments/production

# Set secrets. gh prompts for the value, so it is not stored in shell history.
gh secret set E2E_USERNAME --env dev --repo <owner>/<repo>
gh secret set E2E_PASSWORD --env dev --repo <owner>/<repo>
```

Repeat the two `gh secret set` commands for `qa`, `staging`, and `production` with the accounts for each environment.

**Required reviewers for production:** set them in _Settings → Environments → production → Required reviewers_. The API
needs reviewer IDs, so the UI is simpler. If reviewers are required, a scheduled `prod-smoke` run waits for approval
before it starts. Decide whether that is what you want before you enable it.

**Remove old secrets.** Repository secrets `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD` were used before this layout.
Delete them once the `dev` environment has `E2E_*` secrets:

```bash
gh secret delete ORANGEHRM_USERNAME --repo <owner>/<repo>
gh secret delete ORANGEHRM_PASSWORD --repo <owner>/<repo>
```

**Forks:** pull requests from forks do not receive environment secrets, so the test steps fail for them. This is expected.

## Branch protection

Protect `main` so that merges require the CI check to pass:

1. _Settings → Branches → Add branch protection rule_ for `main`.
2. Enable _Require status checks to pass before merging_.
3. Add the check **Format, lint, and smoke tests (dev)**. It appears after the first CI run.
4. Optionally require one approving review.

Do not turn this on until the CI check is green on `main`. A required check that fails blocks every pull request.

## Job steps

Every workflow follows the same pattern:

1. `actions/checkout` (pinned to a commit SHA)
2. `oven-sh/setup-bun` and `bun install --frozen-lockfile`
3. `bunx playwright install --with-deps chromium`
4. The test command, with `TEST_ENV` and the environment's secrets
5. `actions/upload-artifact` for `reports/`, always, retained for 14 to 30 days

Permissions are `contents: read`. Actions are pinned to commit SHAs. Renovate updates the pins, with a comment naming
the version (see `renovate.json`).

## Reports

Each run uploads an artifact named for the workflow, the environment, and the run ID. Download it from the run summary.
Open `monocart/index.html` from the artifact to view the report. See [reporting.md](reporting.md) when it exists.

## Troubleshooting

| Symptom                                        | Likely cause                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------- |
| `Set E2E_USERNAME and E2E_PASSWORD` in the log | The environment is missing secrets, or the job did not select an environment    |
| Job waits at "Waiting for approval"            | The `production` environment has required reviewers and this is a scheduled run |
| CI fails only on a fork pull request           | Forks do not receive secrets (expected)                                         |
| `bun install --frozen-lockfile` fails          | `bun.lock` is out of date. Run `bun install` locally and commit the lockfile    |
