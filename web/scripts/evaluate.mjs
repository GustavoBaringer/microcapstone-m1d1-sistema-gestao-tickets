import { readFileSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { resolveRoute } from "../src/lib/resolve-route.ts"

const NOW = Date.parse("2026-06-15T00:00:00.000Z")
const TOPICS = ["exchange", "delivery", "refund"]
const REASONS = [
  "requested", "unknown_option", "invalid_clock", "invalid_data", "conflict",
  "missing_activation", "missing_policy", "revoked", "not_approved", "not_yet_valid", "expired",
]
const SCENARIOS = [
  "normal", "expired", "future", "revoked", "review", "declaredConflict",
  "duplicateActive", "missingPolicy", "rollbackValid", "rollbackRevoked",
]
const ALLOWED_EVENT_KEYS = [
  "caseId", "scenario", "expectedRoute", "actualRoute", "reason", "policyId",
  "version", "routeMatch", "reasonMatch", "payloadMatch", "versionEligible",
  "casePass", "errorCode",
]

// Literal oracle snapshot; changes to source policy data require deliberate fixture review.
const SNAPSHOT = [
  { topic: "exchange", id: "POL-TROCA-DEMO", version: "1.0.0", source: "Política fictícia de trocas", response: "Nesta loja fictícia, a troca começa pela conferência do comprovante de compra e das condições do produto. A análise e a autorização são feitas por uma pessoa. Esta demonstração não recebe documentos nem cria solicitações.", status: "approved", validFrom: "2026-01-01T00:00:00.000Z", validUntil: null },
  { topic: "delivery", id: "POL-ENTREGA-DEMO", version: "1.0.0", source: "Política fictícia de entrega", response: "Nesta loja fictícia, informações sobre entrega são orientações gerais. Para verificar um pedido específico, seria necessário consultar o sistema da loja com acesso autorizado. Esta demonstração não consulta pedidos nem informa uma situação real de entrega.", status: "approved", validFrom: "2026-01-01T00:00:00.000Z", validUntil: null },
  { topic: "refund", id: "POL-REEMBOLSO-DEMO", version: "1.0.0", source: "Política fictícia de reembolso", response: "Nesta loja fictícia, um pedido de reembolso depende da análise da compra e das condições aplicáveis por uma pessoa. Esta demonstração apenas explica esse fluxo, não autoriza pagamentos, não calcula valores e não inicia reembolsos.", status: "approved", validFrom: "2026-01-01T00:00:00.000Z", validUntil: null },
  { topic: "exchange", id: "POL-TROCA-DEMO", version: "0.9.0", source: "Política fictícia de trocas", response: "Resposta sintética da versão anterior.", status: "approved", validFrom: "2025-12-01T00:00:00.000Z", validUntil: null },
]
const ALL_CURRENT = ["POL-TROCA-DEMO@1.0.0", "POL-ENTREGA-DEMO@1.0.0", "POL-REEMBOLSO-DEMO@1.0.0"]
let sourceCache

function loadSources() {
  return sourceCache ??= {
    catalog: JSON.parse(readFileSync(new URL("../src/data/policy-catalog.json", import.meta.url), "utf8")),
    registry: JSON.parse(readFileSync(new URL("../src/data/policy-blocks.json", import.meta.url), "utf8")),
  }
}

function validJson(value) {
  if (value === null || typeof value === "string" || typeof value === "boolean") return true
  if (typeof value === "number") return Number.isFinite(value)
  if (Array.isArray(value)) return value.every(validJson)
  if (!value || Object.getPrototypeOf(value) !== Object.prototype) return false
  return Object.values(value).every(validJson)
}

function validateManifest(manifest) {
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest) ||
      Object.keys(manifest).length !== 1 || !Array.isArray(manifest.cases) || manifest.cases.length !== 14) return false
  const ids = new Set()
  return manifest.cases.every((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false
    const keys = ["id", "scenario", "input", "expectedRoute", "expectedReason", "expectedPolicyRef"]
    if (Object.keys(item).length !== keys.length || !keys.every((key) => Object.hasOwn(item, key))) return false
    if (item.id !== `C${String(index + 1).padStart(2, "0")}` || ids.has(item.id)) return false
    ids.add(item.id)
    if (!SCENARIOS.includes(item.scenario) || !validJson(item.input)) return false
    if (!["orientation", "human"].includes(item.expectedRoute)) return false
    if (item.expectedReason !== null && (typeof item.expectedReason !== "string" || !REASONS.includes(item.expectedReason))) return false
    if (item.expectedPolicyRef !== null) {
      const ref = item.expectedPolicyRef
      if (!ref || typeof ref !== "object" || Array.isArray(ref) ||
          Object.keys(ref).length !== 2 || typeof ref.id !== "string" || typeof ref.version !== "string") return false
    }
    return true
  })
}

