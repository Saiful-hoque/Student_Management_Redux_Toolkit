#  Student Management Dashboard

A modern **Student Management Dashboard** built with **React**, **Vite**, **Redux Toolkit**, **RTK Query**, and **Tailwind CSS** to manage student records globally without prop drilling.

---

##  Features

- **Global Redux Store:** Configured with `configureStore()` and connected via `<Provider>` (`src/app/store.js`).
- **Complete Student CRUD (`studentSlice.js`):**
  - Add new students (`Student ID`, `Name`, `Email`, `Department`, `Semester`) with duplicate ID validation.
  - Display all students dynamically using `useSelector()`.
  - Edit and update existing student records seamlessly.
  - Delete students with a confirmation dialog modal.
- **Real-Time Search & Filtering (`StudentSearch.jsx`):**
  - Instant search by student name.
  - Filter students by department (`CSE`, `EEE`, `BBA`, `English`, `Pharmacy`).
- **API Integration (RTK Query + `createAsyncThunk`):**
  - Fetches initial student data from JSONPlaceholder API using **RTK Query** (`useGetStudentsQuery`) and supports manual refetching via `createAsyncThunk` (`fetchStudents`) with `pending`, `fulfilled`, and `rejected` states.
- **Pagination:** Clean paginated student table (`StudentList.jsx`).
- **Redux DevTools Enabled:** Inspect every dispatched action and state transition in real time.

---

##  Technologies Used

- **React 18** + **Vite**
- **Redux Toolkit (`@reduxjs/toolkit`)** & **React-Redux (`react-redux`)**
- **RTK Query** & **`createAsyncThunk`**
- **Tailwind CSS** & **Lucide React Icons**

---

##  Project Structure

```text
src/
├── app/
│   └── store.js
├── features/
│   └── students/
│       ├── studentSlice.js
│       └── studentAPI.js
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx
│   └── StudentSearch.jsx
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup Instructions

1. **Clone or extract the repository** and navigate into the project directory:
   ```bash
   cd student_management_redux
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the local development server:**
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (e.g., `http://localhost:5173`) in your browser.

---

##  Screenshots

<img width="1882" height="861" alt="Screenshot 2026-12-05 194653" src="https://github.com/user-attachments/assets/120077bd-8345-478a-81d5-48609a3a3c25" />
<img width="1906" height="976" alt="Screenshot 2026-12-05 194717" src="https://github.com/user-attachments/assets/486d201a-cbdc-4a1c-98e3-43521f36c85f" />
