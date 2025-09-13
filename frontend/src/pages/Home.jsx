import React from 'react';
import Hero from '../components/Hero';
import FeaturedSection from '../components/FeaturedSection';
import BenefitSection from '../components/BenefitSection';
import Testimonial from '../components/Testimonial';
import NewsLetter from '../components/NewsLetter';

export default function Home() {
  return (
    <>
     <Hero/> 
     
      {/* Featured Products Section */}
        <FeaturedSection/>

      {/* Benefits Section */}
      <BenefitSection/>

      {/* Testimonials Section */}
     <Testimonial/>

      {/* Newsletter Section */}
            <NewsLetter/>
    </>
  );
}
