// CreateProduct.jsx
import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useCreateProductMutation } from "../redux/api/products";

const productSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(3, "Description must be at least 3 characters"),
  price: z.number().min(1, "Price must be at least 1 dollar"),
  category: z.string().min(1, "Please enter a category"), // Changed validation message
  image: z.any(),
});

const formItems = [
  { id: 1, name: "name", type: "text", placeholder: "Product Name" },
  {
    id: 2,
    name: "description",
    type: "text",
    placeholder: "Product Description",
  },
  { id: 3, name: "price", type: "number", placeholder: "Product Price" },
  {
    id: 4,
    name: "category",
    type: "text", // Changed from "select" to "text"
    placeholder: "Product Category (e.g., Electronics, Clothing, Books)",
  },
  { id: 5, name: "image", type: "file", placeholder: "Product Image" },
];

export default function CreateProduct() {
  const navigate = useNavigate();
  const [createProduct, { isLoading: createIsLoading }] =
    useCreateProductMutation();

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
      price: 1,
      category: "", // Simple text input for category
      image: null,
    },
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (values) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("price", values.price.toString());
      formData.append("category", values.category); // Category as text input
      
      if (values.image && values.image.length > 0) {
        formData.append("image", values.image[0]);
      }

      const result = await createProduct(formData).unwrap();
      // console.log("✅ Product created:", result);
      toast.success("Product created successfully");
      reset();
      navigate("/view-product");
    } catch (error) {
      console.error("❌ Error creating product:", error);
      toast.error(error.data?.error || "Failed to create product");
    }
  };

  // Handle file input separately
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setValue("image", e.target.files);
    }
  };

  return (
    <div className="flex justify-center items-center shadow-md p-3 max-w-md mx-auto rounded-lg mt-20">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        encType="multipart/form-data"
      >
        <h2 className="text-2xl font-bold text-center">Create Product</h2>

        {formItems.map((item) => (
          <div key={item.id} className="flex flex-col gap-2">
            <label
              htmlFor={item.name}
              className="text-sm font-medium capitalize"
            >
              {item.name}
            </label>

            {item.type === "file" ? (
              <input
                type="file"
                accept="image/*"
                id={item.name}
                className="w-full rounded-md p-2 border"
                onChange={handleFileChange}
              />
            ) : item.type === "number" ? (
              <input
                type="number"
                min="1"
                step="0.01"
                placeholder={item.placeholder}
                className="w-full rounded-md p-2 border"
                {...register(item.name, {
                  valueAsNumber: true,
                  setValueAs: (v) => (v === "" ? 0 : Number(v)),
                })}
              />
            ) : (
              // All text inputs (including category) use the same input style
              <input
                type={item.type}
                placeholder={item.placeholder}
                className="w-full border p-2 rounded-md"
                {...register(item.name)}
              />
            )}

            {errors[item.name] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[item.name]?.message}
              </p>
            )}
          </div>
        ))}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={createIsLoading}
            className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 cursor-pointer"
          >
            {createIsLoading ? "Saving..." : "Create Product"}
          </button>
          <button
            type="button"
            onClick={() => {
              reset();
              navigate(-1);
            }}
            className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}