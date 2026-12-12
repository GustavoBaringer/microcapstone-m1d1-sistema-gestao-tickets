export type Route = "exchange" | "human"

export function resolveRoute(value: unknown): Route {
  return value === "exchange" ? "exchange" : "human"
}
