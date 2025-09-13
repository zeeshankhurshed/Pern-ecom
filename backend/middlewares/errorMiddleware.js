// middlewares/errorMiddleware.js
export const errorMiddleware = (err, req, res, next) => {
  console.error("🔥 Error:", err);

  // Default error details
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle common Prisma errors
  if (err.code === "P2002") {
    // Unique constraint failed
    statusCode = 400;
    message = `Duplicate value for field: ${err.meta?.target}`;
  }

  if (err.code === "P2025") {
    // Record not found
    statusCode = 404;
    message = "Record not found";
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired, please log in again";
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};
