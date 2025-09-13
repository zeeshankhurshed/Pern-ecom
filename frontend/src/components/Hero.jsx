import React from 'react';
import { useGetAllProductsQuery } from '../redux/api/products';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Hero = () => {
  const { data, isLoading } = useGetAllProductsQuery();
  
  // Helper functions
  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/300x200?text=No+Image';
    const normalizedPath = imagePath.replace(/\\/g, '/');
    return `http://localhost:3000/${normalizedPath}`;
  };

  // Group products by category and get first product image for each category
  const categoriesWithImages = {};
  if (data && data.products) {
    data.products.forEach(product => {
      if (!categoriesWithImages[product.category]) {
        categoriesWithImages[product.category] = {
          count: 0,
          image: product.image // Use first product image as category image
        };
      }
      categoriesWithImages[product.category].count++;
    });
  }

  // Carousel settings
  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    fade: true,
  };

  // Get category icon based on category name
  const getCategoryIcon = (category) => {
    switch(category.toLowerCase()) {
      case 'oil': return '💧';
      case 'monitor': return '❤️';
      case 'toothbrush': return '🦷';
      case 'light': return '💡';
      case 'humidifier': return '🌫️';
      case 'hair care': return '💇';
      default: return '⚕️';
    }
  };

  return (
    <div className="home-page">
      {/* Category Showcase Section with Carousel */}
      <section className="py-16 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-indigo-800 mb-4">Shop By Category</h2>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore our wide range of wellness products organized by category to find exactly what you need
          </p>
          
          {Object.keys(categoriesWithImages).length > 0 ? (
            <Slider {...carouselSettings}>
              {Object.entries(categoriesWithImages).map(([category, info]) => (
                <div key={category} className="!flex flex-col md:flex-row items-center gap-8 p-4">
                  {/* Text Content */}
                  <div className="w-full md:w-1/2 space-y-6">
                    <div className="bg-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mb-6">
                      <span className="text-3xl">{getCategoryIcon(category)}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-indigo-800">{category}</h3>
                    <p className="text-gray-600 text-lg">
                      Discover our collection of {info.count} high-quality {category.toLowerCase()} products 
                      designed to enhance your wellbeing and daily routine.
                    </p>
                    <div className="flex items-center mt-4">
                      <span className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium">
                        {info.count} {info.count === 1 ? 'Product' : 'Products'}
                      </span>
                    </div>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full transition duration-300 mt-6">
                      Explore {category}
                    </button>
                  </div>
                  
                  {/* Image Content */}
                  <div className="w-full md:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl">
                      <img
                        src={getImageUrl(info.image)}
                        alt={category}
                        className="w-full h-72 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/500x300?text=Category+Image';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-6">
                        <span className="text-white text-lg font-semibold">Featured {category} Product</span>
                      </div>
                    </div>
                    
                    {/* Mini product grid for this category */}
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {data.products
                        .filter(product => product.category === category)
                        .slice(0, 3)
                        .map(product => (
                          <div key={product.id} className="rounded-lg overflow-hidden shadow-md">
                            <img
                              src={getImageUrl(product.image)}
                              alt={product.name}
                              className="w-full h-20 object-cover"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/100x80?text=Product';
                              }}
                            />
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No categories available.</p>
            </div>
          )}
          
          {/* Category indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Object.keys(categoriesWithImages).map((category, index) => (
              <button
                key={category}
                className="w-3 h-3 rounded-full bg-indigo-300 hover:bg-indigo-600 focus:outline-none"
                aria-label={`Go to ${category} category`}
              >
                <span className="sr-only">{category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;