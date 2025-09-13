import jwt from "jsonwebtoken";

export const genToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" } // you can change to "7d" for longer sessions
  );
};