function scenarioData(scenario, sources) {
  const catalog = structuredClone(sources.catalog)
  const registry = structuredClone(sources.registry)
  const exchange = catalog.active.find((entry) => entry.topic === "exchange")
  const activeExchangePolicy = () => catalog.policies.find((policy) =>
    policy.id === exchange.id && policy.version === exchange.version && policy.topic === "exchange")
  if (scenario === "expired") activeExchangePolicy().validUntil = "2026-06-15T00:00:00.000Z"
  if (scenario === "future") activeExchangePolicy().validFrom = "2026-06-16T00:00:00.000Z"
  if (scenario === "revoked") registry.revoked.push({ id: "POL-TROCA-DEMO", version: "1.0.0" })
  if (scenario === "review") activeExchangePolicy().status = "review"
  if (scenario === "declaredConflict") registry.conflictedTopics.push("exchange")
  if (scenario === "duplicateActive") catalog.active.push({ ...exchange })
  if (scenario === "missingPolicy") exchange.id = "POL-NAO-EXISTE"
  if (scenario === "rollbackValid" || scenario === "rollbackRevoked") {
    if (!catalog.policies.some((policy) => policy.id === SNAPSHOT[3].id && policy.version === SNAPSHOT[3].version)) {
      catalog.policies.push(structuredClone(SNAPSHOT[3]))
    }
    exchange.version = "0.9.0"
  }
  if (scenario === "rollbackRevoked") registry.revoked.push({ id: "POL-TROCA-DEMO", version: "0.9.0" })
  return { catalog, registry }
}

function eligibleRefs(scenario) {
  if (scenario === "normal" || scenario === "expired" || scenario === "future" ||
      scenario === "revoked" || scenario === "review" || scenario === "declaredConflict" ||
      scenario === "duplicateActive" || scenario === "missingPolicy") {
    return scenario === "normal" ? ALL_CURRENT : ALL_CURRENT.slice(1)
  }
  return scenario === "rollbackValid"
    ? ["POL-TROCA-DEMO@0.9.0", "POL-ENTREGA-DEMO@1.0.0", "POL-REEMBOLSO-DEMO@1.0.0"]
    : ["POL-ENTREGA-DEMO@1.0.0", "POL-REEMBOLSO-DEMO@1.0.0"]
}

const identity = (policy) => `${policy.id}@${policy.version}`
const sameMetadata = (a, b) =>
  a.topic === b.topic && a.id === b.id && a.version === b.version && a.status === b.status &&
  a.validFrom === b.validFrom && a.validUntil === b.validUntil
const ratio = (numerator, denominator) => ({ numerator, denominator, ratio: denominator ? numerator / denominator : null })

