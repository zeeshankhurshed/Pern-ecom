// import React from "react";
// import z from "zod";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { toast } from "react-hot-toast";
// import { useCreateCategoryMutation} from "../redux/api/category";
// import {useNavigate} from "react-router-dom";

// const categorySchema = z.object({
//   name: z.string().min(1, "Category name is required"),
// });

// export default function CreateCategory() {
//   const [createCategory, { isLoading }] =  useCreateCategoryMutation();
//   const navigate = useNavigate();

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(categorySchema),
//     defaultValues: { name: "" },
//   });

//   const onSubmit = async (data) => {
//     try {
//       await createCategory({ name: data.name }).unwrap();
//       toast.success("Category created successfully");
//       navigate("/view-category");
//       reset();
//     } catch (error) {
//       console.error(error);
//       toast.error("Error creating category");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center my-20">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="w-full max-w-md bg-white p-6 shadow-md rounded-lg"
//       >
//         <h2 className="text-2xl font-bold text-center mb-6">Create Category</h2>

//         <div className="flex flex-col gap-4">
//           <label htmlFor="name" className="text-sm font-medium">
//             Name
//           </label>
//           <input
//             id="name"
//             type="text"
//             placeholder="Enter category name"
//             className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
//             {...register("name")}
//           />
//           {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
//         </div>

//         <button
//           type="submit"
//           className="mt-6 w-full px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
//           disabled={isLoading}
//         >
//           {isLoading ? "Creating..." : "Create"}
//         </button>
//       </form>
//     </div>
//   );
// }
