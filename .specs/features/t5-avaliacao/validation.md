# T5 Avaliação Validation

## Validation: PASS

**Verdict: PASS.** All 11 acceptance criteria and listed edge cases have test evidence; the clean suite passes and all four discrimination sensors detect their targeted faults.

**Date**: 2026-12-14  
**Spec**: `.specs/features/t5-avaliacao/spec.md`  
**Diff range**: `99112f5ec13b1b9fc32977a33bee6bdb49928c9e..900d6343f5dba45ef2657fa4b5d64464128527d3`  
**Verifier**: independent verifier (author ≠ verifier)

## Scope and runtime

Validation covered the T5 CLI and its tests only. Node.js `v24.21.0` ran the 14-test T5 suite. No UI, screenshot, server, telemetry, resolver, policy-source, dependency, or package changes were made. The oracle is a manually curated literal snapshot and eligible-reference set, so this validates the stated synthetic fixture, not formal policy truth or business outcomes.

## Spec-anchored acceptance criteria

| Criterion | Spec-defined outcome | Evidence: `file:line` + assertion | Result |
|---|---|---|---|
| EVAL-01 | Run 14 cases once each and emit deterministic JSON. | `web/scripts/evaluate.test.mjs:14-24` asserts `PASS`, all three baseline metric values, 14 cases and ordered IDs; `:26-34` asserts exactly 14 resolver calls; `:219-235` compares CLI stdout bytes across two runs. | ✅ PASS |
| EVAL-02 | Route mismatch yields `FAIL` and exit 1. | `web/scripts/evaluate.test.mjs:192-198` accepts changed expected route and asserts `FAIL` plus observed `orientation`; `:236-238` asserts CLI exit 1 and observed route. Independently reran C01 expected-route flip: exit 1, `FAIL`, actual route `orientation`. | ✅ PASS |
| EVAL-03 | Invalid manifest yields exit 2 without a partial benchmark report. | `web/scripts/evaluate.test.mjs:199-207` asserts invalid structures throw `INVALID_MANIFEST`; `:239-242` asserts exit 2 and exact `{status:"ERROR", fixtureVersion:"t5-v1", errorCode:"INVALID_MANIFEST"}`. | ✅ PASS |
| EVAL-04 | `routeAccuracy` is matching routes / executed cases. | `web/scripts/evaluate.test.mjs:48-56` asserts 14/14 despite a wrong human reason; `:101-108` asserts 13/14 when an expected-human case routes to orientation. Implementation: `web/scripts/evaluate.mjs:183,200-203`. | ✅ PASS |
| EVAL-05 | `fallbackCorrectness` is correct human fallbacks / expected-human cases. | `web/scripts/evaluate.test.mjs:48-56` asserts 9/10 for an incorrect reason; `:101-108` asserts 9/10 for a human request routed to orientation. Baseline 10/10: `:14-21`. | ✅ PASS |
| EVAL-06 | Eligibility compares observed reference against literal metadata and curated scenario eligibility; all observed orientations are denominator cases. | `web/scripts/evaluate.test.mjs:14-21` asserts baseline 4/4; `:71-99` asserts approved historical but scenario-ineligible version is 3/4 and fails the case; `:101-108` asserts observed human-request orientation is 5/5; `:125-142` and `:144-174` assert malformed orientations count in denominator but not numerator. | ✅ PASS |
| EVAL-07 | Zero metric denominator yields `null`. | `web/scripts/evaluate.test.mjs:36-46` asserts exact `0/0/null` for fallback and eligibility. | ✅ PASS |
| EVAL-08 | Resolver exception or invalid result fails safely without exposing raw data. | `web/scripts/evaluate.test.mjs:125-142` asserts exception becomes `RESOLVER_EXCEPTION` and sentinel input/message are absent; `:144-190` asserts malformed/unknown route outputs fail with controlled codes and no undefined event values. | ✅ PASS |
| EVAL-09 | Events contain only allowed fields and known synthetic values, without free text or personal data. | `web/scripts/evaluate.test.mjs:110-123` checks private payload sentinel is absent; `:144-173` checks exact event keys, no undefined values, and sentinel absence; `:210-217` checks event allowlist and known IDs/versions. | ✅ PASS |
| EVAL-10 | A manifest differing only in expected result remains valid and reports a failure, not configuration error. | `web/scripts/evaluate.test.mjs:192-198` asserts `validateManifest(changedExpected) === true`, `FAIL`, observed `orientation`; `:219-242` checks CLI mismatch exit 1 separately from invalid-manifest exit 2. | ✅ PASS |
| EVAL-11 | Expected orientation compares source/body to expected-reference snapshot; observed reference remains eligibility basis and expected identity is required for pass. | `web/scripts/evaluate.test.mjs:58-69` checks wrong known version retains route accuracy but fails eligibility; `:71-99` checks wrong historical payload/reference; `:110-123` asserts changed body makes `payloadMatch` false and case `FAIL` even with all three metric ratios 1. Implementation: `web/scripts/evaluate.mjs:151-181` separates observed snapshot/eligibility, expected snapshot payload comparison, and expected-reference identity. | ✅ PASS |

