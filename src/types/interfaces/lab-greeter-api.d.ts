declare module 'lab:greeter/api@0.1.0' {
  export function greet(user: UserInfo): string;
  export function calculateFee(amountCents: bigint, rateBps: number): bigint;
  export interface UserInfo {
    name: string,
    tier: string,
  }
}
