## Summary

<!-- What changed, and why. Link the issue if there is one. -->

## Checks

- [ ] `bun run format:check` passes
- [ ] `bun run lint` passes
- [ ] The CI check passes (Format check, Lint, Smoke tests, CI)
- [ ] New or changed tests are tagged (`@smoke`, `@integration`, or `@prod`)
- [ ] Any `@prod` test is read-only and cannot lock an account

## Docs

- [ ] README and the relevant file in `docs/` are updated, if scripts, environments, tags, or quality gates changed

## Security

- [ ] No credentials, `.env` files, session files, or reports are committed
- [ ] Changes to `.github/workflows` keep permissions minimal and actions pinned to commit SHAs
