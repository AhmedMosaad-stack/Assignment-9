import bcrypt from "bcrypt";

export function hashPassword(password, salt = 10) {
  return bcrypt.hash(password, salt);
}
export function comparePassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}
