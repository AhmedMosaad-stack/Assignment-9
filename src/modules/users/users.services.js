import {
  comparePassword,
  decodeToken,
  encrypt,
  generateToken,
  hashPassword,
} from "../../Utils/index.js";
import UserRepository from "../../Repos/user.repo.js";
import envConfig from "../../env.config.js";

// Destructure JWT config from envConfig
const { JWT_SECRET_KEY, JWT_EXPIRATION } = envConfig.jwt;

// Create a new user after validating uniqueness and preparing secure fields.
export async function userSignUp(body) {
  const { name, email, password, phone, age } = body;
  // Prevent duplicate accounts with the same email.

  const isExist = await UserRepository.findOneDocument({ email });
  if (isExist) {
    throw new Error("User already exists", { cause: { status: 409 } });
  }
  // Hash password before storing it.
  const hashedPassword = await hashPassword(password, 12);

  // Build user payload for persistence.
  const userInstance = { name, email, password: hashedPassword, age };
  if (phone) {
    // Encrypt phone number before saving.
    userInstance.phone = encrypt(phone);
  }

  return UserRepository.createDocument(userInstance);
}

// Validate login credentials and issue an access token.
export async function userLogin(body) {
  const { email, password } = body;

  const user = await UserRepository.findOneDocument({ email });
  if (!user) {
    throw new Error("Invalid email or password", { cause: { status: 401 } });
  }
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password", { cause: { status: 401 } });
  }

  // Generate JWT token.

  const accessToken = generateToken(
    { _id: user._id, email: user.email, name: user.name },
    JWT_SECRET_KEY,
    { expiresIn: JWT_EXPIRATION },
  );
  return { token: accessToken };
}

// Return profile data for the authenticated user.
export async function getUserProfile(user) {
  return user;
}

// Update allowed profile fields for the authenticated user.
export async function updateUserProfile(user, body) {
  const { _id } = user;
  const { name, email, phone, age } = body;
  if (email) {
    // Prevent assigning an email that already belongs to another account.
    const isExist = await UserRepository.findOneDocument({ email });
    if (isExist) {
      throw new Error("Email already exists.", { cause: { status: 409 } });
    }
  }
  const updatedUser = {};
  if (name) updatedUser.name = name;
  if (email) updatedUser.email = email;
  if (age !== undefined) updatedUser.age = age;
  if (phone) updatedUser.phone = encrypt(phone);
  return UserRepository.updateWithId(_id, updatedUser);
}

// Fetch all users.
export async function getAllUsers(){
  return UserRepository.findAllDocuments();
}

// Delete the authenticated user's account.
export async function deleteLoggedInUser(user){
  const { _id } = user;
  return UserRepository.deleteDocument(_id);
}