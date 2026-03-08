import FoodCard from "./foodcard"

const FoodGallery = () => {

  const foods = [
    {
      image: "https://i.pinimg.com/1200x/43/bc/e3/43bce350cedc6cd85c2553ed02f5ee5c.jpg",
      title: "Grilled Steak",
      desc: "Juicy steak cooked with premium spices."
    },
    {
      image: "https://i.pinimg.com/1200x/61/f7/eb/61f7ebfb8ef80e65e173ca3df4c1cccd.jpg",
      title: "Italian Pasta",
      desc: "Classic pasta with creamy sauce."
    },
    {
      image: "https://i.pinimg.com/736x/c0/50/00/c0500014263e909e0e108da2fa82a27f.jpg",
      title: "Chicken Burger",
      desc: "Crispy chicken with fresh lettuce."
    },
    {
      image: "https://i.pinimg.com/736x/2f/8c/ba/2f8cba8361d3c57d2121cdaa44e8f44a.jpg",
      title: "French Fries",
      desc: "Crispy fries with a side of mayo."
    },
    {
      image: "https://i.pinimg.com/736x/74/3e/1b/743e1bbf72465a65ba0ddf5cf6c353fc.jpg",
      title: "Beverages",
      desc: "Chilled coke to make u feel fresh."
    },
    {
      image: "https://i.pinimg.com/1200x/86/6d/24/866d24d7592145b6a1c10c04a03a4e2c.jpg",
      title: "Cheese Pizza",
      desc: "Stone baked pizza with cheese."
    },
    {
      image: "https://i.pinimg.com/1200x/87/10/d9/8710d922c11083869b81e0628a275942.jpg",
      title: "Salmon Plate",
      desc: "Healthy grilled salmon."
    },
    {
      image: "https://i.pinimg.com/1200x/78/56/a2/7856a2309079d8647f5c6a9de8784fff.jpg",
      title: "Pasta Alfredo",
      desc: "Creamy white sauce pasta."
    },
    {
      image: "https://i.pinimg.com/1200x/f3/19/72/f3197299f8015f8d73cde74d593b2d75.jpg",
      title: "Spicy Ramen",
      desc: "Hot ramen with vegetables."
    },
    {
      image: "https://i.pinimg.com/736x/0e/c2/89/0ec289492947872976c5c52215280faa.jpg",
      title: "Chocolate Dessert",
      desc: "Rich chocolate delight."
    }
  ]

  return (

    <section className="py-24 px-16 bg-black">

      <h2 className="text-6xl text-orange-300 font-bold text-center mb-10">
        Our Specials!!
      </h2>

            <p className="text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
        Experience a selection of our chef’s finest creations crafted with
        premium ingredients and authentic flavors. Every dish is carefully
        prepared to deliver a memorable dining experience that blends
        tradition, taste, and modern culinary excellence.
      </p>

      <div className="flex gap-6 overflow-x-auto no-scrollbar">

        {foods.map((food, index) => (
          <FoodCard
            key={index}
            image={food.image}
            title={food.title}
            desc={food.desc}
          />
        ))}

      </div>

    </section>
  )
}

export default FoodGallery

