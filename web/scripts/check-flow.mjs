import assert from "node:assert/strict"
import { mkdirSync, readFileSync } from "node:fs"
import path from "node:path"

import { chromium } from "playwright-core"

import { requireChromium } from "./browser.mjs"

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:13000"
const SHOTS_DIR = process.env.SHOTS_DIR ?? "shots"
const CHROMIUM_PATH = requireChromium()
const now = Date.UTC(2026, 5, 15)
const answer = {
  exchange: "Nesta loja fictícia, a troca começa pela conferência do comprovante de compra e das condições do produto. A análise e a autorização são feitas por uma pessoa. Esta demonstração não recebe documentos nem cria solicitações.",
  delivery: "Nesta loja fictícia, informações sobre entrega são orientações gerais. Para verificar um pedido específico, seria necessário consultar o sistema da loja com acesso autorizado. Esta demonstração não consulta pedidos nem informa uma situação real de entrega.",
  refund: "Nesta loja fictícia, um pedido de reembolso depende da análise da compra e das condições aplicáveis por uma pessoa. Esta demonstração apenas explica esse fluxo, não autoriza pagamentos, não calcula valores e não inicia reembolsos.",
}
const expected = {
  exchange: { source: "Política fictícia de trocas", id: "POL-TROCA-DEMO", version: "1.0.0" },
  delivery: { source: "Política fictícia de entrega", id: "POL-ENTREGA-DEMO", version: "1.0.0" },
  refund: { source: "Política fictícia de reembolso", id: "POL-REEMBOLSO-DEMO", version: "1.0.0" },
}
const labels = {
  exchange: "Como funciona a troca?",
  delivery: "Como funciona a entrega?",
  refund: "Como funciona o reembolso?",
}
const notices = [
  "Demonstração acadêmica",
  "Dados e políticas fictícios",
  "Esta é uma simulação. Nenhuma solicitação foi enviada.",
  "DEMONSTRAÇÃO DE FLUXO DETERMINÍSTICO",
  "CONTEÚDO SINTÉTICO · SEM OPERAÇÃO REAL",
]
const humanTitle = "Atendimento humano simulado"
const humanCopy = "Em uma operação real, este caso seria direcionado ao suporte humano."
const baseCatalog = JSON.parse(readFileSync(new URL("../src/data/policy-catalog.json", import.meta.url), "utf8"))
const baseRegistry = JSON.parse(readFileSync(new URL("../src/data/policy-blocks.json", import.meta.url), "utf8"))
const browser = await chromium.launch({ executablePath: CHROMIUM_PATH, headless: true })
const failures = []
const base = new URL(BASE_URL)
const catalogUrl = new URL("/src/data/policy-catalog.json", base).href
const registryUrl = new URL("/src/data/policy-blocks.json", base).href

async function tabTo(page, locator, description) {
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press("Tab")
    if (await locator.evaluate((element) => element === document.activeElement)) return
  }
  assert.fail(`Tab não alcançou ${description}`)
}

async function onlyControls(page, names) {
  const interactive = page.locator('button, a, input, textarea, select, form, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]')
  assert.equal(await interactive.count(), names.length + 1, "somente link de início e ações permitidas")
  assert.equal(await page.locator("button").count(), names.length, "somente botões nativos previstos")
  for (const name of names) assert.equal(await page.getByRole("button", { name, exact: true }).count(), 1, `ação permitida: ${name}`)
  const home = page.getByRole("link", { name: "Início da demonstração" })
  assert.equal(await home.count(), 1)
  assert.equal(await home.getAttribute("href"), "#inicio")
}

async function assertNotices(page) {
  for (const text of notices) {
    const notice = page.getByText(text, { exact: true })
    assert.equal(await notice.count(), 1, `uma ocorrência do aviso: ${text}`)
    assert.equal(await notice.isVisible(), true)
  }
}

async function assertNoFormsOrStorage(page) {
  assert.equal(await page.locator("form,input,textarea,select").count(), 0)
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0)
}

async function assertStart(page) {
  await onlyControls(page, [...Object.values(labels), "Falar com uma pessoa"])
  await assertNotices(page)
  for (const topic of Object.keys(answer)) {
    assert.equal(await page.getByText(answer[topic], { exact: true }).count(), 0)
    assert.equal(await page.getByText(expected[topic].id, { exact: true }).count(), 0)
  }
  assert.equal(await page.getByRole("heading", { name: humanTitle, exact: true }).count(), 0)
  await assertNoFormsOrStorage(page)
}

