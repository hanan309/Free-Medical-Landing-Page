// components/Footer.jsx
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import location from '../assets/location.png';

const Footer = () => {
  return (
    <footer className="bg-blue-400 text-white px-4 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* E-sheba Column */}
        <div>
          <h3 className="text-xl font-bold mb-4">E-sheba</h3>
          <p className="text-sm mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec risus feugiat lectus risus sed ullamcorper.
          </p>
          <div className="flex space-x-4">
            <FaFacebookF className="hover:text-gray-300 cursor-pointer" />
            <FaInstagram className="hover:text-gray-300 cursor-pointer" />
            <FaTwitter className="hover:text-gray-300 cursor-pointer" />
          </div>
        </div>

        {/* Useful Links Column */}
        <div>
          <h3 className="text-xl font-bold mb-4">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:underline cursor-pointer">About Us</li>
            <li className="hover:underline cursor-pointer">Privacy Policy</li>
            <li className="hover:underline cursor-pointer">Our Mission</li>
            <li className="hover:underline cursor-pointer">Our Team</li>
          </ul>
        </div>

        {/* Address Column */}
        <div>
          <h3 className="text-xl font-bold mb-4">Address</h3>
          <div className="rounded-lg overflow-hidden">
            <img src={location} alt="Not Found" className='cursor-pointer'/>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-white pt-4 text-center text-sm">
        © 2022 All Right Reserved
      </div>
    </footer>
  );
};

export default Footer;
