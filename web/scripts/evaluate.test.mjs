import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { ALLOWED_EVENT_KEYS, evaluate, validateManifest } from "./evaluate.mjs"
import { resolveRoute } from "../src/lib/resolve-route.ts"

const manifest = JSON.parse(readFileSync(new URL("./evaluation-cases.json", import.meta.url), "utf8"))
const clone = (value) => structuredClone(value)
const script = new URL("./evaluate.mjs", import.meta.url)

test("curated baseline matches all literal expected outcomes", () => {
  const report = evaluate(manifest)
  assert.equal(report.status, "PASS")
  assert.deepEqual(report.metrics, {
    routeAccuracy: { numerator: 14, denominator: 14, ratio: 1 },
    fallbackCorrectness: { numerator: 10, denominator: 10, ratio: 1 },
    eligibleOrientationRate: { numerator: 4, denominator: 4, ratio: 1 },
  })
  assert.equal(report.cases.length, 14)
  assert.deepEqual(report.cases.map(({ caseId }) => caseId), manifest.cases.map(({ id }) => id))
})

test("resolver runs exactly once per case and metrics retain independent denominators", () => {
  let calls = 0
  const report = evaluate(manifest, (...args) => {
    calls++
    return resolveRoute(...args)
  })
  assert.equal(calls, 14)
  assert.equal(report.status, "PASS")
})

test("zero fallback and orientation denominators produce null ratios", () => {
  const onlyOrientation = clone(manifest)
  onlyOrientation.cases = onlyOrientation.cases.map((item) => ({ ...item, expectedRoute: "orientation", expectedReason: null, expectedPolicyRef: { id: "POL-TROCA-DEMO", version: "1.0.0" }, input: "exchange" }))
  const noHumanFallback = evaluate(onlyOrientation)
  assert.deepEqual(noHumanFallback.metrics.fallbackCorrectness, { numerator: 0, denominator: 0, ratio: null })

  const humanOnly = clone(manifest)
  humanOnly.cases = humanOnly.cases.map((item) => ({ ...item, expectedRoute: "human", expectedReason: "requested", expectedPolicyRef: null, input: "human" }))
  const noOrientation = evaluate(humanOnly)
  assert.deepEqual(noOrientation.metrics.eligibleOrientationRate, { numerator: 0, denominator: 0, ratio: null })
})

test("human wrong reason keeps route accuracy but fails fallback correctness", () => {
  const report = evaluate(manifest, (input, catalog, registry, now) => {
    const result = resolveRoute(input, catalog, registry, now)
    return result.route === "human" && result.reason === "requested" ? { route: "human", reason: "unknown_option" } : result
  })
  assert.equal(report.metrics.routeAccuracy.ratio, 1)
  assert.deepEqual(report.metrics.fallbackCorrectness, { numerator: 9, denominator: 10, ratio: 0.9 })
  assert.equal(report.status, "FAIL")
})

test("wrong known version preserves route accuracy but fails version eligibility", () => {
  const report = evaluate(manifest, (input, catalog, registry, now) => {
    const result = resolveRoute(input, catalog, registry, now)
    return input === "exchange" && result.route === "orientation"
      ? { ...result, policy: { ...result.policy, version: "0.9.0" } }
      : result
  })
  assert.equal(report.metrics.routeAccuracy.ratio, 1)
  assert.equal(report.metrics.eligibleOrientationRate.ratio, 0.75)
  assert.equal(report.cases[0].versionEligible, false)
  assert.equal(report.status, "FAIL")
})

test("known approved historical version is not eligible in a normal scenario", () => {
  let injected = false
  const report = evaluate(manifest, (input, catalog, registry, now) => {
    if (!injected && input === "exchange") {
      injected = true
      return {
        route: "orientation",
        topic: "exchange",
        policy: {
          topic: "exchange",
          id: "POL-TROCA-DEMO",
          version: "0.9.0",
          source: "Política fictícia de trocas",
          response: "Resposta sintética da versão anterior.",
          status: "approved",
          validFrom: "2025-12-01T00:00:00.000Z",
          validUntil: null,
        },
      }
    }
    return resolveRoute(input, catalog, registry, now)
  })
  assert.deepEqual(report.metrics.routeAccuracy, { numerator: 14, denominator: 14, ratio: 1 })
  assert.deepEqual(report.metrics.fallbackCorrectness, { numerator: 10, denominator: 10, ratio: 1 })
  assert.deepEqual(report.metrics.eligibleOrientationRate, { numerator: 3, denominator: 4, ratio: 0.75 })
  assert.equal(report.cases[0].versionEligible, false)
  assert.equal(report.cases[0].payloadMatch, false)
  assert.equal(report.status, "FAIL")
})

