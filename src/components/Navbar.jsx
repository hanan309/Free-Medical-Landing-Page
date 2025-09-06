import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold cursor-pointer">
          E<span className="text-blue-600">-Sheba</span>
        </div>

        <ul className="hidden md:flex space-x-8 text-base font-medium ">
          <li className="text-blue-600  cursor-pointer hover:text-blue-600">Home</li>
          <li className="cursor-pointer hover:text-blue-600">About</li>
          <li className="cursor-pointer hover:text-blue-600">Application</li>
          <li className="cursor-pointer hover:text-blue-600">History</li>
        </ul>

        <div className="hidden md:flex space-x-4">
          <button className="px-5 py-2 border border-blue-600 rounded-full text-blue-600 bg-white hover:bg-blue-50 cursor-pointer">
            Login
          </button>
          <button className="px-5 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 cursor-pointer">
            Sign Up
          </button>
        </div>

        <div className="md:hidden">
          <button
            className="text-blue-600 text-3xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mt-4 md:hidden bg-white shadow-md p-4 space-y-4">
          <ul className="space-y-2 text-gray-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">About</li>
            <li className="hover:text-blue-600 cursor-pointer">Application</li>
            <li className="hover:text-blue-600 cursor-pointer">History</li>
          </ul>
          <div className="flex flex-col space-y-2 mt-4">
            <button className="px-5 py-2 border border-blue-600 rounded-full text-blue-600 bg-white hover:bg-blue-50">
              Login
            </button>
            <button className="px-5 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
