# T3 — Fallback Validation

## Validation — PASS

**Date**: 2026-12-11
**Spec**: `.specs/features/t3-fallback/spec.md`
**Diff range**: `988960f17340e17307405b51ca97484f56cbf555..e97685f903e4f4f323e1515359f18c98bedd029b`
**Verifier**: independent verifier; not the T3 author

## Task Completion

| Task | Status | Notes |
|---|---|---|
| T3 — fallback e entradas inválidas | ✅ Implemented | Independently checked against all 12 spec criteria. |

## Spec-Anchored Acceptance Criteria

| Criterion | Spec-defined outcome | Evidence (`file:line` + assertion) | Result |
|---|---|---|---|
| FALLBACK-01: exact `exchange` | `resolveRoute("exchange") === "exchange"` | `web/src/lib/resolve-route.test.mjs:7,24-26` — table case with expected `"exchange"` is checked by `assert.equal(resolveRoute(value), expected, description)` | ✅ PASS |
| FALLBACK-02: exact `human` | `resolveRoute("human") === "human"` | `web/src/lib/resolve-route.test.mjs:8,24-26` — expected `"human"` is asserted against the function result | ✅ PASS |
| FALLBACK-03: all other inputs, including nullish, primitives, objects, arrays, blank/space strings, and prototype-like keys | Return `"human"` | `web/src/lib/resolve-route.test.mjs:9-21,24-26` — all table expectations are `"human"` and each is asserted | ✅ PASS |
| FALLBACK-04: select human from start or T2 | Show exact title and support-routing simulation text | `web/scripts/check-flow.mjs:61-65,105-108,156-160` — exact heading/text counts asserted after keyboard activation from both routes | ✅ PASS |
| FALLBACK-05: human state actions | Only “Voltar ao início” among buttons, plus existing home link | `web/scripts/check-flow.mjs:33-43,61-65` — exact button set and one home link asserted | ✅ PASS |
| FALLBACK-06: simulation notice in all states | Exactly one visible literal notice per state | `web/scripts/check-flow.mjs:14,45-50,53-65,134-143` — exact text count `1` and visibility checked in start, human, and exchange | ✅ PASS |
| FALLBACK-07: start actions | Only exchange and human actions, plus existing home link | `web/scripts/check-flow.mjs:53-58` — exact button set asserted | ✅ PASS |
| FALLBACK-08: T2 actions and provenance | Only reset and human actions, plus home; retain response and policy metadata | `web/scripts/check-flow.mjs:121-136` — exact response and each provenance value asserted visible; exact controls asserted | ✅ PASS |
| FALLBACK-09: reset from exchange or human | Return to start; prior response/human view absent | `web/scripts/check-flow.mjs:53-58,115-120,147-164` — `assertStart` checks no prior answer/title; both reset paths are keyboard-activated and focus is asserted on the start action | ✅ PASS |
| FALLBACK-10: no forms, stored data, or business calls | No form controls; no storage; no forbidden same-/cross-origin requests | `web/scripts/check-flow.mjs:57-58,66-68,136,168-184` — zero form controls, request filter empty, same-origin `/api/request` probe recognized as forbidden, storage length is zero | ✅ PASS |
| FALLBACK-11: semantic keyboard use | Reach and activate controls by keyboard | `web/scripts/check-flow.mjs:25-31,105-107,115-118,122-125,147-164` — Tab helper and Enter/Space exercise actions and reset paths | ✅ PASS |
| FALLBACK-12: no horizontal overflow | At widths 390, 768, and 1440 px in all three states | `web/scripts/check-flow.mjs:98-103,109-113,137-145` — `documentElement.scrollWidth` equals each viewport width | ✅ PASS |

**Status**: ✅ 12/12 criteria covered with spec-matching outcomes.

## Gate Check

- **Command**: `SHOTS_DIR=/tmp/opencode/t3-verifier-shots npm test` (run from `web/`)
- **Result**: Passed. Node reports 1 test, 1 passed, 0 failed, 0 skipped; its table contains 15 input cases. Browser check passed for the three states, keyboard/reset flow, policy fixture probe, request/storage checks, and target widths.
- **Test-count comparison**: T3 adds one Node test (15 table cases) and expands the existing browser check. No test was skipped or weakened.
- **Other gate**: `npm run verify` was not rerun; its successful result is documented by the implementer, not independently relied upon here.

## Discrimination Sensor

Mutations ran only in `/tmp/opencode/t3-verifier-sensor`, created from the specified HEAD archive; no tests were edited. Mutated browser cases used isolated Vite servers on ports 13101 and 13103. Sensor processes were stopped. The real worktree porcelain was empty before and after sensor runs.

| Mutation | Scratch target | Description | Outcome |
|---|---|---|---|
| A | `web/src/lib/resolve-route.ts:4` | Changed default route from `human` to `exchange` | ✅ Killed: domain test failed at the explicit `human` input assertion (`resolve-route.test.mjs:26`). |
| B | `web/src/App.tsx:88` | Changed only the human action in exchange state to route to `exchange`; initial human action remained intact | ✅ Killed: browser check failed in `assertHuman` after the exchange-state action (`check-flow.mjs:159`). |
| C | `web/src/App.tsx:97` | Removed the human-state simulation explanation while retaining other routes | ✅ Killed: browser check failed the exact explanation assertion in `assertHuman` (`check-flow.mjs:63`). |

**Sensor result**: ✅ 3/3 killed.

## Code Quality and Scope

The reviewed diff surface is limited to T3 feature code, tests, and related documentation/state files. No new dependency, backend, free-form input, or T4 behavior was introduced. Tests assert the exact route/text/control outcomes specified and exercise both keyboard paths and the policy fixture. No project-specific testing guideline beyond the spec and existing `web/README.md` verification instructions was needed.

## Edge Cases

- ✅ Unknown values default to human, including null, undefined, number, object, array, empty/whitespace strings, and prototype-like strings.
- ✅ Human fallback from both start and exchange offers only reset; reset returns to start and focus.
- ✅ Notice, policy provenance, storage/request boundaries, and viewport checks exercised.

## Summary

**Overall**: ✅ PASS

**Spec-anchored check**: 12/12 ACs matched spec-defined outcomes.
**Gate**: `npm test` passed, 0 failures, 0 skips.
**Sensor**: 3/3 mutations killed.

The demo validates only synthetic client-side behavior. It does not prove real support routing, backend security, business outcomes, or production readiness.
