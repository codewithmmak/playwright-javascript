# Architecture decision records

Each record explains one significant decision: the context, what was decided, and the consequences. Records are
numbered and not edited after they are accepted. If a decision changes, add a new record that supersedes the old one.

| Record                                  | Title                                  | Status   |
| --------------------------------------- | -------------------------------------- | -------- |
| [0001](0001-javascript-and-bun.md)      | JavaScript and Bun for the framework   | accepted |
| [0002](0002-monocart-over-allure.md)    | Monocart instead of Allure for reports | accepted |
| [0003](0003-production-safety-guard.md) | Layered protection for production runs | accepted |

Template for a new record:

```markdown
# NNNN: Title

Status: proposed | accepted | superseded by NNNN

## Context

What problem or constraint led to this decision?

## Decision

What did we decide?

## Consequences

What becomes easier, and what becomes harder?
```
