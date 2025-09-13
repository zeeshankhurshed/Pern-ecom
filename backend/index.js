import express from 'express';
import { PrismaClient } from '@prisma/client';
import { errorMiddleware } from './middlewares/errorMiddleware.js';
import userRoutes from './routes/user.js';
import productRoutes from './routes/product.js';
// import categoryRoutes from './routes/category.js';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';

dotenv.config();

const prisma = new PrismaClient();
const app = express();

// ✅ Middleware setup - ORDER MATTERS!
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(cookieParser());

// ✅ CRITICAL: Body parsing middleware must come before routes
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ✅ Serve uploads as static files
const __dirname = path.resolve();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Routes (these come AFTER body parsing middleware)
app.use('/users', userRoutes);
app.use('/products', productRoutes);
// app.use('/categories', categoryRoutes);

// ✅ Error middleware (must be last)
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});