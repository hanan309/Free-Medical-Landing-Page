import future from '../assets/future.png';

const Future = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-10 p-6">

        {/* Right: Text Content */}
      <div className="w-full md:w-1/2 pl-5">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 ">
          The Future of <span className='text-blue-500'>Quality Health</span>
        </h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Culpa, voluptate placeat sapiente soluta sint facere!</p>
        <br />
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Culpa, voluptate placeat sapiente soluta sint facere!</p>
        <br />
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Culpa, voluptate placeat sapiente soluta sint facere!</p>
        <a
          href="#"
          className="inline-block mt-6 text-blue-600 hover:text-blue-800 font-semibold transition duration-200"
        >
          Learn More →
        </a>
      </div>

      {/* Left: Image */}
      <div className="w-full md:w-1/2">
        <img
          src={future}
          alt="Not Found"
          className="w-3/4 h-auto rounded-lg shadow-lg object-cover"
        />
      </div>

      
    </div>
  );
};

export default Future;
