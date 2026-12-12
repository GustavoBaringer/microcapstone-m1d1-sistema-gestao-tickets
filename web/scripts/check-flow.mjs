import assert from "node:assert/strict"
import { mkdirSync, readFileSync } from "node:fs"
import path from "node:path"

import { chromium } from "playwright-core"

import { requireChromium } from "./browser.mjs"

const BASE_URL = process.env.BASE_URL ?? "http://localhost:13000"
const SHOTS_DIR = process.env.SHOTS_DIR ?? "shots"
const CHROMIUM_PATH = requireChromium()
const answer =
  "Nesta loja fictícia, a troca começa pela conferência do comprovante de compra e das condições do produto. A análise e a autorização são feitas por uma pessoa. Esta demonstração não recebe documentos nem cria solicitações."
const notices = ["Demonstração acadêmica", "Dados e políticas fictícios", "Esta é uma simulação. Nenhuma solicitação foi enviada."]
const provenance = ["Política fictícia de trocas", "POL-TROCA-DEMO", "1.0.0"]
const policy = JSON.parse(readFileSync(new URL("../src/data/exchange-policy.json", import.meta.url), "utf8"))
assert.deepEqual(policy, {
  source: provenance[0],
  id: provenance[1],
  version: provenance[2],
  response: answer,
})
const browser = await chromium.launch({ executablePath: CHROMIUM_PATH, headless: true })
const failures = []
async function tabTo(page, locator, description) {
  for (let i = 0; i < 8; i += 1) {
    await page.keyboard.press("Tab")
    if (await locator.evaluate((element) => element === document.activeElement)) return
  }
  assert.fail(`Tab não alcançou ${description}`)
}

async function assertOnlyExpectedControls(page, buttonNames) {
  const interactive = page.locator(
    'button, a, input, textarea, select, form, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]',
  )
  assert.equal(await interactive.count(), buttonNames.length + 1, "somente link de início e ações permitidas")
  assert.equal(await page.locator("button").count(), buttonNames.length, "somente botões nativos previstos")
  for (const name of buttonNames) assert.equal(await page.getByRole("button", { name }).count(), 1, `ação permitida: ${name}`)
  const homeLink = page.getByRole("link", { name: "Início da demonstração" })
  assert.equal(await homeLink.count(), 1)
  assert.equal(await homeLink.getAttribute("href"), "#inicio")
}

async function assertNotices(page) {
  for (const text of notices) {
    const notice = page.getByText(text, { exact: true })
    assert.equal(await notice.count(), 1, `uma ocorrência do aviso: ${text}`)
    assert.equal(await notice.isVisible(), true, `aviso visível: ${text}`)
  }
}

async function assertStart(page) {
  await assertOnlyExpectedControls(page, ["Como funciona a troca?", "Falar com uma pessoa"])
  await assertNotices(page)
  assert.equal(await page.getByText(answer, { exact: true }).count(), 0)
  assert.equal(await page.getByRole("heading", { name: "Atendimento humano simulado", exact: true }).count(), 0)
  assert.equal(await page.locator("form,input,textarea,select").count(), 0)
}

async function assertHuman(page) {
  assert.equal(await page.getByRole("heading", { name: "Atendimento humano simulado", exact: true }).count(), 1)
  assert.equal(await page.getByText("Em uma operação real, este caso seria direcionado ao suporte humano.", { exact: true }).count(), 1)
  await assertOnlyExpectedControls(page, ["Voltar ao início"])
  await assertNotices(page)
  assert.equal(await page.getByText(answer, { exact: true }).count(), 0)
  assert.equal(await page.locator("form,input,textarea,select").count(), 0)
}

function isForbiddenBusinessRequest({ url, method, resourceType }, base) {
  const requestUrl = new URL(url)
  return (
    requestUrl.origin !== base.origin ||
    ["fetch", "xhr", "ping", "eventsource"].includes(resourceType) ||
    method !== "GET" ||
    requestUrl.pathname.startsWith("/api/")
  )
}

