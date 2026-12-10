const test = require("node:test");
const assert = require("node:assert");
const { validationClaim } = require("./validate");

test("acceps a valid claim", () => {
  assert.ok(validationClaim({ id: "CLM-123456", amount: 250 }).valid);
});

test("rejects a bad id", () => {
  assert.ok(!validateClaim({id: "123", amount: 250}).valid);
})
