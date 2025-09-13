import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { useUpdateProductMutation, useGetSingleProductQuery } from "../redux/api/products";

// Zod schema for validation
const productSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(3, "Description must be at least 3 characters"),
  price: z.number().min(1, "Price must be at least 1 dollar"),
  category: z.string().min(1, "Please enter a category"),
  image: z.any(),
});

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);

  // Fetch single product
const { data: productData, isLoading, error } = useGetSingleProductQuery(id);
const product = productData?.product || productData;

// // Log the object clearly
// console.log("product:", product);
// console.table(product); // optional, gives a nice table view
  
  const [editProduct, { isLoading: updating }] = useUpdateProductMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      price: "",
      category: "",
      image: null,
    },
    resolver: zodResolver(productSchema),
  });

  // Populate form fields when product data is fetched
  useEffect(() => {
    if (product) {
      setValue("name", product.name || "");
      setValue("description", product.description || "");
      setValue("price", product.price || 0);
      setValue("category", product.category || "");
    }
  }, [product, setValue]);

  const onSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("price", values.price);
      formData.append("category", values.category);
      if (image) formData.append("image", image[0]);

      const result = await editProduct({ id, data: formData }).unwrap();
      toast.success("Product updated successfully!");
      navigate("/"); // Redirect after update
    } catch (err) {
      console.error(err);
      toast.error(err.data?.error || "Failed to update product");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setImage(e.target.files);
  };

  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error fetching product: {error.message}</p>;

  return (
    <div className="flex justify-center items-center shadow-md p-3 max-w-md mx-auto rounded-lg mt-20">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <h2 className="text-2xl font-bold text-center mb-6">Edit Product</h2>

        {/* Name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter product name"
            className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            {...register("name")}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label htmlFor="description" className="text-sm font-medium">Description</label>
          <textarea
            id="description"
            placeholder="Enter product description"
            className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            {...register("description")}
            rows={4}
          />
          {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
        </div>

        {/* Price */}
        <div className="flex flex-col gap-2">
          <label htmlFor="price" className="text-sm font-medium">Price</label>
          <input
            id="price"
            type="number"
            placeholder="Enter product price"
            className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            {...register("price", { valueAsNumber: true })}
          />
          {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="text-sm font-medium">Category</label>
          <input
            id="category"
            type="text"
            placeholder="Enter product category"
            className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            {...register("category")}
          />
          {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
        </div>

        {/* Image */}
        <div className="flex flex-col gap-2">
          <label htmlFor="image" className="text-sm font-medium">Product Image</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
            onChange={handleFileChange}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <button
            type="submit"
            disabled={updating}
            className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 cursor-pointer"
          >
            {updating ? "Saving..." : "Save Product"}
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