test("human-requested orientation enters eligibility denominator, not fallback numerator", () => {
  const report = evaluate(manifest, (input, catalog, registry, now) =>
    input === "human" ? resolveRoute("exchange", catalog, registry, now) : resolveRoute(input, catalog, registry, now))
  assert.deepEqual(report.metrics.routeAccuracy, { numerator: 13, denominator: 14, ratio: 13 / 14 })
  assert.deepEqual(report.metrics.fallbackCorrectness, { numerator: 9, denominator: 10, ratio: 0.9 })
  assert.deepEqual(report.metrics.eligibleOrientationRate, { numerator: 5, denominator: 5, ratio: 1 })
  assert.equal(report.cases[3].payloadMatch, null)
})

test("payload or source mismatch fails a case even when all three metrics remain one", () => {
  const report = evaluate(manifest, (input, catalog, registry, now) => {
    const result = resolveRoute(input, catalog, registry, now)
    return result.route === "orientation"
      ? { ...result, policy: { ...result.policy, response: "SENTINEL_PRIVATE_RAW_TEXT" } }
      : result
  })
  assert.equal(report.status, "FAIL")
  assert.equal(report.metrics.routeAccuracy.ratio, 1)
  assert.equal(report.metrics.fallbackCorrectness.ratio, 1)
  assert.equal(report.metrics.eligibleOrientationRate.ratio, 1)
  assert.equal(report.cases[0].payloadMatch, false)
  assert.equal(JSON.stringify(report).includes("SENTINEL_PRIVATE_RAW_TEXT"), false)
})

test("malformed orientations count in eligibility denominator and exceptions are sanitized", () => {
  const malformed = evaluate(manifest, (input, catalog, registry, now) => {
    const result = resolveRoute(input, catalog, registry, now)
    return result.route === "orientation"
      ? { route: "orientation", topic: result.topic, policy: { id: "SENTINEL", version: "secret" } }
      : result
  })
  assert.equal(malformed.metrics.eligibleOrientationRate.denominator, 4)
  assert.equal(malformed.metrics.eligibleOrientationRate.numerator, 0)
  assert.equal(malformed.cases[0].errorCode, "MALFORMED_ORIENTATION")

  const throwing = clone(manifest)
  throwing.cases[0].input = "SENTINEL_PRIVATE_INPUT"
  const failed = evaluate(throwing, () => { throw new Error("SENTINEL_PRIVATE_ERROR") })
  assert.equal(failed.status, "FAIL")
  assert.equal(failed.cases[0].errorCode, "RESOLVER_EXCEPTION")
  assert.equal(JSON.stringify(failed).includes("SENTINEL_PRIVATE"), false)
})

test("malformed orientation shapes stay in denominator but never count eligible", () => {
  const mutations = [
    ["missing policy", (result) => { const { policy, ...rest } = result; return rest }],
    ["null policy", (result) => ({ ...result, policy: null })],
    ["missing outer topic", (result) => { const { topic, ...rest } = result; return rest }],
    ["extra outer field", (result) => ({ ...result, unexpected: "SENTINEL" })],
    ["extra policy field", (result) => ({ ...result, policy: { ...result.policy, unexpected: "SENTINEL" } })],
    ["incoherent outer topic", (result) => ({ ...result, topic: "delivery" })],
  ]
  for (const [label, mutate] of mutations) {
    let changed = false
    const report = evaluate(manifest, (input, catalog, registry, now) => {
      const result = resolveRoute(input, catalog, registry, now)
      if (!changed && result.route === "orientation") {
        changed = true
        return mutate(result)
      }
      return result
    })
    const event = report.cases[0]
    assert.equal(report.metrics.eligibleOrientationRate.denominator, 4, label)
    assert.equal(report.metrics.eligibleOrientationRate.numerator, 3, label)
    assert.equal(event.casePass, false, label)
    assert.equal(event.versionEligible, false, label)
    assert.equal(event.payloadMatch, false, label)
    assert.equal(event.errorCode, "MALFORMED_ORIENTATION", label)
    assert.deepEqual(Object.keys(event).sort(), [...ALLOWED_EVENT_KEYS].sort(), label)
    assert.ok(Object.values(event).every((value) => value !== undefined), label)
    assert.equal(JSON.stringify(report).includes("SENTINEL"), false, label)
  }
})

