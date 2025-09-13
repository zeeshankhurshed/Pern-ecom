import React from 'react';
import { useGetAllProductsQuery } from '../redux/api/products';
import { Link } from 'react-router-dom';
import Card from '../components/Card';


export default function ViewProduct() {
    const { data:productData, error:productError, isLoading:productIsLoading } = useGetAllProductsQuery();

    if (productIsLoading) return <p>Loading products...</p>;
    if (productError) return <p>Error fetching products: {productError.message}</p>;

    const products = productData?.products || productData || [];
    // console.log(products);
    
  return (
    <div className='container mx-auto mt-20'>
        <h2 className='text-2xl font-bold mb-4'>All Products</h2>

        {products.length > 0 ? (
            <ul className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                {products.map((product) => (
                    <li key={product.id} className='p-2 flex flex-col justify-between'>
                        {/* <span className='mb-2 font-semibold'>{product.name}</span>
                        <Link
                            to={`/product/${product.id}`}
                            className='px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600'
                        >
                            View
                        </Link> */}
                        <Card product={product}/>
                    </li>
                ))}
            </ul>
        ) : (
            <p>No products found</p>
        )}
    </div>
  );
}
