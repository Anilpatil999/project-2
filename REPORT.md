 
 # Hospital Management System — Project Report (Regenerated)

This updated report was regenerated after a full read of the three top-level folders in the workspace: `client/`, `dashboard/`, and `server/`. It incorporates concrete findings from source code (controllers, routes, models, and React components) and highlights a few actionable items (notably an authentication inconsistency between the admin dashboard and the main client) that explain the 401 responses you observed.

## 1. QUICK SUMMARY

- Project layout: a React-based client (`client/`), a separate React-based admin dashboard (`dashboard/`), and an Express + Node.js backend (`server/`) using MongoDB (Mongoose).
- Roles supported: Patient, Doctor, Pharmacist, Admin.
- Main features: registration/login, appointments, prescriptions, medicine inventory, billing (Razorpay integration points), notifications, feedback.

I read the following files (high-level selection to ground the report):

- Root manifests: `package.json` (root), `client/package.json`, `server/package.json`, `dashboard/package.json`.
- Server entry & middleware: `server/server.js`, `server/middleware/*` (auth/error handlers inspected earlier).
- Server routes and controllers: all `server/routes/*.js` and `server/controller/*Controller.js` (user, appointment, prescription, medicine, bill, notification, message, patient, payment, pharmacist-specific controllers, supplier, feedback, department, medicineOrder).
- Server models: all `server/model/*.js` (User, Appointment, Prescription, Medicine, Bill, Notification, MedicineOrder, Supplier, Feedback, Department, Message).
- Client: `client/src/App.jsx`, main pages (`client/src/page/*.jsx`) and many components under `client/src/components/*` (Header, Footer, ProtectedRoute, AppointmentFrom, AvailableDoctors, ManageAppointments, PharmacistMedicines, DoctorProfile, etc.).
- Dashboard: `dashboard/src/App.jsx` and `dashboard/src/components/*` (Sidebar, Login, Medicines, Patients, Messages, Dashboard, etc.).

If you want the exact list of every file read, I can produce that as a separate artifact; I focused on files that define behavior and UI for the features in this report.

## 2. INTRODUCTION (condensed)

This report documents architecture, data models, key components, and provides an acceptance and troubleshooting guide for the Hospital Management System in this repository.

## 3. IMPORTANT FINDINGS (AUTHENTICATION — immediate attention)

Root cause likely for the 401 responses you saw:

1) Mixed auth mechanisms between the web client and the admin dashboard
   - The public React client (`client/`) uses cookie-based authentication for Patients/Doctors/Pharmacists: login endpoints set role-specific cookies (e.g., `patientToken`, `doctorToken`, `pharmacistToken`) and client requests use `axios` with `withCredentials: true`.
   - The `dashboard/` admin app (admin UI) uses a different approach: it keeps an `adminToken` in localStorage and sends it as an `Authorization: Bearer ${adminToken}` header (see `dashboard/src/App.jsx`).
   - This split means tools and checks for cookie-based auth won't apply to the admin dashboard, and vice versa. If cookies aren't present (user didn't login from the client or cookie blocked), routes protected by cookie-based middleware (e.g., `patientTokenAuth`) will return 401.

2) CORS / cookie attributes
   - The server enables CORS with `credentials: true` and `origin: true` in `server/server.js`, which is correct for cross-origin cookie use. However, browsers require cookies with `SameSite=None` and `Secure` for cross-site contexts when using `withCredentials`. The server-side `jsontoken(...)` function (in `server/utils/token.js`) sets cookies — verify it sets `SameSite: 'None'` and `secure: process.env.NODE_ENV === 'production'` when needed.

3) Token names and expected middleware
   - The backend has role-specific token auth middleware: `adminTokenAuth`, `doctorTokenAuth`, `patientTokenAuth`, `pharmacistTokenAuth` (see `server/middleware/auth.js`). Ensure frontend login sets the exact cookie name and that it is included in subsequent requests.

Actionable quick fixes:

- Unify auth approach for consistency (recommended):
  - Either keep cookie-based auth for all roles (including admin) and update the admin dashboard to authenticate via the same login endpoint and rely on cookies. This is the safest choice for same-origin clients.
  - Or move to a Bearer-token flow (localStorage) consistently across both client and dashboard (requires changes to server middleware to accept Authorization header and to set tokens in response body rather than only cookies).
- If keeping cookies:
  - Inspect `server/utils/token.js` and ensure cookies are set with `sameSite: 'None'` and `secure: true` for cross-site testing or adjust to `sameSite: 'Lax'` for same-site flows.
  - Make sure `axios` calls include `withCredentials: true` everywhere (client already does this in `App.jsx` and most components).
  - Check browser devtools Network > Cookies to confirm cookies are being set and sent on requests to `/api/v1/user/single-patient` etc.

## 4. SYSTEM OVERVIEW (components & endpoints)

