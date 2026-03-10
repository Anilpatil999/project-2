import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaPen } from "react-icons/fa";

const AppointmentForm = ({ patient }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [department, setDepartment] = useState("Pediatrics");
  const [doctorId, setDoctorId] = useState("");
  const [address, setAddress] = useState("");
  const [hasVisited, setHasVisited] = useState(false);

  // Edit states for the specified fields
  const [isFirstNameEditable, setIsFirstNameEditable] = useState(false);
  const [isLastNameEditable, setIsLastNameEditable] = useState(false);
  const [isEmailEditable, setIsEmailEditable] = useState(false);
  const [isPhoneEditable, setIsPhoneEditable] = useState(false);
  const [isNicEditable, setIsNicEditable] = useState(false);
  const [isDobEditable, setIsDobEditable] = useState(false);
  const [isGenderEditable, setIsGenderEditable] = useState(false);
  const [isAddressEditable, setIsAddressEditable] = useState(false);

  const departmentsArray = [
    "Pediatrics",
    "Orthopedics",
    "Cardiology",
    "Neurology",
    "Oncology",
    "Radiology",
    "Physical Therapy",
    "Dermatology",
    "ENT",
  ];

  const [doctors, setDoctors] = useState([]);
  useEffect(() => {
    const fetchDoctor = async () => {
      const { data } = await axios.get(
        "http://localhost:3030/api/v1/user/get-all-doctor",
        { withCredentials: true }
      );
      setDoctors(data?.doctor);
    };
    fetchDoctor();
  }, []);

  // Auto-fill patient details
  useEffect(() => {
    if (patient) {
      setFirstName(patient.firstName || "");
      setLastName(patient.lastName || "");
      setEmail(patient.email || "");
      setPhone(patient.phone || "");
      setNic(patient.nic || "");
      setDob(patient.dob ? new Date(patient.dob).toISOString().split('T')[0] : "");
      setGender(patient.gender || "");
      setAddress(patient.address || "");
    }
  }, [patient]);

  // Enable editing for new users
  useEffect(() => {
    if (!patient) {
      setIsFirstNameEditable(true);
      setIsLastNameEditable(true);
      setIsEmailEditable(true);
      setIsPhoneEditable(true);
      setIsNicEditable(true);
      setIsDobEditable(true);
      setIsGenderEditable(true);
      setIsAddressEditable(true);
    }
  }, [patient]);

  const handleAppointment = async (e) => {
    e.preventDefault();
    try {
      const hasVisitedBool = Boolean(hasVisited);
      const { data } = await axios.post(
        "http://localhost:3030/api/v1/appointments/create-appointment",
        {
          firstName,
          lastName,
          email,
          phone,
          nic,
          dob,
          gender,
          appointment_date: appointmentDate,
          department,
          doctorId,
          hasVisited: hasVisitedBool,
          address,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      toast.success(data.message);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setNic("");
      setDob("");
      setGender("");
      setAppointmentDate("");
      setDepartment("");
      setDoctorFirstName("");
      setDoctorLastName("");
      setHasVisited(false);
      setAddress("");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Book New Appointment</h2>
      <form className="space-y-6" onSubmit={handleAppointment}>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              disabled={!isFirstNameEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isFirstNameEditable ? 'bg-gray-100' : ''}`}
            />
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsFirstNameEditable(!isFirstNameEditable)}
            />
          </div>
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              disabled={!isLastNameEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isLastNameEditable ? 'bg-gray-100' : ''}`}
            />
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsLastNameEditable(!isLastNameEditable)}
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!isEmailEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isEmailEditable ? 'bg-gray-100' : ''}`}
            />
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsEmailEditable(!isEmailEditable)}
            />
          </div>
          <div className="relative w-full md:w-1/2">
            <input
              type="number"
              placeholder="Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={!isPhoneEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isPhoneEditable ? 'bg-gray-100' : ''}`}
            />
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsPhoneEditable(!isPhoneEditable)}
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative w-full md:w-1/2">
            <input
              type="number"
              placeholder="NIC"
              value={nic}
              onChange={(e) => setNic(e.target.value)}
              disabled={!isNicEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isNicEditable ? 'bg-gray-100' : ''}`}
            />
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsNicEditable(!isNicEditable)}
            />
          </div>
          <div className="relative w-full md:w-1/2">
            <input
              type="date"
              placeholder="Date of Birth"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              disabled={!isDobEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isDobEditable ? 'bg-gray-100' : ''}`}
            />
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsDobEditable(!isDobEditable)}
            />
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative w-full md:w-1/2">
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              disabled={!isGenderEditable}
              className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isGenderEditable ? 'bg-gray-100' : ''}`}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <FaPen
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-blue-500"
              onClick={() => setIsGenderEditable(!isGenderEditable)}
            />
          </div>
          <input
            type="date"
            
            value={appointmentDate}
            placeholder="Appointment Date"
            onChange={(e) => setAppointmentDate(e.target.value)}
            className="w-full md:w-1/2 p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <select
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setDoctorId("");
            }}
            className="w-full md:w-1/2 p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500"
          >
            {departmentsArray.map((depart, index) => (
              <option value={depart} key={index}>
                {depart}
              </option>
            ))}
          </select>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            disabled={!department}
            className="w-full md:w-1/2 p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Doctor</option>
            {doctors
              .filter((doctor) => doctor.doctorDepartment === department)
              .map((doctor, index) => (
                <option
                  value={doctor._id}
                  key={index}
                >
                  {doctor.firstName} {doctor.lastName}
                </option>
              ))}
          </select>
        </div>
        <div className="relative">
          <textarea
            rows="4"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address"
            disabled={!isAddressEditable}
            className={`w-full p-3 border border-gray-300 bg-white rounded-md outline-none shadow-md focus:ring-2 focus:ring-blue-500 ${!isAddressEditable ? 'bg-gray-100' : ''}`}
          />
          <FaPen
            className="absolute right-3 top-3 text-gray-500 cursor-pointer hover:text-blue-500"
            onClick={() => setIsAddressEditable(!isAddressEditable)}
          />
        </div>
        <div className="flex items-center text-center justify-center gap-4 mb-4">
          <p className="mb-0 text-center cursor-pointer justify-center">
            Have you visited before?
          </p>
          <input
            type="checkbox"
            checked={hasVisited}
            onChange={(e) => setHasVisited(e.target.checked)}
            className="w-6 h-6 rounded-full "
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 hover:scale-105 shadow-md hover:shadow-lg transition-all duration-300"
        >
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
