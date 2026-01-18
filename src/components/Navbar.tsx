const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-white">
          Rohit Joseph Ambooken
        </span>

        <div className="space-x-6 hidden md:block">
          <a href="#home" className="text-gray-300 hover:text-white">
            Home
          </a>
          <a href="#services" className="text-gray-300 hover:text-white">
            Services
          </a>
          <a href="#projects" className="text-gray-300 hover:text-white">
            Projects
          </a>
          <a href="#contact" className="text-gray-300 hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
