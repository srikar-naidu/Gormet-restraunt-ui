const FoodCard = ({image, title, desc}) => {
  return (

    <div className="w-[260px] shrink-0 bg-[#161616] rounded-xl p-4">

      <img
        src={image}
        alt=""
        className="w-full h-[160px] object-cover rounded-lg mb-4"
      />

      <h3 className="text-lg text-orange-300 font-semibold">
        {title}
      </h3>

      <p className="text-gray-400 text-sm">
        {desc}
      </p>

    </div>

  )
}

export default FoodCard
