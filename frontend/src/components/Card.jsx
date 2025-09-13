import React from 'react';
import { Link } from 'react-router-dom';

export default function Card({ product }) {
  // console.log(product);
  
  // Prepend backend URL if needed
  const backendURL = "http://localhost:3000"; // change in production
  const imageUrl = product.image ? `${backendURL}/${product.image}` : "/placeholder.png";

  return (
    <div className="border rounded-lg overflow-hidden shadow-md flex flex-col">
      <img 
        src={imageUrl} 
        alt={product.name} 
        className="w-full h-40 object-cover" 
      />

      <div className="px-4 py-2 bg-gray-800 text-white flex-1 flex flex-col">
        <h3 className="text-lg font-bold">{product.name}</h3>
        <p className="text-sm flex-1">{product.description.slice(0,20)}...</p>
        <p className="text-sm mt-1">Price: ${product.price}</p>  

        <Link
          to={`/product-detail/${product.id}`}
          className="mt-2 px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 text-center"
        >
          View
        </Link>
      </div>
    </div>
  );
}
