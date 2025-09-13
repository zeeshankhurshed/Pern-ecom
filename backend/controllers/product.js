import { asyncHandler } from "../middlewares/asyncHandler.js";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// In your product creation controller
// controllers/product.js
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category } = req.body; // Changed from categoryId to category
    const image = req.file ? req.file.path : null;

    // Validate required fields
    if (!name || !price || !category) {
      return res.status(400).json({ 
        error: "Name, price, and category are required" 
      });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description: description || null,
        price: parseFloat(price),
        image,
        category, // Simple string field instead of relation
      },
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ error: "Server error" });
  }
};



export const getProducts = asyncHandler(async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json({ message: "Products retrieved successfully", products });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error" });
  }
});

export const getProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const product = await prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        category: true, // Changed from categoryId to category
        image: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json({ 
      message: "Product retrieved successfully", 
      product 
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error" });
  }
});


export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, description, price, category, categoryId: bodyCategoryId } = req.body;

  try {
    // Find existing product first
    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Handle image (multer puts it in req.file)
    const image = req.file ? `uploads/${req.file.filename}` : existingProduct.image;

    // Determine categoryId (allow frontend to send either category or categoryId)
    const categoryId = bodyCategoryId || category || existingProduct.categoryId;

    // Build updateData dynamically (skip undefined fields)
    const updateData = {
      name: name ?? existingProduct.name,
      description: description ?? existingProduct.description,
      price: price ? parseFloat(price) : existingProduct.price,
      category:categoryId,
      image,
    };

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: updateData,
    });

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error" });
  }
});


export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const product = await prisma.product.delete({
      where: { id },
    });
    res.status(200).json({ message: "Product deleted successfully", product });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server Error" });
  }
});     