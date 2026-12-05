import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GraduationCap, Users, Layers } from 'lucide-react';
import { useGetStudentsQuery } from './features/students/studentAPI';
import { setInitialStudents } from './features/students/studentSlice';
import StudentForm from './components/StudentForm';
import StudentSearch from './components/StudentSearch';
import StudentList from './components/StudentList';

function App() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.students);

  // Bonus Task 3: Fetch initial students using RTK Query
  const { data: rtkStudents, isLoading, isError, error } = useGetStudentsQuery();

  useEffect(() => {
    if (rtkStudents) {
      dispatch(setInitialStudents(rtkStudents));
    }
  }, [rtkStudents, dispatch]);

  const totalDepartments = new Set(items.map((s) => s.department)).size;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-indigo-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/15 rounded-xl">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                Student Management Dashboard
              </h1>
              <p className="text-xs text-indigo-200">
                Global State Management with React & Redux Toolkit
              </p>
            </div>
          </div>

          {/* Quick Stats Badges */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-indigo-800/70 px-3.5 py-2 rounded-xl text-xs font-semibold">
              <Users className="w-4 h-4 text-indigo-300" />
              <span>Total Students: {items.length}</span>
            </div>
            <div className="flex items-center gap-2 bg-indigo-800/70 px-3.5 py-2 rounded-xl text-xs font-semibold">
              <Layers className="w-4 h-4 text-emerald-300" />
              <span>Departments: {totalDepartments}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Add / Update Student Form */}
          <div className="lg:col-span-4">
            <StudentForm />
          </div>

          {/* Right Column: Search, Department Filter, Paginated Student List */}
          <div className="lg:col-span-8 space-y-6">
            <StudentSearch />
            <StudentList
              isRtkLoading={isLoading}
              isRtkError={isError}
              rtkError={error}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Student Management Dashboard. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
