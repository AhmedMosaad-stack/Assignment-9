import jwt from "jsonwebtoken";
import UserRepository from "../../Repos/user.repo.js";
//Generate token
export function generateToken(payload, secretKey, options = {}) {
  return jwt.sign(payload, secretKey, options);
}

//Verify token
export function verifyToken(token, secretKey, options = {}) {
  try {
    return jwt.verify(token, secretKey, options);
  } catch (error) {
    throw new Error("Invalid token", { cause: { status: 401 } });
  }
}

export function decodeToken(token, secretKey) {
  const decodedData = verifyToken(token, secretKey);
  if (!decodedData._id) {
    throw new Error("Invalid payload", { cause: { status: 401 } });
  }
  return UserRepository.findDocumentById(decodedData._id);
}
