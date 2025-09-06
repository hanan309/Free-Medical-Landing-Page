import { FaStar } from 'react-icons/fa';
import JC from '../assets/JC.png';
import r1 from '../assets/r1.svg';
import r2 from '../assets/r2.svg';
import r3 from '../assets/r3.svg';
import r4 from '../assets/r4.svg';
import r5 from '../assets/r5.svg';
import r6 from '../assets/r6.svg';

const AboutUs = () => {
  const profileImages = [r1, r2, r3, r4, r5, r6];
  return (
    <section className="px-6 py-12 md:px-16 lg:px-24 bg-blue-200 flex flex-col md:flex-row items-center gap-10">
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          What <span className="text-blue-600">Our Member's</span> Saying About Us
        </h2>
        <p className="text-black mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.
        </p>

        <div className="flex justify-center md:justify-start mb-4">
          {profileImages.map((img, i) => (
            <img
              key={i}
              src={img}
              alt='Profile Not Found'
              className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm font-semibold text-white"
            />
            
          ))}
        </div>

        <p className="text-blue-600 font-semibold cursor-pointer">100+ Reviews</p>
      </div>

      <div className="w-full md:w-1/2 bg-blue-50 p-6 rounded-xl shadow-md">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-white font-bold">
            <img src={JC} alt="JC Not Found" />
          </div>
          <div>
            <h4 className="text-lg font-semibold text-gray-800">Jane Cooper</h4>
            <p className="text-sm text-gray-500">12/4/17</p>
          </div>
        </div>

        <div className="flex space-x-1 text-yellow-500 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>

        <p className="text-gray-700 text-base leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
