const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between px-16 py-6">

      {/* Left - Logo */}
      <h1 className="text-lg font-bold text-white tracking-wide">
        Venob<span className="text-orange-400">HD</span>
      </h1>

      {/* Right - Menu */}
      <div className="flex items-center gap-10 text-sm text-gray-300">

        <ul className="flex gap-8">
          <li className="cursor-pointer hover:text-orange-400">Home</li>
          <li className="cursor-pointer hover:text-orange-400">Portfolio</li>
          <li className="cursor-pointer hover:text-orange-400">Light</li>
          <li className="cursor-pointer hover:text-orange-400">About</li>
          <li className="cursor-pointer hover:text-orange-400">Contact</li>
        </ul>

        <button className="bg-black text-orange-300 px-5 py-2 rounded-full text-sm">
          Reserve Table
        </button>

      </div>

    </nav>
  )
}

export default Navbar
