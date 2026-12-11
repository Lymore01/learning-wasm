import type { UserInfo } from "./types/interfaces/lab-greeter-api.js"

export const api = {
  greet(user: UserInfo): string {
    return `Hello ${user.name}! Your account tier is ${user.tier.toUpperCase()}.`;
  },

  // Notice u64 in WIT maps to JavaScript `bigint`
  calculateFee(amountCents: bigint, rateBps: number): bigint {
    return (amountCents * BigInt(rateBps)) / 10_000n;
  },
};