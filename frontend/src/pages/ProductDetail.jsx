import React from 'react';
import { useGetSingleProductQuery, useDeleteProductMutation } from '../redux/api/products';
import { useNavigate, useParams } from 'react-router-dom';
import { BASE_URL } from '../redux/constant';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch product
  const { data: productData, error: productError, isLoading: productIsLoading } =
    useGetSingleProductQuery(id);

  const product = productData?.product || productData;

  const [deleteProduct] = useDeleteProductMutation();

  if (productIsLoading) return <Loader />;
  if (productError) return <p>Error fetching product: {productError.message}</p>;
  if (!product) return <p>No product found</p>;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
        toast.success('Product deleted successfully!');
        navigate('/'); // Go back to product list
      } catch (err) {
        console.error('Failed to delete product:', err);
        toast.error('Error deleting product');
      }
    }
  };

  const handleEdit = () => {
    navigate(`/product/edit/${id}`);
  };

  return (
    <div>

      <h2 className="font-extrabold text-4xl text-center mt-20">Product Details</h2>
    <div className="container mx-auto mt-20 flex flex-col gap-12 md:flex-row items-center px-6">
      {/* Image */}
      <div className="w-full md:w-1/2">
        <img
          src={product.image ? `${BASE_URL}/${product.image}` : '/placeholder.png'}
          alt={product.name}
          className="w-full h-80 object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Product Details */}
      <div className="w-full md:w-1/2 space-y-4">
        <h2 className="text-3xl font-bold">{product.name}</h2>
        <p className="text-gray-600">{product.description}</p>
        <p className="text-xl font-semibold text-green-600">Price: ${product.price}</p>
        {/* Display category as simple string instead of fetching from API */}
        <p className="text-sm text-gray-500">
          Category: {product.category || 'Uncategorized'}
        </p>

        {/* Edit & Delete Buttons */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={handleEdit}
            className="cursor-pointer px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
            </div>
    </div>
  );
}