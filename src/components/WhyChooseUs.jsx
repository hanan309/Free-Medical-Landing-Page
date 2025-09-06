import whyus from '../assets/whyus.png';

const WhyChooseUs = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-10 p-6">
      {/* Left: Image */}
      <div className="w-full md:w-1/2">
        <img
          src={whyus}
          alt="Surgical procedure"
          className="w-3/4 h-auto rounded-lg shadow-lg object-cover "
        />
      </div>

      {/* Right: Text Content */}
      <div className="w-full md:w-1/2">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-blue-700">
          Why You Choose Us?
        </h2>
        <ol className="list-decimal list-inside space-y-3 text-base sm:text-lg lg:text-xl text-gray-700">
          <li>Lorem ipsum dolor sit amet.</li>
          <li>Lorem ipsum dolor sit amet consectetur.</li>
          <li>Lorem ipsum dolor sit amet.</li>
          <li>Lorem ipsum dolor sit amet consectetur.</li>
        </ol>
        <a
          href="#"
          className="inline-block mt-6 text-blue-600 hover:text-blue-800 font-semibold transition duration-200"
        >
          Learn More →
        </a>
      </div>
    </div>
  );
};

export default WhyChooseUs;
