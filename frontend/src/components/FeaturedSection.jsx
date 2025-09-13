import React from 'react';
import { useGetAllProductsQuery } from '../redux/api/products';

export default function FeaturedSection() {
     const { data, isLoading } = useGetAllProductsQuery();
      const formatPrice = (price) => new Intl.NumberFormat('en-US').format(price);
        const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/300x200?text=No+Image';
    const normalizedPath = imagePath.replace(/\\/g, '/');
    return `http://localhost:3000/${normalizedPath}`;
  };
  return (
    <div>
         <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-indigo-800">Featured Products</h2>
            <button className="text-indigo-600 font-semibold hover:text-indigo-800">
              View All &rarr;
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data && data.products && data.products.slice(0, 4).map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img
                    src={getImageUrl(product.image)}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-indigo-700">${formatPrice(product.price)}</span>
                    <button className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg text-sm hover:bg-indigo-200">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
