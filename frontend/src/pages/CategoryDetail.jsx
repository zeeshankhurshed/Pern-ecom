// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { toast } from 'react-hot-toast';
// import {
//   useGetSingleCategoryQuery,
//   useUpdateCategoryMutation,
//   useDeleteCategoryMutation,
// } from '../redux/api/category';

// export default function CategoryDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const { data, error, isLoading } =  useGetSingleCategoryQuery(id);
//   const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
//   const [deleteCategory, { isLoading: deleting }] = useDeleteCategoryMutation();

//   const [name, setName] = useState('');
//   const [editMode, setEditMode] = useState(false);

//   // Populate input field from API
//   useEffect(() => {
//     if (data?.category) setName(data.category.name);
//   }, [data]);

//   // Update category
//   const handleUpdate = async () => {
//     try {
//       await updateCategory({ id, data: { name } }).unwrap();
//       toast.success('Category updated successfully');
//       setEditMode(false);
//     } catch (err) {
//       console.error(err);
//       toast.error('Failed to update category');
//     }
//   };

//   // Delete category
//   const handleDelete = async () => {
//     if (!window.confirm('Are you sure you want to delete this category?')) return;

//     try {
//       await deleteCategory(id).unwrap();
//       toast.success('Category deleted successfully');
//       navigate('/view-category');
//     } catch (err) {
//       console.error('Delete error:', err);
//       if (err.status === 403) toast.error('Permission denied: Admin only');
//       else if (err.status === 401) toast.error('Please login again');
//       else toast.error('Failed to delete category');
//     }
//   };

//   if (isLoading) return <p>Loading category...</p>;
//   if (error) return <p>Error fetching category: {error.message}</p>;

//   return (
//     <div className="container mx-auto mt-20 max-w-md">
//       <h2 className="text-2xl font-bold mb-4">Category Detail</h2>

//       <div className="flex flex-col gap-4">
//         <label className="text-sm font-medium">Name</label>

//         {editMode ? (
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full rounded-md p-2 border-2 border-gray-300 focus:outline-none focus:border-blue-500"
//           />
//         ) : (
//           <span className="p-2 border rounded-md">{name}</span>
//         )}
//       </div>

//       <div className="flex justify-between mt-4">
//         {editMode ? (
//           <button
//             className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
//             onClick={handleUpdate}
//             disabled={updating}
//           >
//             {updating ? 'Updating...' : 'Save'}
//           </button>
//         ) : (
//           <button
//             className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
//             onClick={() => setEditMode(true)}
//           >
//             Edit
//           </button>
//         )}

//         <button
//           className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
//           onClick={handleDelete}
//           disabled={deleting}
//         >
//           {deleting ? 'Deleting...' : 'Delete'}
//         </button>
//       </div>
//     </div>
//   );
// }