async function assertOrientation(page, topic) {
  await onlyControls(page, ["Voltar ao início", "Falar com uma pessoa"])
  await assertNotices(page)
  assert.equal(await page.getByText(answer[topic], { exact: true }).count(), 1, `resposta ${topic}`)
  for (const value of Object.values(expected[topic])) {
    assert.equal(await page.getByText(value, { exact: true }).count(), 1, `metadado ${topic}: ${value}`)
  }
  for (const other of Object.keys(answer).filter((key) => key !== topic)) {
    assert.equal(await page.getByText(answer[other], { exact: true }).count(), 0)
    assert.equal(await page.getByText(expected[other].id, { exact: true }).count(), 0)
  }
  await assertNoFormsOrStorage(page)
}

async function assertHuman(page) {
  const label = page.getByText("ATENDIMENTO SIMULADO", { exact: true })
  assert.equal(await label.count(), 1)
  assert.equal(await label.isVisible(), true)
  assert.equal(await page.getByRole("heading", { name: humanTitle, exact: true }).count(), 1)
  assert.equal(await page.getByText(humanCopy, { exact: true }).count(), 1)
  await onlyControls(page, ["Voltar ao início"])
  await assertNotices(page)
  for (const topic of Object.keys(answer)) {
    assert.equal(await page.getByText(answer[topic], { exact: true }).count(), 0, `sem resposta bloqueada ${topic}`)
    assert.equal(await page.getByText(expected[topic].source, { exact: true }).count(), 0)
    assert.equal(await page.getByText(expected[topic].id, { exact: true }).count(), 0)
    assert.equal(await page.getByText(`Versão ${expected[topic].version}`, { exact: true }).count(), 0)
  }
  await assertNoFormsOrStorage(page)
}

async function screenshotWidths(page, state, check) {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `overflow ${state} ${width}px`)
    await check(page)
    await page.screenshot({ path: path.join(SHOTS_DIR, `${state}-${width}.png`), fullPage: true })
  }
}

function isForbiddenBusinessRequest({ url, method, resourceType }) {
  const requestUrl = new URL(url)
  return requestUrl.origin !== base.origin ||
    ["fetch", "xhr", "ping", "eventsource"].includes(resourceType) ||
    method !== "GET" || requestUrl.pathname.startsWith("/api/")
}

async function newPage(context) {
  const page = await context.newPage()
  page.on("console", (message) => { if (message.type() === "error") failures.push(`console: ${message.text()}`) })
  page.on("pageerror", (error) => failures.push(`pageerror: ${error.message}`))
  return page
}

async function fixedContext() {
  const context = await browser.newContext()
  await context.addInitScript((fixedNow) => { Date.now = () => fixedNow }, now)
  return context
}

