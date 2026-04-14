import { Router } from "express";
import * as services from "./users.services.js";
import { authenticate } from "../../Middlewares/auth.middleware.js";

const userController = Router();

// Register a new user.
userController.post("/signup", async (req, res) => {
  const user = await services.userSignUp(req.body);
  res.status(201).json({ message: "success", user });
});

// Authenticate user and return an access token.
userController.post("/login", async (req, res) => {
  const payload = await services.userLogin(req.body);
  res.status(200).json({ message: "success", ...payload });
});

// Get the authenticated user's profile.
userController.get("/profile", authenticate, async (req, res) => {
  const user = await services.getUserProfile(req.user);
  res.status(200).json({ message: "success", user });
});

// Get all users.
userController.get("/all", async (req, res) => {
  const users = await services.getAllUsers();
  res.status(200).json({ message: "success", users });
});

// Update the authenticated user's profile.
userController.put("/update", authenticate, async (req, res) => {
  const user = await services.updateUserProfile(req.user, req.body);
  res.status(200).json({ message: "success", user });
});

// Delete the authenticated user's account.
userController.delete("/delete", authenticate, async (req, res) => {
  const deleted_user = await services.deleteLoggedInUser(req.user);
  res.status(200).json({ message: "User deleted successfully", deleted_user });
});
export default userController;
