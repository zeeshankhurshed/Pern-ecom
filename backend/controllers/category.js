// import { PrismaClient } from "@prisma/client";
// import { asyncHandler } from "../middlewares/asyncHandler.js";

// const prisma=new PrismaClient();

// export const createCategory = async (req, res) => {
//     console.log('Headers:', req.headers);
//   console.log('Content-Type:', req.get('Content-Type'));
//   console.log('Request body:', req.body);
//   try {
//     console.log('Request body:', req.body); // Debug log
    
//     // ✅ Check if req.body exists and has the expected structure
//     if (!req.body || typeof req.body !== 'object') {
//       return res.status(400).json({ 
//         error: "Invalid request body" 
//       });
//     }

//     const { name, description } = req.body;

//     // ✅ Validate required fields
//     if (!name || name.trim() === '') {
//       return res.status(400).json({ 
//         error: "Category name is required" 
//       });
//     }

//     // ✅ Create category with only the fields that exist in your schema
//     const category = await prisma.category.create({
//       data: {
//         name: name.trim(),
//         // Only include description if your Prisma schema has this field
//         // description: description ? description.trim() : null,
//       },
//     });

//     res.status(201).json({
//       message: "Category created successfully",
//       category,
//     });
//   } catch (error) {
//     console.error("Create category error:", error);
//     res.status(500).json({ 
//       error: "Server error",
//       // Only include details in development
//       ...(process.env.NODE_ENV === 'development' && { details: error.message })
//     });
//   }
// };


// export const getCategories = asyncHandler(async (req, res) => {
//   try {
//     console.log('Fetching categories...');
//     const categories = await prisma.category.findMany();
//     console.log('Categories found:', categories.length);
//     res.status(200).json({ message: "Categories retrieved successfully", categories });
//   } catch (error) {
//     console.error('Error in getCategories:', error.message);
//     res.status(500).json({ error: "Server Error" });
//   }
// });


// export const getCategory =asyncHandler (async (req, res) => {
//   const { id } = req.params;

//   try {
//     const category = await prisma.category.findUnique({
//       where: { id },
//       select: {
//         id: true,
//         name: true,
//       },
//     });
//     res.status(200).json({ message: "Category retrieved successfully", category });
//   } catch (error) {
//     console.error(error.message);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// export const updateCategory =asyncHandler (async (req, res) => {
//   const { id } = req.params;
//   const { name } = req.body;

//   try {
//     const category = await prisma.category.update({
//       where: { id },
//       data: { name },
//     });
//     res.status(200).json({ message: "Category updated successfully", category });
//   } catch (error) {
//     console.error(error.message);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// export const deleteCategory = asyncHandler(async (req, res) => {
//   const { id } = req.params;

//   try {
//     const category = await prisma.category.delete({
//       where: { id },
//     });
    
//     res.status(200).json({ message: "Category deleted successfully", category });
//   } catch (error) {
//     console.error("Prisma error:", error);

//     // Handle record not found
//     if (error.code === 'P2025') {
//       return res.status(404).json({ error: "Category not found" });
//     }
    
//     // Handle foreign key constraint violation
//     if (error.code === 'P2003') {
//       return res.status(409).json({ 
//         error: "Cannot delete category: It's referenced by other records" 
//       });
//     }
    
//     // Handle database connection issues
//     if (error.code === 'P1001') {
//       return res.status(503).json({ 
//         error: "Cannot connect to database server" 
//       });
//     }

//     res.status(500).json({ 
//       error: "Internal server error",
//       ...(process.env.NODE_ENV === 'development' && { details: error.message })
//     });
//   }
// });