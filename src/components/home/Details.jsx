import React from "react";
import myimage from "../../assets/b4211627-bae1-44b2-8534-3fe77f5d2cbb.jpg"

function Details() {
  const image = [
    {
      src: myimage
    },
  ];

  return (
    <div className="w-full px-4 py-10 bg-gray-100">
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        
        {/* Left Side - Text */}
        <div className="flex flex-col justify-center text-center md:text-left transition-all duration-300 ease-in-out hover:scale-105 hover:text-pink-600">
  <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 transition-colors duration-300">
    WHO WE ARE?
  </h1>
  <p className="text-gray-600 text-lg transition-colors duration-300">
    We are passionate bakers dedicated to crafting delicious cakes with 
    love and the finest ingredients. Our goal is to bring sweetness 
    and smiles to every celebration. From classic flavors to creative 
    designs, every cake is baked fresh to perfection.
  </p>
</div>


        {/* Right Side - Image */}
        <div className="flex justify-center w-full">
          <img
            src={image[0].src}
            alt="Baker in cake shop"
            className="w-200px max-w-md rounded-2xl shadow-lg object-cover transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-pink-200"
          />
        </div>

      </section>
    </div>
  );
}

export default Details;
