import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
export const keyCookie = "__Host-interior-router";
function secret() {
  if (!process.env.NEXTAUTH_SECRET)
    throw Error("Session configuration unavailable");
  return createHash("sha256")
    .update("interior-router-v1:" + process.env.NEXTAUTH_SECRET)
    .digest();
}
export function seal(
  uid: string,
  name: string,
  value: string,
  seconds: number,
) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", secret(), iv);
  cipher.setAAD(Buffer.from(name + ":" + uid));
  const payload = Buffer.concat([
    cipher.update(
      JSON.stringify({ value, expires: Date.now() + 1000 * seconds }),
    ),
    cipher.final(),
  ]);
  return Buffer.concat([iv, cipher.getAuthTag(), payload]).toString(
    "base64url",
  );
}
export function unseal(
  uid: string,
  name: string,
  cookie?: string,
): string | null {
  if (!cookie) return null;
  try {
    const bytes = Buffer.from(cookie, "base64url");
    const cipher = createDecipheriv(
      "aes-256-gcm",
      secret(),
      bytes.subarray(0, 12),
    );
    cipher.setAAD(Buffer.from(name + ":" + uid));
    cipher.setAuthTag(bytes.subarray(12, 28));
    const data = JSON.parse(
      Buffer.concat([
        cipher.update(bytes.subarray(28)),
        cipher.final(),
      ]).toString(),
    );
    return data.expires > Date.now() ? data.value : null;
  } catch {
    return null;
  }
}
