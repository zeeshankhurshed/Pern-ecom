import React from 'react';

export default function NewsLetter() {
  return (
    <div>
         <section className="py-16 bg-indigo-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated with Our Latest Products</h2>
          <p className="text-indigo-100 mb-8">Subscribe to our newsletter for exclusive offers and wellness tips</p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto sm:max-w-lg">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-l sm:rounded-r-none sm:rounded-l text-gray-800 focus:outline-none mb-2 sm:mb-0"
            />
            <button className="bg-yellow-400 text-indigo-800 font-semibold px-6 py-3 rounded-r sm:rounded-l-none sm:rounded-r hover:bg-yellow-300 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