try {
  mkdirSync(SHOTS_DIR, { recursive: true })
  const context = await fixedContext()
  const page = await newPage(context)
  const requests = []
  const websockets = []
  page.on("request", (request) => requests.push({ url: request.url(), method: request.method(), resourceType: request.resourceType() }))
  page.on("websocket", (socket) => websockets.push(socket.url()))
  await page.goto(BASE_URL, { waitUntil: "networkidle" })
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `overflow inicial ${width}px`)
    await assertStart(page)
    await page.screenshot({ path: path.join(SHOTS_DIR, `initial-${width}.png`), fullPage: true })
  }

  for (const topic of Object.keys(labels)) {
    await page.getByRole("button", { name: labels[topic], exact: true }).focus()
    await page.keyboard.press(topic === "delivery" ? "Space" : "Enter")
    await assertOrientation(page, topic)
    await screenshotWidths(page, topic, (candidate) => assertOrientation(candidate, topic))
    await tabTo(page, page.getByRole("button", { name: "Falar com uma pessoa", exact: true }), `fallback desde ${topic}`)
    await page.keyboard.press("Enter")
    await assertHuman(page)
    await tabTo(page, page.getByRole("button", { name: "Voltar ao início", exact: true }), `reset de ${topic}`)
    await page.keyboard.press("Space")
    await assertStart(page)
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), `${labels.exchange}→`)
  }

  await tabTo(page, page.getByRole("button", { name: "Falar com uma pessoa", exact: true }), "fallback inicial")
  await page.keyboard.press("Enter")
  await assertHuman(page)
  await screenshotWidths(page, "human", assertHuman)
  await tabTo(page, page.getByRole("button", { name: "Voltar ao início", exact: true }), "reset humano inicial")
  await page.keyboard.press("Space")
  await assertStart(page)

  assert(requests.some(({ url }) => new URL(url).pathname === new URL(catalogUrl).pathname), "catálogo servido ao app")
  assert(requests.some(({ url }) => new URL(url).pathname === new URL(registryUrl).pathname), "registro de bloqueios servido ao app")
  assert.deepEqual(requests.filter(isForbiddenBusinessRequest), [], "sem backend/egress nem requisições não-GET")
  const nonViteSockets = websockets.filter((url) => {
    const socket = new URL(url)
    return socket.hostname !== base.hostname || socket.port !== base.port || socket.pathname !== "/"
  })
  assert.deepEqual(nonViteSockets, [], "somente WebSocket HMR do Vite")
  assert.deepEqual(failures, [])
  console.log("PASS UI: 3 orientações + humano, controles exatos, avisos únicos, teclado/reset, 390/768/1440, sem storage/backend.")

  const alternate = structuredClone(baseCatalog)
  alternate.policies.find(({ topic }) => topic === "delivery").response = "Resposta alternativa aprovada, exclusivamente sintética, para provar a origem do catálogo."
  alternate.policies.find(({ topic }) => topic === "delivery").source = "Fonte alternativa sintética aprovada"
  alternate.policies.find(({ topic }) => topic === "delivery").id = "POL-ENTREGA-PROBE"
  alternate.policies.find(({ topic }) => topic === "delivery").version = "9.8.7"
  alternate.active.find(({ topic }) => topic === "delivery").id = "POL-ENTREGA-PROBE"
  alternate.active.find(({ topic }) => topic === "delivery").version = "9.8.7"
  const probe = await newPage(await fixedContext())
  let catalogIntercepted = false
  await probe.route("**/src/data/policy-catalog.json*", async (route) => {
    catalogIntercepted = true
    await route.fulfill({ status: 200, contentType: "application/javascript", body: `export default ${JSON.stringify(alternate)};` })
  })
  await probe.goto(BASE_URL, { waitUntil: "networkidle" })
  await probe.getByRole("button", { name: labels.delivery, exact: true }).click()
  assert.equal(catalogIntercepted, true, "fixture alternativo interceptou o catálogo consumido")
  for (const value of ["Resposta alternativa aprovada, exclusivamente sintética, para provar a origem do catálogo.", "Fonte alternativa sintética aprovada", "POL-ENTREGA-PROBE", "9.8.7"]) {
    assert.equal(await probe.getByText(value, { exact: true }).count(), 1, `proveniência alternativa do resolver: ${value}`)
  }
  assert.equal(await probe.getByText(answer.delivery, { exact: true }).count(), 0)
  await probe.close()
  console.log("PASS provenance: catálogo interceptado muda resposta/fonte/id/versão exibidos.")

  const expired = structuredClone(baseCatalog)
  const deliveryPolicy = expired.policies.find(({ topic }) => topic === "delivery")
  deliveryPolicy.validFrom = "2026-01-01T00:00:00.000Z"
  deliveryPolicy.validUntil = "2026-06-15T00:00:00.000Z"
  const revokedRegistry = { revoked: [{ id: "POL-ENTREGA-DEMO", version: "1.0.0" }], conflictedTopics: [] }
  const conflictCatalog = structuredClone(baseCatalog)
  conflictCatalog.active.push({ topic: "delivery", id: "POL-ENTREGA-DEMO", version: "1.0.0" })
  for (const [name, catalog, registry] of [
    ["expired", expired, baseRegistry],
    ["revoked", baseCatalog, revokedRegistry],
    ["conflict", conflictCatalog, baseRegistry],
  ]) {
    const blocked = await newPage(await fixedContext())
    await blocked.route("**/src/data/policy-catalog.json*", (route) => route.fulfill({ status: 200, contentType: "application/javascript", body: `export default ${JSON.stringify(catalog)};` }))
    if (registry !== baseRegistry) {
      await blocked.route("**/src/data/policy-blocks.json*", (route) => route.fulfill({ status: 200, contentType: "application/javascript", body: `export default ${JSON.stringify(registry)};` }))
    }
    await blocked.goto(BASE_URL, { waitUntil: "networkidle" })
    await blocked.getByRole("button", { name: labels.delivery, exact: true }).click()
    await assertHuman(blocked)
    assert.equal(await blocked.getByText(deliveryPolicy.response, { exact: true }).count(), 0, `${name}: conteúdo inelegível não exibido`)
    await blocked.close()
  }
  console.log("PASS fail-closed browser fixtures: expirado, revogado, múltipla ativação → estado humano sem payload.")
} finally {
  await browser.close()
}
