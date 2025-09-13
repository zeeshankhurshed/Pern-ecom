// import React from "react";
// import { useGetAllCategoriesQuery} from "../redux/api/category";
// import { Link } from "react-router-dom";

// export default function ViewCategory() {
//   const { data, error, isLoading } = useGetAllCategoriesQuery(undefined, {
//     refetchOnMountOrArgChange: true,
//   });

//   if (isLoading) return <p>Loading categories...</p>;
//   if (error) return <p>Error fetching categories: {error.message}</p>;

//   const categories = data?.categories || [];

//   return (
//     <div className="container mx-auto mt-20">
//       <h2 className="text-2xl font-bold mb-4">All Categories</h2>

//       {categories.length > 0 ? (
//         <ul className="grid grid-cols-2 md:grid-cols-6 gap-4">
//           {categories.map((cat) => (
//             <li
//               key={cat.id || cat._id}
//               className="p-2 border rounded-md flex flex-col justify-between"
//             >
//               <span className="mb-2 font-semibold">{cat.name}</span>
//               <Link
//                 to={`/category/${cat.id || cat._id}`}
//                 className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
//               >
//                 View
//               </Link>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No categories found</p>
//       )}
//     </div>
//   );
// }
