import { createHash, randomBytes } from "crypto";

export const INVITE_TOKEN_TTL_HOURS = 24;

export function generateInviteToken() {
  return randomBytes(32).toString("hex");
}

export function hashInviteToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function computeInviteExpiry(from = new Date()) {
  return new Date(from.getTime() + INVITE_TOKEN_TTL_HOURS * 60 * 60 * 1000);
}

