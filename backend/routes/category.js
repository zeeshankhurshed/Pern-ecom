// import express from "express";
// import { 
//   createCategory, 
//   getCategories, 
//   getCategory, 
//   updateCategory, 
//   deleteCategory 
// } from "../controllers/category.js";
// import { authentication } from "../middlewares/authentication.js";
// import { authorization } from "../middlewares/authorization.js";

// const router = express.Router();

// // Public routes
// router.post("/", createCategory);
// router.get("/get", getCategories);

// // Protected routes
// router.get("/:id", authentication, authorization("admin", "user"), getCategory);
// router.put("/:id", authentication, authorization("admin"), updateCategory);
// router.delete("/:id", authentication, authorization("admin"), deleteCategory);

// export default router;