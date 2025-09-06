import { FaVirus, FaCapsules, FaBrain } from "react-icons/fa";
import { BsLungs } from "react-icons/bs";
import { RiMentalHealthLine } from "react-icons/ri";

const ConsultingSpecialists = () => {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Our Consulting Specialists
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="group rounded-lg p-6 text-center shadow-sm hover:scale-105 hover:bg-blue-600 transition transform duration-300 ease-in-out cursor-pointer">
            <FaVirus className="text-blue-600 text-4xl mx-auto mb-4 group-hover:text-white transition duration-300" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-white transition duration-300">
              Covid-19 Test
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white transition duration-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit
              viverra amet faucibus.
            </p>
          </div>

          <div className="group rounded-lg p-6 text-center shadow-sm hover:scale-105 hover:bg-blue-600 transition transform duration-300 ease-in-out cursor-pointer">
            <BsLungs className="text-blue-600 text-4xl mx-auto mb-4 group-hover:text-white transition duration-300" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-white transition duration-300">
              Heart Lungs
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white transition duration-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit
              viverra amet faucibus.
            </p>
          </div>

          <div className="group rounded-lg p-6 text-center shadow-sm hover:scale-105 hover:bg-blue-600 transition transform duration-300 ease-in-out cursor-pointer">
            <FaCapsules className="text-blue-600 text-4xl mx-auto mb-4 group-hover:text-white transition duration-300" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-white transition duration-300">
              Suppliment
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white transition duration-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit
              viverra amet faucibus.
            </p>
          </div>

          <div className="group rounded-lg p-6 text-center shadow-sm hover:scale-105 hover:bg-blue-600 transition transform duration-300 ease-in-out cursor-pointer">
            <RiMentalHealthLine className="text-blue-600 text-4xl mx-auto mb-4 group-hover:text-white transition duration-300" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-white transition duration-300">
              Mental Health
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white transition duration-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit
              viverra amet faucibus.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultingSpecialists;
