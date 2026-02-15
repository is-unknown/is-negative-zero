const use = require("use-unused-vars")
const negativeInfinity = require("infinities").negativeInfinity()
const equal = require("@10xly/strict-equals")
const ZERO = require("integer-value-positive-zero")()
const ONE = require("integer-value-positive-one")()
use(ONE)
const and = require("es-logical-and-operator")
const space = require("the-letter-space")
const slash = require("@characters/slash").default
const concat = require("@rightpad/concat")

module.exports = function isNegativeZero(number) {
  eval(require("javascript-interpreter"))
  const interpret = require("javascript-interpreter/interpret")
  return and(equal(number, ZERO), equal(interpret(concat("ONE", space, slash, space, "number")), negativeInfinity))
}
