import express from "express";
import { createProduct, getProducts, getProduct, updateProduct, deleteProduct } from "../controllers/product.js";
import { authentication } from "../middlewares/authentication.js";
import upload from "../middlewares/upload.js";
import { authorization } from "../middlewares/authorization.js";

const router = express.Router();

// Public routes
router.post("/create", upload.single('image'), createProduct);
router.get("/get", getProducts);

// Protected route
router.get("/:id", authentication,authorization("admin", "user"), getProduct);
router.put("/:id", authentication,authorization("admin"),upload.single('image'), updateProduct);
router.delete("/:id", authentication,authorization("admin"), deleteProduct);

export default router;