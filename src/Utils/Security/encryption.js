import envConfig from "../../env.config.js";
import crypto from "crypto";

const { ENC_KEY, IV_LENGTH } = envConfig.encryption;
const key = Buffer.from(ENC_KEY, "hex");

export function encrypt(plainText) {
  const iv = crypto.randomBytes(Number(IV_LENGTH));

  // Convert the 64-character hex string into a 32-byte Buffer
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  let encrypted = cipher.update(plainText, "utf-8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`;
}

export function decrypt(encryptedText) {
  const [ivHex, encryptedData] = encryptedText.split(":");
  const iv = Buffer.from(ivHex, "hex");
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  let decrypted = decipher.update(encryptedData, "hex", "utf-8");
  decrypted += decipher.final("utf-8")

  return decrypted;
}
