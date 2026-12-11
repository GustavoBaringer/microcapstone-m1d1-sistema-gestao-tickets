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

try {
  mkdirSync(SHOTS_DIR, { recursive: true })
  const page = await browser.newPage()
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(`console: ${message.text()}`)
  })
  page.on("pageerror", (error) => failures.push(`pageerror: ${error.message}`))
  const requests = []
  page.on("request", (request) => requests.push(request.url()))
  await page.goto(BASE_URL, { waitUntil: "networkidle" })
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, `overflow em ${width}px`)
    assert.equal(await page.getByRole("button", { name: "Como funciona a troca?" }).count(), 1)
    for (const text of notices) {
      const notice = page.getByText(text, { exact: true })
      assert.equal(await notice.count(), 1)
      assert.equal(await notice.isVisible(), true, `aviso visível: ${text}`)
    }
    assert.equal(await page.locator("form,input,textarea,select").count(), 0)
    await page.screenshot({ path: path.join(SHOTS_DIR, `initial-${width}.png`), fullPage: true })
  }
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
  assert.equal(await back.count(), 1)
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
  assert.equal(await page.getByText(answer, { exact: true }).count(), 0)
  assert.equal(await page.getByRole("button", { name: "Como funciona a troca?" }).count(), 1)
  assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), "Como funciona a troca?→")
  await page.keyboard.press("Enter")
  assert.equal(await page.getByText(answer, { exact: true }).count(), 1)
  assert.equal(await page.getByText(provenance[0], { exact: true }).isVisible(), true)
  assert.deepEqual(failures, [])
  assert.equal(requests.filter((url) => new URL(url).origin !== new URL(BASE_URL).origin).length, 0)
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0)
  console.log("PASS: FLOW-01..09, inicial/resposta, teclado, reset/repetição, sem persistência/integração e 3 larguras.")
} finally {
  await browser.close()
}