**Acceptance status**: 11/11 mapped to exact spec outcomes; no precision gaps.

## Edge cases

- [x] Zero human/orientation denominator produces `null`: `web/scripts/evaluate.test.mjs:36-46`.
- [x] Expected-human case returning orientation enters observed eligibility denominator, not fallback numerator: `:101-108` asserts route 13/14, fallback 9/10, eligibility 5/5, and `payloadMatch === null`.
- [x] Wrong human reason leaves route accuracy at 1 but fallback at 9/10: `:48-56`.
- [x] Wrong known version and wrong payload preserve metric distinctions and fail the case: `:58-69`, `:110-123`.
- [x] Malformed orientation and incoherent outer topic count in denominator, not numerator, and have safe, fully defined fields: `:125-142`, `:144-174`.
- [x] Observed orientation for expected-human case reports `payloadMatch: null`: `:101-108`.

## Executed checks and gates

- **Performed**: `node --test scripts/evaluate.test.mjs` under Node 24.21.0. **Outcome**: 14 passed, 0 failed, 0 skipped.
- **Performed**: `node scripts/evaluate.mjs` twice; stdout byte comparison passed. Compared output to `docs/avaliacao-demo.json`; byte comparison passed.
- **Performed**: C01 expected-route flip CLI negative case. **Outcome**: exit 1, JSON status `FAIL`, actual route `orientation`.
- **Performed**: invalid empty manifest CLI negative case. **Outcome**: exit 2, controlled `ERROR`/`INVALID_MANIFEST` JSON, no partial benchmark.
- **Author gate evidence**: `npm run verify` and full `npm test` (26 tests including browser T4) were reported PASS by the task owner. Not rerun as instructed; UI/browser/build are unchanged and this T5 CLI runs without a server.
- **Test count**: 14 T5 tests after change; no pre-feature T5 suite exists in the supplied scope for a meaningful prior-count comparison. No skips.
- **Not performed**: UI, screenshot, server, browser retest, or extra build; out of T5 CLI scope and explicitly unchanged.

## Discrimination sensor

Scratch copies were isolated under `/tmp/opencode/t5-verifier-sensors` and discarded after each run. Source tests were not edited. Baseline T5 tests passed before mutation. The C01 route-flip sensor is a CLI data-label fault, not a source mutant; B–D are source mutants. All targeted tests failed for the intended behavioral assertion, not syntax/import/module/IO failure.

| Sensor | Scratch mutation | Distinguishing assertion/result | Outcome |
|---|---|---|---|
| A — expected-route label | Change only C01 manifest `expectedRoute` to `human`; run real CLI. | CLI exit 1, status `FAIL`, actual route remains `orientation` (not parser `ERROR`/2). | ✅ Data-label fault detected |
| B — eligibility scenario guard | Remove `eligibleRefs(item.scenario)` check while keeping snapshot metadata matching. | Existing historical-version test expected 3/4 but observed 4/4 (`web/scripts/evaluate.test.mjs:93-99`). | ✅ Mutant killed |
| C — observed denominator | Count only expected orientation cases in eligibility denominator. | Existing human-requested-orientation test expected 5/5 but observed 5/4 (`:101-108`). | ✅ Mutant killed |
| D — exception message leak | Set event `errorCode` to `error.message`. | Existing exception test rejects leaked sentinel and controlled error code (`:125-142`). | ✅ Mutant killed |

**Sensor**: 3/3 source mutants killed; route-label fault detected as the required exit-1 failure.

## Privacy, determinism, and limits

The implementation uses a fixed clock (`web/scripts/evaluate.mjs:6`) and the event construction is a fixed-key object (`:184-198`); the test suite checks exact event fields and sentinel omission (`web/scripts/evaluate.test.mjs:125-142`, `:144-173`, `:210-217`). Two independent CLI executions were byte-identical and matched the checked-in sample artifact. Output contains only known synthetic IDs, versions, scenarios, routes, reason/error enums, booleans, and nulls; raw input, source/body, exception text/stacks, timestamps, and durations are not emitted. Metrics are functional synthetic results, not TMA, ROI, CSAT, deflection, UI, or production evidence.

## Code quality

| Check | Result |
|---|---|
| Scope limited to T5 verification; no implementation/test/source modifications | ✅ |
| Existing test assertions directly target spec outcomes | ✅ |
| All scoped tests map to ACs or listed edge cases | ✅ |
| Guidance followed: `references/validate.md`, `references/sub-agents.md`, `references/coding-principles.md` | ✅ |

## Working-tree integrity

Real-tree `git status --porcelain=v1` was empty before sensor work and remained empty after scratch cleanup. Only this permitted validation report was added afterward. No commit, push, source/test edit, or server interaction occurred.

## Summary

**Overall**: ✅ Ready  
**Spec-anchored check**: 11/11 ACs passed; 0 precision gaps  
**Edges**: 6/6 listed edge cases covered  
**Gate**: T5 suite 14/14; owner-reported full gate PASS, not rerun  
**Sensor**: 3/3 source mutants killed; A route-label fault detected  
**Baseline sample**: 14/14 route accuracy, 10/10 fallback correctness, 4/4 eligibility  
**Next steps**: None for T5 validation.
