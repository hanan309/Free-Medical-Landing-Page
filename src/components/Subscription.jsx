// components/NewsletterBanner.jsx
import { FaArrowRight } from 'react-icons/fa';

const Subscription = () => {
  return (
    <section className="bg-blue-600 text-white px-6 py-12 mb-10 rounded-4xl mx-15 flex flex-col items-center justify-center">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
        Subscribe To Our <span className="text-white">Newsletter</span>
      </h2>

      {/* Input + Button */}
      <form className="flex items-center w-full max-w-xl">
        {/* Input Field */}
        <input
          type="text"
          className="bg-white flex-grow px-6 py-3 rounded-l-full border-4 border-blue-600 text-gray-800 focus:outline-none"
        />

        {/* Circular Button */}
        <button
          type="submit"
          className="bg-white text-blue-500 p-4 rounded-full -ml-4 hover: transition duration-200 cursor-pointer"
        >
          <FaArrowRight />
        </button>
      </form>
    </section>
  );
};

export default Subscription;
