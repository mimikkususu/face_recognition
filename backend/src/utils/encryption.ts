 import crypto from "crypto";

const ALGORITHM = "aes-256-cbc";
const KEY = crypto.createHash("sha256").update(String(process.env.ENCRYPTION_SECRET_KEY)).digest();
const IV = Buffer.alloc(16, 0); // 固定IV（必要ならランダム化も可能）

export const encrypt = (data: string): string => {
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, IV);
  return cipher.update(data, "utf8", "base64") + cipher.final("base64");
};

export const decrypt = (encrypted: string): string => {
  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, IV);
  return decipher.update(encrypted, "base64", "utf8") + decipher.final("utf8");
};
