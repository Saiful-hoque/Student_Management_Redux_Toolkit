import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Filter, RefreshCw } from 'lucide-react';
import {
  setSearchQuery,
  setDepartmentFilter,
  fetchStudents,
} from '../features/students/studentSlice';

const DEPARTMENTS = ['All', 'CSE', 'EEE', 'BBA', 'English', 'Pharmacy'];

const StudentSearch = () => {
  const dispatch = useDispatch();
  const { searchQuery, departmentFilter, status } = useSelector(
    (state) => state.students
  );

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Search by Name */}
      <div className="relative w-full md:flex-1">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search students by name..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Bonus Task 2: Department Filter */}
      <div className="relative w-full md:w-56">
        <Filter className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <select
          value={departmentFilter}
          onChange={(e) => dispatch(setDepartmentFilter(e.target.value))}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept === 'All' ? 'All Departments' : `${dept} Department`}
            </option>
          ))}
        </select>
      </div>

      {/* Reload via createAsyncThunk */}
      <button
        type="button"
        onClick={() => dispatch(fetchStudents())}
        disabled={status === 'loading'}
        className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors disabled:opacity-50"
        title="Refetch using createAsyncThunk"
      >
        <RefreshCw className={`w-4 h-4 ${status === 'loading' ? 'animate-spin' : ''}`} />
        <span>Sync API</span>
      </button>
    </div>
  );
};

export default StudentSearch;
