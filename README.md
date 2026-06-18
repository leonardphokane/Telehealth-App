# 🩺 Telehealth App

A full‑stack MERN telehealth platform that enables patients to book appointments, view prescriptions, and manage profiles, while doctors can issue prescriptions and update appointment statuses in real time.

---

## 🚀 Features
- **Authentication**: Secure JWT‑based login and registration for patients and doctors.
- **Role‑based Dashboards**:
  - Patient Dashboard → book appointments, view prescriptions, manage profile.
  - Doctor Dashboard → issue prescriptions, manage appointments, update statuses.
- **Protected Routes**: Role‑aware routing with React Router + custom `ProtectedRoute`.
- **Notifications**: Toastify alerts for actions (booking, issuing, updating).
- **Backend API**: Express + MongoDB with modular routes for auth, appointments, prescriptions.
- **Frontend**: React with dark‑theme UI and responsive design.

---

## 🛠 Tech Stack
- **Frontend**: React, React Router, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT, bcryptjs
- **Other**: Axios, CORS, dotenv, nodemon

---

## 📸 Screenshots

### Patient Dashboard
- Dark‑theme UI with sidebar navigation (Dashboard, Appointments, Prescriptions, Profile).
- Appointment booking form with doctor name, date, and time selector.
- "My Appointments" list with status badges.

### Doctor Dashboard
- Prescription form with toast notifications on issue.
- Issued prescriptions table with status indicators.
- Appointments table with "Mark Completed" / "Cancel" actions.

---
>    ![Doctor Dashboard](screenshots/login.png)
>    ![Doctor Dashboard](screenshots/profile.png)
>    ![Patient Dashboard](screenshots/patient-dashboard.png)
>    ![Doctor Dashboard](screenshots/doctor-dashboard.png)
     
>    ```

## 📦 Installation

### 1. Clone the repo
```bash
git clone https://github.com/leonardphokane/telehealth-app.git
cd telehealth-app
