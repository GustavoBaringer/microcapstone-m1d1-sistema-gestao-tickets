import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

import { resolveRoute } from "./resolve-route.ts"

const catalog = JSON.parse(readFileSync(new URL("../data/policy-catalog.json", import.meta.url), "utf8"))
const blocks = JSON.parse(readFileSync(new URL("../data/policy-blocks.json", import.meta.url), "utf8"))
const now = Date.parse("2026-01-01T00:00:00.000Z")

function copy(value) {
  return structuredClone(value)
}

function assertHuman(result, reason) {
  assert.deepEqual(result, { route: "human", reason })
  assert.equal("policy" in result, false)
}

function policyFor(source, topic) {
  return source.policies.find((policy) => policy.topic === topic)
}

function deeplyFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const child of Object.values(value)) deeplyFreeze(child)
  }
  return value
}

test("the three explicit active policies resolve to literal orientation results", () => {
  const expected = {
    exchange: {
      topic: "exchange",
      id: "POL-TROCA-DEMO",
      version: "1.0.0",
      source: "Política fictícia de trocas",
      response:
        "Nesta loja fictícia, a troca começa pela conferência do comprovante de compra e das condições do produto. A análise e a autorização são feitas por uma pessoa. Esta demonstração não recebe documentos nem cria solicitações.",
      status: "approved",
      validFrom: "2026-01-01T00:00:00.000Z",
      validUntil: null,
    },
    delivery: {
      topic: "delivery",
      id: "POL-ENTREGA-DEMO",
      version: "1.0.0",
      source: "Política fictícia de entrega",
      response:
        "Nesta loja fictícia, informações sobre entrega são orientações gerais. Para verificar um pedido específico, seria necessário consultar o sistema da loja com acesso autorizado. Esta demonstração não consulta pedidos nem informa uma situação real de entrega.",
      status: "approved",
      validFrom: "2026-01-01T00:00:00.000Z",
      validUntil: null,
    },
    refund: {
      topic: "refund",
      id: "POL-REEMBOLSO-DEMO",
      version: "1.0.0",
      source: "Política fictícia de reembolso",
      response:
        "Nesta loja fictícia, um pedido de reembolso depende da análise da compra e das condições aplicáveis por uma pessoa. Esta demonstração apenas explica esse fluxo, não autoriza pagamentos, não calcula valores e não inicia reembolsos.",
      status: "approved",
      validFrom: "2026-01-01T00:00:00.000Z",
      validUntil: null,
    },
  }

  for (const topic of ["exchange", "delivery", "refund"]) {
    assert.deepEqual(resolveRoute(topic, catalog, blocks, now), {
      route: "orientation",
      topic,
      policy: expected[topic],
    })
  }
})

test("requested human and unknown-option outcomes precede clock and data validation", () => {
  assertHuman(resolveRoute("human", null, null, Number.NaN), "requested")
  assertHuman(resolveRoute("exchange", null, null, Number.NaN), "invalid_clock")

  for (const value of [
    "Exchange",
    " exchange",
    "exchange ",
    "",
    " ",
    null,
    undefined,
    1,
    false,
    {},
    Object.create(null),
    [],
    new String("exchange"),
    "__proto__",
    "constructor",
    "toString",
  ]) {
    assertHuman(resolveRoute(value, null, null, Number.NaN), "unknown_option")
  }
})

test("rejects invalid clocks before inspecting catalog structure", () => {
  for (const invalidClock of [
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    1.5,
    8.64e15 + 1,
    -8.64e15 - 1,
  ]) {
    assertHuman(resolveRoute("exchange", null, null, invalidClock), "invalid_clock")
  }
})

