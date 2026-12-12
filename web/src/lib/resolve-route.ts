export type Topic = "exchange" | "delivery" | "refund"
export type HumanReason =
  | "requested"
  | "unknown_option"
  | "invalid_clock"
  | "invalid_data"
  | "conflict"
  | "missing_activation"
  | "missing_policy"
  | "revoked"
  | "not_approved"
  | "not_yet_valid"
  | "expired"

export type PolicyStatus = "draft" | "review" | "approved"
export type ValidatedPolicy = {
  topic: Topic
  id: string
  version: string
  source: string
  response: string
  status: PolicyStatus
  validFrom: string
  validUntil: string | null
}
export type Resolution =
  | { route: "orientation"; topic: Topic; policy: ValidatedPolicy }
  | { route: "human"; reason: HumanReason }

type Activation = { topic: Topic; id: string; version: string }
type Registry = {
  revoked: Array<{ id: string; version: string }>
  conflictedTopics: Topic[]
}
type Catalog = { policies: ValidatedPolicy[]; active: Activation[] }

const topics = new Set<Topic>(["exchange", "delivery", "refund"])
const statuses = new Set<PolicyStatus>(["draft", "review", "approved"])
const hasKeys = (value: Record<string, unknown>, keys: string[]) =>
  Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key))
const nonblank = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0
const identityKey = (id: string, version: string) => JSON.stringify([id, version])
const isTopic = (value: unknown): value is Topic => typeof value === "string" && topics.has(value as Topic)
const isCanonicalDate = (value: unknown): value is string => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) {
    return false
  }
  const date = new Date(value)
  return Number.isFinite(date.getTime()) && date.toISOString() === value
}

function validateCatalog(value: unknown): Catalog | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const catalog = value as Record<string, unknown>
  if (!hasKeys(catalog, ["policies", "active"]) || !Array.isArray(catalog.policies) || !Array.isArray(catalog.active)) {
    return null
  }

  const identities = new Set<string>()
  for (const raw of catalog.policies) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null
    const policy = raw as Record<string, unknown>
    if (
      !hasKeys(policy, ["topic", "id", "version", "source", "response", "status", "validFrom", "validUntil"]) ||
      !isTopic(policy.topic) ||
      !nonblank(policy.id) ||
      !nonblank(policy.version) ||
      !nonblank(policy.source) ||
      !nonblank(policy.response) ||
      typeof policy.status !== "string" ||
      !statuses.has(policy.status as PolicyStatus) ||
      !isCanonicalDate(policy.validFrom) ||
      !(policy.validUntil === null || isCanonicalDate(policy.validUntil)) ||
      (policy.validUntil !== null && Date.parse(policy.validUntil) <= Date.parse(policy.validFrom))
    ) {
      return null
    }
    const key = identityKey(policy.id, policy.version)
    if (identities.has(key)) return null
    identities.add(key)
  }

  for (const raw of catalog.active) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null
    const activation = raw as Record<string, unknown>
    if (
      !hasKeys(activation, ["topic", "id", "version"]) ||
      !isTopic(activation.topic) ||
      !nonblank(activation.id) ||
      !nonblank(activation.version)
    ) {
      return null
    }
  }
  return catalog as unknown as Catalog
}

function validateRegistry(value: unknown): Registry | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const registry = value as Record<string, unknown>
  if (
    !hasKeys(registry, ["revoked", "conflictedTopics"]) ||
    !Array.isArray(registry.revoked) ||
    !Array.isArray(registry.conflictedTopics)
  ) {
    return null
  }
  for (const raw of registry.revoked) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null
    const revoked = raw as Record<string, unknown>
    if (!hasKeys(revoked, ["id", "version"]) || !nonblank(revoked.id) || !nonblank(revoked.version)) return null
  }
  if (!registry.conflictedTopics.every(isTopic)) return null
  return registry as unknown as Registry
}

const human = (reason: HumanReason): Resolution => ({ route: "human", reason })

export function resolveRoute(value: unknown, catalog: unknown, registry: unknown, now: number): Resolution {
  if (value === "human") return human("requested")
  if (!isTopic(value)) return human("unknown_option")
  if (!Number.isInteger(now) || !Number.isFinite(now) || Math.abs(now) > 8.64e15) return human("invalid_clock")

  const validCatalog = validateCatalog(catalog)
  const validRegistry = validateRegistry(registry)
  if (!validCatalog || !validRegistry) return human("invalid_data")

  const activations = validCatalog.active.filter((entry) => entry.topic === value)
  if (validRegistry.conflictedTopics.includes(value) || activations.length > 1) return human("conflict")
  if (activations.length === 0) return human("missing_activation")

  const activation = activations[0]
  const policy = validCatalog.policies.find(
    (candidate) => candidate.topic === value && candidate.id === activation.id && candidate.version === activation.version,
  )
  if (!policy) return human("missing_policy")
  if (validRegistry.revoked.some(({ id, version }) => id === policy.id && version === policy.version)) {
    return human("revoked")
  }
  if (policy.status !== "approved") return human("not_approved")
  if (now < Date.parse(policy.validFrom)) return human("not_yet_valid")
  if (policy.validUntil !== null && now >= Date.parse(policy.validUntil)) return human("expired")

  return { route: "orientation", topic: value, policy }
}
