import { existsSync, readdirSync } from "node:fs"
import { homedir } from "node:os"
import path from "node:path"

export function findChromium() {
  const override = process.env.CHROMIUM_PATH ?? process.env.CHROME_PATH
  if (override) return existsSync(override) ? override : null

  const cache =
    process.platform === "win32"
      ? path.join(process.env.LOCALAPPDATA ?? path.join(homedir(), "AppData", "Local"), "ms-playwright")
      : path.join(homedir(), ".cache", "ms-playwright")
  if (!existsSync(cache)) return null

  const revision = (directory) => Number(directory.split("-").pop())
  const candidates = readdirSync(cache)
    .filter((directory) => /^chromium-\d+$/.test(directory))
    .sort((a, b) => revision(b) - revision(a))
  for (const directory of candidates) {
    for (const relativePath of [
      "chrome-win64/chrome.exe",
      "chrome-win/chrome.exe",
      "chrome-linux64/chrome",
      "chrome-linux/chrome",
    ]) {
      const executable = path.join(cache, directory, relativePath)
      if (existsSync(executable)) return executable
    }
  }
  return null
}

export function requireChromium() {
  const executablePath = findChromium()
  if (executablePath) return executablePath

  const override = process.env.CHROMIUM_PATH ?? process.env.CHROME_PATH
  throw new Error(
    override
      ? `Chromium não encontrado em ${override}. Confira CHROMIUM_PATH/CHROME_PATH.`
      : "Chromium não encontrado no cache do Playwright. Instale o navegador com `npx playwright@latest install chromium` ou defina CHROMIUM_PATH/CHROME_PATH.",
  )
}