test("malformed structure anywhere in the catalog or block registries fails closed", () => {
  const invalidFixtures = [
    [null, copy(blocks)],
    [{ policies: null, active: [] }, copy(blocks)],
    [{ policies: copy(catalog.policies), active: null }, copy(blocks)],
    (() => {
      const value = copy(catalog)
      value.policies[1].status = "published"
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      value.policies[1].source = "  "
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      delete value.policies[2].validUntil
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      value.policies[1].validFrom = "2026-02-30T00:00:00.000Z"
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      value.policies[1].validFrom = "2026-01-01T00:00:00Z"
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      value.policies[1].validUntil = "2025-12-31T23:59:59.999Z"
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      value.policies.push(copy(value.policies[0]))
      return [value, copy(blocks)]
    })(),
    (() => {
      const value = copy(catalog)
      value.active[1].topic = "other"
      return [value, copy(blocks)]
    })(),
    [copy(catalog), { revoked: [{}], conflictedTopics: [] }],
    [copy(catalog), { revoked: [], conflictedTopics: ["other"] }],
    [{ ...copy(catalog), extra: true }, copy(blocks)],
  ]

  for (const [invalidCatalog, invalidBlocks] of invalidFixtures) {
    assertHuman(resolveRoute("exchange", invalidCatalog, invalidBlocks, now), "invalid_data")
  }
})

test("conflicts take precedence; missing activation and policy have distinct reasons", () => {
  const noExchangeActivation = copy(catalog)
  noExchangeActivation.active = noExchangeActivation.active.filter(({ topic }) => topic !== "exchange")
  assertHuman(resolveRoute("exchange", noExchangeActivation, blocks, now), "missing_activation")

  const duplicateReference = copy(catalog)
  duplicateReference.active.push(copy(duplicateReference.active[0]))
  assertHuman(resolveRoute("exchange", duplicateReference, blocks, now), "conflict")

  const declaredConflict = copy(blocks)
  declaredConflict.conflictedTopics.push("exchange")
  assertHuman(resolveRoute("exchange", catalog, declaredConflict, now), "conflict")

  const missingIdentity = copy(catalog)
  missingIdentity.active[0].id = "POL-DOES-NOT-EXIST"
  assertHuman(resolveRoute("exchange", missingIdentity, blocks, now), "missing_policy")

  const wrongTopic = copy(catalog)
  wrongTopic.active[0] = { topic: "exchange", id: "POL-ENTREGA-DEMO", version: "1.0.0" }
  assertHuman(resolveRoute("exchange", wrongTopic, blocks, now), "missing_policy")
})

test("the selected active identity is checked in strict blocking precedence", () => {
  const revokedDraftExpired = copy(catalog)
  const selected = policyFor(revokedDraftExpired, "exchange")
  selected.status = "draft"
  selected.validFrom = "2026-01-02T00:00:00.000Z"
  selected.validUntil = "2026-01-03T00:00:00.000Z"
  const revoked = { revoked: [{ id: selected.id, version: selected.version }], conflictedTopics: [] }
  assertHuman(resolveRoute("exchange", revokedDraftExpired, revoked, now), "revoked")

  const reviewAndFuture = copy(catalog)
  policyFor(reviewAndFuture, "exchange").status = "review"
  policyFor(reviewAndFuture, "exchange").validFrom = "2026-01-02T00:00:00.000Z"
  assertHuman(resolveRoute("exchange", reviewAndFuture, blocks, now), "not_approved")

  const future = copy(catalog)
  policyFor(future, "exchange").validFrom = "2026-01-02T00:00:00.000Z"
  assertHuman(resolveRoute("exchange", future, blocks, now), "not_yet_valid")

  const expired = copy(catalog)
  policyFor(expired, "exchange").validUntil = "2026-01-02T00:00:00.000Z"
  assertHuman(resolveRoute("exchange", expired, blocks, Date.parse("2026-01-02T00:00:00.000Z")), "expired")
})

test("validity interval is inclusive at start, exclusive at end, and null has no end", () => {
  assert.equal(resolveRoute("exchange", catalog, blocks, now - 1).reason, "not_yet_valid")
  assert.equal(resolveRoute("exchange", catalog, blocks, now).route, "orientation")

  const bounded = copy(catalog)
  policyFor(bounded, "exchange").validUntil = "2026-01-02T00:00:00.000Z"
  assert.equal(
    resolveRoute("exchange", bounded, blocks, Date.parse("2026-01-01T23:59:59.999Z")).route,
    "orientation",
  )
  assertHuman(resolveRoute("exchange", bounded, blocks, Date.parse("2026-01-02T00:00:00.000Z")), "expired")

  assert.equal(resolveRoute("exchange", catalog, blocks, 8.64e15).route, "orientation")
})

