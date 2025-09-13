import { PrismaClient } from "@prisma/client";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import bcrypt from "bcryptjs";
import { genToken } from "../utils/genToken.js";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // ✅ Check if email exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // ✅ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ Create user
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword, // store hashed password
        role: role || "user", // default role if not provided
      },
    });

    // ✅ Generate JWT token
    const jwtToken = genToken(newUser.id);

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      token: jwtToken,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error" });
  }
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Check if email exists
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(400).json({ error: "Email not found" });
  }

  // Compare password
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return res.status(400).json({ error: "Password is incorrect" });
  }

  // Generate JWT
  const token = genToken(user.id);

  res.status(200).json({
    message: "Login Successful",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});


export const logoutUser = (req, res) => {
  res.clearCookie("jwt", { httpOnly: true, sameSite: "strict", secure: false });
  res.status(200).json({ message: "Logged out successfully" });
};

