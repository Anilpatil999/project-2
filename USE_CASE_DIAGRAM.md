# Use Case Diagram for Hospital Management System

```mermaid
graph TD
    subgraph Actors
        Patient[Patient]
        Doctor[Doctor]
        Pharmacist[Pharmacist]
        Admin[Admin]
    end

    subgraph Use Cases
        Register[Register]
        Login[Login]
        ViewAvailableDoctors[View Available Doctors]
        BookAppointment[Book Appointment]
        ViewAppointments[View Appointments]
        ViewProfile[View Profile]
        GiveFeedback[Give Feedback]
        ViewPrescriptions[View Prescriptions]
        PayBills[Pay Bills]
        AcceptRejectAppointments[Accept/Reject Appointments]
        CreatePrescriptions[Create Prescriptions]
        ViewPatientHistory[View Patient History]
        ViewFeedback[View Feedback]
        ManageMedicines[Manage Medicines]
        CreateBills[Create Bills]
        ProcessPayments[Process Payments]
        ManageDoctors[Manage Doctors]
        ManagePatients[Manage Patients]
        ViewMessages[View Messages]
        ViewTransactions[View Transactions]
    end

    Patient --> Register
    Patient --> Login
    Patient --> ViewAvailableDoctors
    Patient --> BookAppointment
    Patient --> ViewAppointments
    Patient --> ViewProfile
    Patient --> GiveFeedback
    Patient --> ViewPrescriptions
    Patient --> PayBills

    Doctor --> Login
    Doctor --> ViewAppointments
    Doctor --> AcceptRejectAppointments
    Doctor --> CreatePrescriptions
    Doctor --> ViewPatientHistory
    Doctor --> ViewFeedback

    Pharmacist --> Login
    Pharmacist --> ManageMedicines
    Pharmacist --> ViewPrescriptions
    Pharmacist --> CreateBills
    Pharmacist --> ProcessPayments

    Admin --> Login
    Admin --> ManageDoctors
    Admin --> ManagePatients
    Admin --> ManageMedicines
    Admin --> ViewMessages
    Admin --> ViewTransactions
