import express from "express";
import { createUser, loginUser, logoutUser } from "../controllers/user.js";
import { authentication } from "../middlewares/authentication.js";
import { authorization } from "../middlewares/authorization.js";

const router = express.Router();

// Public routes
router.post("/register", createUser);
router.post("/login", loginUser);

// Protected route
router.post("/logout", logoutUser);




export default router;
