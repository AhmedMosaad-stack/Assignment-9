import envConfig from "../env.config.js";
import { decodeToken } from "../Utils/index.js";
const { JWT_SECRET_KEY } = envConfig.jwt;

// Verify JWT from the Authorization header and attach the user to the request.
export async function authenticate(req, res, next) {
  // Read token from the Authorization header.
  const token = req.headers.authorization;
  if (!token) {
    throw new Error("Authorization header missing", { cause: { status: 401 } });
  }

  // Decode token payload and load the user document.
  const user = await decodeToken(token, JWT_SECRET_KEY);
  if (!user) {
    throw new Error("Invalid login credentials", { cause: { status: 401 } });
  }

  // Make authenticated user available for downstream handlers.
  req.user = user;
  next();
}

// Ensure a user is already attached to the request before continuing.
export async function authorize(req, res, next) {
  const user = req.user;
  if (!user) {
    return res.status(403).json({ message: "Forbidden" });
  }
}