try {
  mkdirSync(SHOTS_DIR, { recursive: true })
  const page = await browser.newPage()
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(`console: ${message.text()}`)
  })
  page.on("pageerror", (error) => failures.push(`pageerror: ${error.message}`))
  const requests = []
  const websockets = []
  page.on("request", (request) =>
    requests.push({
      url: request.url(),
      method: request.method(),
      resourceType: request.resourceType(),
    }),
  )
  page.on("websocket", (socket) => websockets.push(socket.url()))
  await page.goto(BASE_URL, { waitUntil: "networkidle" })
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `overflow em ${width}px`)
    await assertStart(page)
    await page.screenshot({ path: path.join(SHOTS_DIR, `initial-${width}.png`), fullPage: true })
  }

  // HUMAN from initial: use the second native action by keyboard.
  await tabTo(page, page.getByRole("button", { name: "Falar com uma pessoa" }), "encaminhamento humano inicial")
  await page.keyboard.press("Enter")
  await assertHuman(page)
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `overflow humano inicial em ${width}px`)
    await assertHuman(page)
    await page.screenshot({ path: path.join(SHOTS_DIR, `human-${width}.png`), fullPage: true })
  }
  const humanBack = page.getByRole("button", { name: "Voltar ao início" })
  await tabTo(page, humanBack, "retorno do estado humano")
  await page.keyboard.press("Space")
  await assertStart(page)
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Como funciona a troca?→")

  // Exchange remains driven by the local policy JSON.
  const start = page.getByRole("button", { name: "Como funciona a troca?" })
  await tabTo(page, start, "o botão inicial")
  await page.keyboard.press("Enter")
  const response = page.getByText(answer, { exact: true })
  assert.equal(await response.count(), 1)
  assert.equal(await response.isVisible(), true, "resposta visível")
  for (const text of provenance) {
    const source = page.getByText(text, { exact: true })
    assert.equal(await source.count(), 1, `proveniência: ${text}`)
    assert.equal(await source.isVisible(), true, `proveniência visível: ${text}`)
  }
  const back = page.getByRole("button", { name: "Voltar ao início" })
  await assertOnlyExpectedControls(page, ["Voltar ao início", "Falar com uma pessoa"])
  await assertNotices(page)
  assert.equal(await page.locator("form,input,textarea,select").count(), 0)
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `overflow resposta em ${width}px`)
    for (const text of notices) {
      const notice = page.getByText(text, { exact: true })
      assert.equal(await notice.count(), 1)
      assert.equal(await notice.isVisible(), true, `aviso visível: ${text}`)
    }
    await page.screenshot({ path: path.join(SHOTS_DIR, `resposta-${width}.png`), fullPage: true })
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await tabTo(page, back, "o botão de retorno")
  await page.keyboard.press("Space")
  await assertStart(page)
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Como funciona a troca?→")
  await page.keyboard.press("Enter")
  assert.equal(await page.getByText(answer, { exact: true }).count(), 1)
  assert.equal(await page.getByText(provenance[0], { exact: true }).isVisible(), true)

  // HUMAN from the T2 answer: the human state must expose only its reset action.
  await tabTo(page, page.getByRole("button", { name: "Falar com uma pessoa" }), "encaminhamento humano após orientação")
  await page.keyboard.press("Space")
  await assertHuman(page)
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Atendimento humano simulado")
  await tabTo(page, page.getByRole("button", { name: "Voltar ao início" }), "retorno humano após orientação")
  await page.keyboard.press("Enter")
  await assertStart(page)
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Como funciona a troca?→")
  await page.keyboard.press("Enter")
  assert.equal(await page.getByText(answer, { exact: true }).count(), 1, "o fluxo de troca pode ser repetido após o fallback")
  assert.deepEqual(failures, [])
  const base = new URL(BASE_URL)
  assert.equal(
    isForbiddenBusinessRequest(
      { url: new URL("/api/request", base).href, method: "GET", resourceType: "fetch" },
      base,
    ),
    true,
    "detector bloqueia GET /api/request na mesma origem",
  )
  const forbiddenRequests = requests.filter((request) => isForbiddenBusinessRequest(request, base))
  assert.deepEqual(forbiddenRequests, [], "sem chamadas de negócio/backend, inclusive same-origin")
  const nonViteWebsockets = websockets.filter((url) => {
    const socket = new URL(url)
    return socket.hostname !== base.hostname || socket.port !== base.port || socket.pathname !== "/"
  })
  assert.deepEqual(nonViteWebsockets, [], "somente WebSocket HMR do Vite na mesma origem")
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0)
  console.log("PASS: FLOW-01..09 e FALLBACK-01..12; 3 estados, teclado, reset/repetição, sem persistência/integração e 3 larguras.")

  const probePolicy = {
    source: "Fonte alternativa sintética de teste",
    id: "POL-TROCA-PROBE",
    version: "9.8.7",
    response: "Resposta alternativa sintética servida somente ao teste de proveniência.",
  }
  const probePage = await browser.newPage()
  let policyIntercepted = false
  await probePage.route("**/src/data/exchange-policy.json*", async (route) => {
    policyIntercepted = true
    await route.fulfill({
      contentType: "application/javascript",
      body: `export default ${JSON.stringify(probePolicy)};`,
    })
  })
  await probePage.goto(BASE_URL, { waitUntil: "networkidle" })
  assert.equal(policyIntercepted, true, "o módulo JSON local foi interceptado na página isolada")
  await probePage.getByRole("button", { name: "Como funciona a troca?" }).click()
  for (const value of Object.values(probePolicy)) {
    const rendered = probePage.getByText(value, { exact: true })
    assert.equal(await rendered.count(), 1, `valor alternativo vindo do JSON interceptado: ${value}`)
    assert.equal(await rendered.isVisible(), true, `valor alternativo visível: ${value}`)
  }
  assert.equal(await probePage.getByText(answer, { exact: true }).count(), 0, "a resposta não está hardcoded")
  await probePage.close()
} finally {
  await browser.close()
}
