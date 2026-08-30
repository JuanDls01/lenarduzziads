# Animation improvement plans

Plans are based on commit `e76f55d` and must be executed in order.

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | Show scroll reveals immediately for reduced motion | MEDIUM | TODO |
| 002 | Align scroll-reveal duration with the shared token | MEDIUM | TODO |
| 003 | Gate and shorten coverage-image hover | MEDIUM | TODO |

## Recommended order

1. Execute 001 first so reduced-motion behavior is correct independently of
   all visual polish.
2. Execute 002 next; it changes only normal-motion reveal timing.
3. Execute 003 last; it is independent of the reveal changes.

## Dependencies

- Plan 002 relies on the existing `--duration-enter` token in
  `src/app/globals.css`; it does not depend on plan 001.
- Plan 003 relies on the existing `--duration-ui` and `--ease-out-strong`
  tokens; it does not depend on plans 001 or 002.

## Reconciled finding

The audit's former filter-blur finding is already resolved in the current
working tree: the active `.reveal` rules no longer animate `filter`. No plan is
needed for it.
