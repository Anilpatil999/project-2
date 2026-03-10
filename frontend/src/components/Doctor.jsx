import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import { toast } from "react-toastify";
import { X } from "lucide-react";

const Doctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3030/api/v1/user/doctors/available"
        );
        setDoctors(data.doctors || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch doctors.");
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024, // tablets
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768, // mobiles
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="max-w-[1500px] mx-auto py-12 px-4">
      <h1 className="text-center py-2 text-4xl font-bold text-blue-600">
        Our Team Experts
      </h1>

      {loading ? (
        // Loading skeletons
        <div className="flex flex-wrap justify-center gap-6 mt-10">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white shadow-lg w-[320px] h-[450px] rounded-xl animate-pulse"
            >
              <div className="bg-gray-300 h-1/2 rounded-t-xl"></div>
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Slider
          {...settings}
          className="w-full bg-gradient-to-r from-blue-50 to-green-50 h-[600px] mt-10"
        >
          {doctors.map((item) => (
           <div
            key={item._id}
            onClick={() => setSelectedDoctor(item)}
            className="flex justify-center items-center p-4"
          >
            <div className="bg-white shadow-lg rounded-xl overflow-hidden w-[400px] h-[520px] flex flex-col transition-transform duration-300 hover:scale-105 cursor-pointer">
              <img
                src={item.docImage?.url || "/default-doctor.png"}
                alt={`${item.firstName} ${item.lastName}`}
                className="object-cover w-full h-1/2 rounded-t-xl"
              />
              <div className="p-4 bg-gradient-to-b from-white to-gray-50 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {item.firstName} {item.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Specialty: {item.doctorDepartment || "General Medicine"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Experience: {item.experience || "5+ years"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Available: {item.availableDays || "Mon - Fri"}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDoctor(item);
                  }}
                  className="mt-3 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg shadow-md transition"
                >
                  View Profile
                </button>
              </div>
            </div>
          </div>

          ))}
        </Slider>
      )}

      {/* Doctor Details Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[90%] sm:w-[500px] p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
              onClick={() => setSelectedDoctor(null)}
            >
              <X size={24} />
            </button>
            <div className="flex flex-col items-center text-center">
              <img
                src={selectedDoctor.docImage?.url || "/default-doctor.png"}
                alt={selectedDoctor.firstName}
                className="w-40 h-40 object-cover rounded-full shadow-md mb-4"
              />
              <h2 className="text-2xl font-bold text-blue-700 mb-2">
                Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}
              </h2>
              <p className="text-gray-600 mb-1">
                Department: {selectedDoctor.doctorDepartment}
              </p>
              <p className="text-gray-600 mb-1">
                Experience: {selectedDoctor.experience || "5+ years"}
              </p>
              <p className="text-gray-600 mb-1">
                Qualification: {selectedDoctor.qualification || "MBBS, MD"}
              </p>
              <p className="text-gray-600 mb-3">
                Languages: {selectedDoctor.languages || "English, Hindi"}
              </p>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full shadow transition"
                onClick={() => toast.info("Appointment booking coming soon!")}
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctor;
