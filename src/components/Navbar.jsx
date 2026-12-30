
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="relative z-10 flex items-center justify-between px-12 py-6 max-lg:flex-col max-lg:gap-5 max-lg:px-8">
      <img src={`${process.env.PUBLIC_URL}/image/LGG.svg`} alt="Logo" className="w-[65px] max-sm:w-[50px]" />

      <nav>
        <ul className="flex flex-wrap gap-8 max-lg:justify-center max-sm:flex-col max-sm:items-center max-sm:gap-3">
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/">Home</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/about">About</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/restaurants">Restaurants</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/hotels">Hotel</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/tourist">Tourist Attraction</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/contact">Contact us</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/login">Login</Link></li>
          <li><Link className="text-lg text-white hover:text-gray-300 hover:underline max-sm:text-base" to="/signup">Sign Up</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
