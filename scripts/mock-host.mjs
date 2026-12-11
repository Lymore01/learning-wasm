import assert from "node:assert/strict";
import { api } from "../dist/greeter-js/greeter.component.js";

const user = { name: "Ada", tier: "gold" };
console.log("HOST -> GUEST: api.greet", user);

const greeting = api.greet(user);
console.log("GUEST -> HOST:", greeting);
assert.equal(greeting, "Hello Ada! Your account tier is GOLD.");

const amountCents = 10_000n;
const rateBps = 250;
console.log("HOST -> GUEST: api.calculateFee", {
  amountCents: amountCents.toString(),
  rateBps,
});

const fee = api.calculateFee(amountCents, rateBps);
console.log("GUEST -> HOST: fee in cents =", fee.toString());
assert.equal(fee, 250n);

console.log("Mock host checks passed.");