export function evaluate(manifest, resolver = resolveRoute, sources = loadSources()) {
  if (!validateManifest(manifest)) throw new TypeError("INVALID_MANIFEST")
  const events = []
  let routeCorrect = 0
  let fallbackCorrect = 0
  let expectedHuman = 0
  let orientations = 0
  let eligible = 0
  let executed = 0

  for (const item of manifest.cases) {
    executed++
    const { catalog, registry } = scenarioData(item.scenario, sources)
    let result
    let errorCode = null
    try {
      result = resolver(item.input, catalog, registry, NOW)
    } catch {
      errorCode = "RESOLVER_EXCEPTION"
    }
    const shape = Boolean(result && typeof result === "object" && !Array.isArray(result) &&
      (result.route === "orientation"
        ? Object.keys(result).length === 3 && TOPICS.includes(result.topic) && result.policy &&
          typeof result.policy === "object" && !Array.isArray(result.policy) &&
          Object.keys(result.policy).length === 8 &&
          ["topic", "id", "version", "source", "response", "status", "validFrom", "validUntil"].every((key) => Object.hasOwn(result.policy, key))
        : result.route === "human" && Object.keys(result).length === 2 && REASONS.includes(result.reason)))
    const actualRoute = result?.route === "orientation" || result?.route === "human" ? result.route : null
    const actualReason = result?.route === "human" && REASONS.includes(result.reason) ? result.reason : null
    let policyId = null
    let version = null
    let payloadMatch = null
    let versionEligible = null
    let reasonMatch = null
    const routeMatch = actualRoute === item.expectedRoute
    if (item.expectedRoute === "human") {
      expectedHuman++
      reasonMatch = actualRoute === "human" && actualReason === item.expectedReason && shape
      if (reasonMatch) fallbackCorrect++
    } else {
      reasonMatch = null
    }
    if (actualRoute === "orientation") {
      orientations++
      const policy = result?.policy
      const observedSnapshot = policy && SNAPSHOT.find((p) => p.id === policy.id && p.version === policy.version)
      const expectedSnapshot = item.expectedPolicyRef &&
        SNAPSHOT.find((p) => p.id === item.expectedPolicyRef.id && p.version === item.expectedPolicyRef.version)
      const safePolicy = policy && observedSnapshot && typeof policy.id === "string" && typeof policy.version === "string"
      policyId = safePolicy ? policy.id : null
      version = safePolicy ? policy.version : null
      if (safePolicy) {
        const coherent = shape && policy.topic === result.topic
        versionEligible = Boolean(coherent && eligibleRefs(item.scenario).includes(identity(policy)) && sameMetadata(policy, observedSnapshot))
        eligible += Number(versionEligible)
        if (item.expectedRoute === "orientation") {
          payloadMatch = Boolean(coherent && expectedSnapshot &&
            policy.source === expectedSnapshot.source && policy.response === expectedSnapshot.response)
        }
      } else {
        errorCode ??= "MALFORMED_ORIENTATION"
        versionEligible = false
        if (item.expectedRoute === "orientation") payloadMatch = false
      }
      if (!shape || (safePolicy && policy.topic !== result.topic)) errorCode ??= "MALFORMED_ORIENTATION"
    } else if (!shape) {
      errorCode ??= "MALFORMED_RESULT"
    }
    const expectedRefMatch = item.expectedRoute !== "orientation" ||
      (actualRoute === "orientation" && policyId === item.expectedPolicyRef?.id && version === item.expectedPolicyRef?.version)
    const casePass = !errorCode && shape && routeMatch &&
      (item.expectedRoute === "orientation"
        ? reasonMatch === null && expectedRefMatch && payloadMatch === true && versionEligible === true
        : reasonMatch === true && item.expectedPolicyRef === null)
    routeCorrect += Number(routeMatch)
    events.push({
      caseId: item.id,
      scenario: item.scenario,
      expectedRoute: item.expectedRoute,
      actualRoute,
      reason: actualReason,
      policyId,
      version,
      routeMatch,
      reasonMatch,
      payloadMatch,
      versionEligible,
      casePass,
      errorCode,
    })
  }
  const metrics = {
    routeAccuracy: ratio(routeCorrect, executed),
    fallbackCorrectness: ratio(fallbackCorrect, expectedHuman),
    eligibleOrientationRate: ratio(eligible, orientations),
  }
  return {
    status: events.every((event) => event.casePass) ? "PASS" : "FAIL",
    fixtureVersion: "t5-v1",
    metrics,
    cases: events,
  }
}

function errorReport(errorCode) {
  return { status: "ERROR", fixtureVersion: "t5-v1", errorCode }
}

async function main() {
  const args = process.argv.slice(2)
  if (args.length > 2 || (args.length && args[0] !== "--manifest")) {
    process.stdout.write(`${JSON.stringify(errorReport("INVALID_ARGUMENTS"), null, 2)}\n`)
    process.exitCode = 2
    return
  }
  try {
    const manifestPath = args.length ? args[1] : fileURLToPath(new URL("./evaluation-cases.json", import.meta.url))
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"))
    const report = evaluate(manifest)
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`)
    if (report.status === "FAIL") process.exitCode = 1
  } catch (error) {
    const errorCode = error instanceof TypeError && error.message === "INVALID_MANIFEST" ? "INVALID_MANIFEST" : "EVALUATION_ERROR"
    process.stdout.write(`${JSON.stringify(errorReport(errorCode), null, 2)}\n`)
    process.exitCode = 2
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main()

export { ALLOWED_EVENT_KEYS, validateManifest }
