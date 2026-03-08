const SecondSection = () => {
  return (
    <div className="grid grid-cols-2 items-center px-35 py-24 bg-[#111]">

      <div className="space-y-6">

        <h2 className="text-5xl text-orange-300 font-bold">
          Togetherness with <br/>
          Sharing with Others. I say don't share your food.
        </h2>

        <p className="text-gray-400 max-w-md">
          Our ingredients are sourced fresh everyday
          bringing you the best experience in every bite. Don't eat too much fat ass. When your stomach bloats, u gotta go to hospital.
        </p>

        <button className="border text-orange-300 border-orange-400 px-6 py-3 rounded-full">
          Order Dinner
        </button>

      </div>

      <div className="flex justify-center">
        <img
          src="https://i.pinimg.com/736x/75/68/8d/75688d6e725579039de4d271073dbfed.jpg"
          alt="dish"
          className="w-[350px] rounded-full"
        />
      </div>

    </div>
  )
}

export default SecondSection
