import React from "react";


function Motive() {
  const cakeData = [
    {
      id: 1,
      title: "Chocolate Delight",
      description:
        "Rich, decadent chocolate cakes that melt in your mouth and satisfy every chocolate craving.",
      img:
        "https://content.jdmagicbox.com/v2/comp/samastipur/l4/9999p6274.6274.240314064525.c2l4/catalogue/sisodiya-cake-shop-dalsinghsarai-samastipur-cake-shops-4cybglq1en.jpg",
    },
    {
      id: 2,
      title: "Fruit Infusion",
      description:
        "Fresh fruit-infused cakes offering a light, fruity flavor perfect for any occasion.",
      img:
        "https://legateaucakes.com/cdn/shop/files/Barnyard_JunglePalsCake_3_af2e138e-04e9-4b33-a4c4-1cb7d7a87083.png?v=1711434045&width=493",
    },
    {
      id: 3,
      title: "Classic Vanilla",
      description:
        "Soft and fluffy vanilla cakes, a timeless favorite for birthdays and celebrations.",
      img:
        "https://assets.epicurious.com/photos/62b9e092ba4911ad9d7f93ac/1:1/w_3807,h_3807,c_limit/ChiffonCake_HERO_062322_36161.jpg",
    },
  ];

  return (
    <div>
      <section className="relative min-h-screen bg-yellow-50 p-10">
        <h1 className="text-4xl font-bold text-black flex justify-center items-center mb-10">
          Cake Varieties
        </h1>

        {/* Grid layout for cake cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {cakeData.map((cake) => (
            <div
              key={cake.id}
              className="p-4 bg-white rounded shadow-md text-gray-700 flex flex-col items-center
                         transform transition duration-300 hover:scale-105 hover:shadow-xl"
            >
              <img
                src={cake.img}
                alt={cake.title}
                className="w-full h-48 object-cover rounded mb-4 transform transition duration-300 hover:scale-110"
              />
              <h2 className="text-2xl font-semibold mb-2">{cake.title}</h2>
              <p className="text-center">{cake.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Motive;