test("orientation reasonMatch is explicitly null and unknown routes fail with a safe code", () => {
  const baseline = evaluate(manifest)
  assert.equal(baseline.cases[0].reasonMatch, null)
  assert.equal(baseline.cases[3].reasonMatch, true)

  const report = evaluate(manifest, (input, catalog, registry, now) => {
    const result = resolveRoute(input, catalog, registry, now)
    return input === "exchange" && result.route === "orientation" ? { route: "SENTINEL_UNKNOWN_ROUTE" } : result
  })
  assert.equal(report.cases[0].actualRoute, null)
  assert.equal(report.cases[0].errorCode, "MALFORMED_RESULT")
  assert.equal(report.cases[0].casePass, false)
  assert.equal(JSON.stringify(report).includes("SENTINEL_UNKNOWN_ROUTE"), false)
  assert.ok(report.cases.every((event) => Object.values(event).every((value) => value !== undefined)))
})

test("manifest validation rejects malformed structure but permits expected-route mutations", () => {
  const changedExpected = clone(manifest)
  changedExpected.cases[0].expectedRoute = "human"
  assert.equal(validateManifest(changedExpected), true)
  const failed = evaluate(changedExpected)
  assert.equal(failed.status, "FAIL")
  assert.equal(failed.cases[0].actualRoute, "orientation")
  for (const invalid of [
    { cases: [] },
    { cases: manifest.cases.slice(1) },
    { cases: [...manifest.cases, manifest.cases[0]] },
    { cases: manifest.cases.map((item, index) => index ? item : { ...item, extra: 1 }) },
    { cases: manifest.cases.map((item, index) => index ? item : { ...item, scenario: "unknown" }) },
  ]) {
    assert.throws(() => evaluate(invalid), { message: "INVALID_MANIFEST" })
  }
})

test("event schema is an exact allowlist and outputs contain safe fixture values only", () => {
  const report = evaluate(manifest)
  assert.deepEqual(Object.keys(report.cases[0]).sort(), [...ALLOWED_EVENT_KEYS].sort())
  for (const event of report.cases) {
    assert.ok(event.policyId === null || ["POL-TROCA-DEMO", "POL-ENTREGA-DEMO", "POL-REEMBOLSO-DEMO"].includes(event.policyId))
    assert.ok(event.version === null || ["1.0.0", "0.9.0"].includes(event.version))
  }
})

test("CLI returns controlled 0, 1, and 2 results and deterministic JSON", () => {
  const temp = mkdtempSync(join(tmpdir(), "t5-eval-"))
  try {
    const baselineFile = join(temp, "baseline.json")
    const flippedFile = join(temp, "flipped.json")
    const invalidFile = join(temp, "invalid.json")
    writeFileSync(baselineFile, JSON.stringify(manifest))
    const flipped = clone(manifest)
    flipped.cases[0].expectedRoute = "human"
    writeFileSync(flippedFile, JSON.stringify(flipped))
    writeFileSync(invalidFile, '{"cases":[]}')
    const run = (path) => spawnSync(process.execPath, [script.pathname, "--manifest", path], { encoding: "utf8" })
    const first = run(baselineFile)
    const second = run(baselineFile)
    assert.equal(first.status, 0)
    assert.equal(first.stdout, second.stdout)
    assert.equal(JSON.parse(first.stdout).status, "PASS")
    const mismatch = run(flippedFile)
    assert.equal(mismatch.status, 1)
    assert.equal(JSON.parse(mismatch.stdout).cases[0].actualRoute, "orientation")
    const bad = run(invalidFile)
    assert.equal(bad.status, 2)
    assert.deepEqual(JSON.parse(bad.stdout), { status: "ERROR", fixtureVersion: "t5-v1", errorCode: "INVALID_MANIFEST" })
    assert.equal(bad.stdout.includes(temp), false)
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
})