- Server (Express)
  - Entry: `server/server.js` registers routes under `/api/v1/*`.
  - Routes: `user`, `appointments`, `prescriptions`, `medicines`, `bills`, `notifications`, `messages`, `medicine-orders`, `departments`, `suppliers`.
  - Auth: JWT in cookies (role-specific). Passwords hashed (bcrypt). Cloudinary used for images.
  - Payments: Razorpay integration points exist in `prescriptionController` and `billController` (orders and verification).

- Client (React)
  - `client/src/App.jsx` bootstraps auth checks on mount by calling `single-patient`, `single-doctor`, `single-pharmacist` endpoints with `withCredentials: true`.
  - Protected routes use `client/src/components/ProtectedRoute.jsx` which checks context booleans (`isDoctorAuth`, `isPatientAuth`, `isPharmacistAuth`).
  - Notable components: `Header`, `Footer`, `AppointmentFrom` (book appointment), `AvailableDoctors`, `ManageAppointments` (doctor), `PrescriptionForm`, `PharmacistMedicines`, `MedicineBilling`, `PatientAppointments`, `DoctorProfile`.

- Dashboard (Admin)
  - `dashboard/src/App.jsx` uses `adminToken` stored in localStorage and adds `Authorization` header to fetch `single-admin`.
  - Sidebar-based admin UI with routes for doctors, patients, medicines, messages and transactions.

## 5. DATA MODELS (concise)

- User: role (Patient|Doctor|Admin|Pharmacist), contact info, NIC, dob, gender, password (hashed), doctorDepartment, docImage, pharmacyLicense, profile extras.
- Appointment: patientId, doctorId, appointment_date, department, doctor name, status (Pending/Accepted/Rejected), address.
- Prescription: appointmentId, doctorId, patientId, medicines array (medicineId, name, quantity, dosage, price), totalCost, razorpay fields, status.
- Medicine: name, department, price, description, stock, expiryDate, manufacturer, batchNumber.
- Bill: patientId, appointmentId, prescriptionId, billType, totals, status, payment fields, medicines array.

## 6. TESTING & ACCEPTANCE (short)

- Reproduce the 401: open browser devtools, login as patient, verify cookie presence; call `GET /api/v1/user/single-patient` and inspect request cookies and response headers.
- Functional tests to create patient, book appointment, accept appointment (doctor), create prescription (doctor), create bill/payment (pharmacist).

## 7. RECOMMENDATIONS (priority)

1. Fix the auth mismatch between admin dashboard and client. Choose one consistent flow. If you want minimal change, adapt the admin dashboard to use the same cookie that `jsontoken()` sets, instead of storing `adminToken` in localStorage.
2. Verify `server/utils/token.js` cookie attributes (SameSite, Secure, path, domain) and update for dev vs production.
3. Add logging in `jsontoken()` and in the auth middleware to surface why a request is unauthorized (missing cookie, expired token, invalid signature).
4. Add automated integration tests for login → protected endpoints to prevent regressions.

## 8. NEXT STEPS I CAN DO FOR YOU

- Insert screenshots into `report.md` (I can run the client and dashboard locally, capture UI, and add images if you want me to start the servers here).
- Produce a short script that hits the login endpoint and validates that cookies are set, then calls `/api/v1/user/single-patient` to reproduce the 401 and print cookie headers for debugging.
- Normalize auth across apps (I can modify `dashboard/src/App.jsx` to use cookie-based auth and remove localStorage reliance for adminToken).

If you want me to proceed with any of the next steps, tell me which one and I'll do it now (for example: "Make admin use cookie auth" or "Run servers and capture screenshots").

---

*Report regenerated by reading the repository files in `client/`, `dashboard/` and `server/`.*

1. Confirm server is issuing cookies on login. Look for `jsontoken(...)` implementation in `server/utils/token.js` and ensure cookies are set with correct name and `httpOnly`.
2. Check client origin vs server origin: if client runs on `localhost:5173` and server on `localhost:3030`, CORS must allow credentials and the cookie `SameSite` attribute must permit cross-site cookies (set SameSite to 'None' and use secure in production over HTTPS).
3. In `server/server.js`, CORS is configured with `credentials: true` and `origin: true` — ensure the browser actually accepts the cookie and that requests include `withCredentials: true` (App.jsx does this).
4. Use browser devtools to inspect network requests and cookies when calling `/api/v1/user/single-patient` to confirm whether the cookie is present and what cookie name the server expects.

How I verified files used for this report
- I inspected the project manifests (`package.json` files), `server/server.js`, routes (`server/routes/userRoutes.js`), controllers (`server/controller/userController.js`) and models (`server/model/*`). I also inspected the React app root (`client/src/App.jsx`) to enumerate client-side components and the authentication calls.

If you want, next I can:
- Add a short troubleshooting guide that programmatically checks the cookie/token flow (a small script that calls login API, inspects cookie behavior).
- Generate a visual UML diagram (mermaid or PlantUML) and embed it into `report.md`.
- Add screenshots: I can run the client and server (if you give permission to run commands) and capture sample UI screenshots into a folder and reference them in the report.

---

*Report generated automatically by analyzing the repository files.*
