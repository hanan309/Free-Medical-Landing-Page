import { HiOutlineSearch, HiOutlineUser, HiOutlineLocationMarker } from "react-icons/hi";
import doctor from "../assets/doctor.jpg"; 

const Banner = () => {
  return (
    <div>
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 py-16 bg-blue-50">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
            Find & Search Your <br />
            <span className="text-blue-600">Favourite</span> Doctor
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sem velit viverra amet faucibus.
          </p>

          <div className="flex items-center bg-white rounded-full shadow-lg p-2 max-w-2xl mx-auto md:mx-0">
            <div className="flex items-center flex-1 border-r border-gray-200 px-3">
              <HiOutlineUser className="text-gray-500 text-lg mr-2" />
              <select className="w-full bg-transparent focus:outline-none text-gray-600 cursor-pointer">
                <option>Doctor’s Name</option>
              </select>
            </div>

            <div className="flex items-center flex-1 px-3">
              <HiOutlineLocationMarker className="text-gray-500 text-lg mr-2" />
              <select className="w-full bg-transparent focus:outline-none text-gray-600 cursor-pointer">
                <option>Location</option>
              </select>
            </div>

            <button className="bg-blue-600 p-3 rounded-full text-white hover:bg-blue-700 ml-3 cursor-pointer">
              <HiOutlineSearch className="text-lg" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 w-full rounded-4xl bg-blue-600 px-6 py-8"
>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-white text-sm">Online Support</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">100+</p>
              <p className="text-white text-sm">Doctors</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">1M+</p>
              <p className="text-white text-sm">Active Patients</p>
            </div>
          </div>
        </div>

        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src={doctor}
            alt="Doctor"
            className="max-h-[450px] object-contain drop-shadow-lg rounded-2xl"
          />
        </div>
      </section>
    </div>
  );
};

export default Banner;