test("only the explicit active version is returned; no latest or prior version is inferred", () => {
  const withPriorVersion = copy(catalog)
  const prior = {
    ...copy(policyFor(catalog, "exchange")),
    version: "0.9.0",
    response: "Resposta sintética da versão anterior.",
  }
  withPriorVersion.policies.push(prior)
  withPriorVersion.active[0].version = "0.9.0"
  assert.deepEqual(resolveRoute("exchange", withPriorVersion, blocks, now), {
    route: "orientation",
    topic: "exchange",
    policy: prior,
  })

  prior.validFrom = "2025-12-01T00:00:00.000Z"
  prior.validUntil = "2025-12-31T23:59:59.999Z"
  withPriorVersion.active[0].version = "0.9.0"
  assertHuman(resolveRoute("exchange", withPriorVersion, blocks, now), "expired")
})

test("invalid eligibility in another topic does not block a well-formed requested topic", () => {
  const otherTopicFuture = copy(catalog)
  policyFor(otherTopicFuture, "delivery").validFrom = "2027-01-01T00:00:00.000Z"
  assert.equal(resolveRoute("exchange", otherTopicFuture, blocks, now).route, "orientation")
})

test("historical revocations absent from the current catalog remain valid registry entries", () => {
  const history = { revoked: [{ id: "POL-REMOVIDA", version: "7" }], conflictedTopics: [] }
  assert.equal(resolveRoute("exchange", catalog, history, now).route, "orientation")
})

test("valid strings are checked with trim but returned unchanged; resolver never mutates inputs", () => {
  const spaced = copy(catalog)
  const policy = policyFor(spaced, "exchange")
  policy.id = " POL-TROCA-DEMO "
  policy.version = " 1.0.0 "
  policy.source = " Política fictícia de trocas "
  policy.response = " Resposta preservada literalmente. "
  spaced.active[0].id = policy.id
  spaced.active[0].version = policy.version
  const beforeCatalog = copy(spaced)
  const beforeBlocks = copy(blocks)
  const frozenCatalog = deeplyFreeze(spaced)
  const frozenBlocks = deeplyFreeze(copy(blocks))

  assert.deepEqual(resolveRoute("exchange", frozenCatalog, frozenBlocks, now), {
    route: "orientation",
    topic: "exchange",
    policy,
  })
  assert.deepEqual(frozenCatalog, beforeCatalog)
  assert.deepEqual(frozenBlocks, beforeBlocks)
})

test("manual rollback changes only an active reference and retains current revocation blocks", () => {
  const current = copy(catalog)
  const previous = {
    ...copy(policyFor(catalog, "exchange")),
    version: "0.9.0",
    response: "Resposta sintética da versão anterior.",
  }
  current.policies.push(previous)
  const currentBlocks = {
    revoked: [{ id: "POL-LEGADA-AUSENTE", version: "4" }],
    conflictedTopics: [],
  }
  const currentPolicies = copy(current.policies)
  const rollback = copy(current)
  rollback.active = rollback.active.map((entry) =>
    entry.topic === "exchange" ? { ...entry, version: previous.version } : entry,
  )

  assert.deepEqual(resolveRoute("exchange", rollback, currentBlocks, now), {
    route: "orientation",
    topic: "exchange",
    policy: previous,
  })
  assert.deepEqual(rollback.policies, currentPolicies)
  assert.deepEqual(currentBlocks, {
    revoked: [{ id: "POL-LEGADA-AUSENTE", version: "4" }],
    conflictedTopics: [],
  })

  const revokedPrevious = {
    ...currentBlocks,
    revoked: [...currentBlocks.revoked, { id: previous.id, version: previous.version }],
  }
  assertHuman(resolveRoute("exchange", rollback, revokedPrevious, now), "revoked")
  assert.deepEqual(currentBlocks.revoked, [{ id: "POL-LEGADA-AUSENTE", version: "4" }])
})
