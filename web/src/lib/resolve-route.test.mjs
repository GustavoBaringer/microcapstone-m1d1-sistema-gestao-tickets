import assert from "node:assert/strict"
import test from "node:test"

import { resolveRoute } from "./resolve-route.ts"

const cases = [
  ["exchange", "exchange", "only the exact exchange option selects exchange"],
  ["human", "human", "human explicitly selects human"],
  ["unknown", "human", "unknown string defaults to human"],
  ["", "human", "blank input defaults to human"],
  ["  ", "human", "whitespace input defaults to human"],
  [null, "human", "null defaults to human"],
  [undefined, "human", "undefined defaults to human"],
  [0, "human", "number defaults to human"],
  [false, "human", "boolean defaults to human"],
  [{ route: "exchange" }, "human", "object defaults to human"],
  [[], "human", "array defaults to human"],
  ["__proto__", "human", "prototype-looking key defaults to human"],
  ["constructor", "human", "constructor key defaults to human"],
  ["toString", "human", "method-like key defaults to human"],
  [new String("exchange"), "human", "boxed string is not the exact option"],
]

test("resolveRoute routes only the exact exchange option", () => {
  for (const [value, expected, description] of cases) {
    assert.equal(resolveRoute(value), expected, description)
  }
})
