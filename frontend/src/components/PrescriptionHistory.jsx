import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const PrescriptionHistory = ({ handleOrderMedicines }) => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptionHistory();
  }, []);

  const fetchPrescriptionHistory = async () => {
    try {
      const { data } = await axios.get("http://localhost:3030/api/v1/prescriptions/history/patient", {
        withCredentials: true,
      });
      setPrescriptions(data.prescriptions);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch prescription history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center">Loading prescription history...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">Prescription History</h2>

      {prescriptions.length === 0 ? (
        <p className="text-center text-gray-500">No prescriptions found</p>
      ) : (
        <div className="space-y-4">
          {prescriptions.map((prescription) => (
            <div key={prescription._id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">
                    Dr. {prescription.doctorId.firstName} {prescription.doctorId.lastName}
                  </h3>
                  <p className="text-gray-600">{prescription.doctorId.doctorDepartment}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(prescription.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total: ₹{prescription.totalCost}</p>
                  <span className={`px-2 py-1 rounded text-sm ${
                    prescription.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {prescription.status}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-medium mb-2">Medicines:</h4>
                <div className="space-y-2">
                  {prescription.medicines.map((medicine, index) => (
                    <div key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                      <div>
                        <span className="font-medium">{medicine.name}</span>
                        <span className="text-gray-600 ml-2">
                          - {medicine.quantity} units @ ₹{medicine.price} each
                        </span>
                        {medicine.dosage && (
                          <span className="text-blue-600 ml-2">({medicine.dosage})</span>
                        )}
                      </div>
                      <span className="font-medium">₹{medicine.price * medicine.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {prescription.appointmentId && (
                <div className="text-sm text-gray-600">
                  <p>Appointment Date: {new Date(prescription.appointmentId.appointment_date).toLocaleDateString()}</p>
                  <p>Department: {prescription.appointmentId.department}</p>
                  {prescription.status !== 'Paid' && handleOrderMedicines && (
                    <button
                      onClick={() => handleOrderMedicines(prescription.appointmentId._id)}
                      className="mt-2 bg-green-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-600"
                    >
                      Order Medicines
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PrescriptionHistory;
