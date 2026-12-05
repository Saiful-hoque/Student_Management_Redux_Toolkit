import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Edit2,
  Trash2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import {
  deleteStudent,
  setEditingStudent,
  setCurrentPage,
  fetchStudents,
} from '../features/students/studentSlice';

const StudentList = ({ isRtkLoading, isRtkError, rtkError }) => {
  const dispatch = useDispatch();
  const {
    items,
    status,
    error,
    searchQuery,
    departmentFilter,
    currentPage,
    itemsPerPage,
  } = useSelector((state) => state.students);

  // Bonus Task 4: Confirmation dialog state before deleting
  const [confirmDeleteStudent, setConfirmDeleteStudent] = useState(null);

  const isLoading = status === 'loading' || (isRtkLoading && items.length === 0);
  const hasError = status === 'failed' || (isRtkError && items.length === 0);
  const displayError =
    error || rtkError?.error || 'Failed to load student records from API.';

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm font-medium text-slate-600">
          Loading student data...
        </p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="bg-rose-50 rounded-2xl border border-rose-200 p-8 text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-rose-600 mx-auto" />
        <h3 className="text-lg font-bold text-rose-800">Error Fetching Students</h3>
        <p className="text-sm text-rose-600">{displayError}</p>
        <button
          onClick={() => dispatch(fetchStudents())}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl"
        >
          Retry Request
        </button>
      </div>
    );
  }

  // Filter by Name & Department
  const filteredStudents = items.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesDept =
      departmentFilter === 'All' || student.department === departmentFilter;
    return matchesName && matchesDept;
  });

  // Bonus Task 1: Pagination calculation
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / itemsPerPage)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const confirmDeletion = () => {
    if (confirmDeleteStudent) {
      dispatch(deleteStudent(confirmDeleteStudent.studentId));
      setConfirmDeleteStudent(null);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            Enrolled Students ({filteredStudents.length})
          </h3>
          <span className="text-xs text-slate-500">
            Page {safePage} of {totalPages}
          </span>
        </div>

        {paginatedStudents.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-3xl">🎓</p>
            <p className="text-slate-700 font-semibold">No students found</p>
            <p className="text-xs text-slate-400">
              Try clearing your search or department filter, or add a new student.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                  <th className="py-3.5 px-5 font-semibold">Student ID</th>
                  <th className="py-3.5 px-5 font-semibold">Name</th>
                  <th className="py-3.5 px-5 font-semibold">Email</th>
                  <th className="py-3.5 px-5 font-semibold">Department</th>
                  <th className="py-3.5 px-5 font-semibold">Semester</th>
                  <th className="py-3.5 px-5 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.studentId}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-mono font-semibold text-indigo-600 text-xs">
                      {student.studentId}
                    </td>
                    <td className="py-3.5 px-5 font-semibold text-slate-900">
                      {student.name}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600">{student.email}</td>
                    <td className="py-3.5 px-5">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700">
                        {student.department}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 font-medium">
                      {student.semester}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => dispatch(setEditingStudent(student))}
                          className="p-2 rounded-lg text-indigo-600 hover:bg-indigo-50 transition-colors"
                          title="Edit Student"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setConfirmDeleteStudent(student)}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Student"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Bonus Task 1: Pagination Bar */}
        {filteredStudents.length > itemsPerPage && (
          <div className="px-6 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing {startIndex + 1}–
              {Math.min(startIndex + itemsPerPage, filteredStudents.length)} of{' '}
              {filteredStudents.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                disabled={safePage === 1}
                onClick={() => dispatch(setCurrentPage(safePage - 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => dispatch(setCurrentPage(page))}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    safePage === page
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                disabled={safePage === totalPages}
                onClick={() => dispatch(setCurrentPage(safePage + 1))}
                className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bonus Task 4: Delete Confirmation Dialog */}
      {confirmDeleteStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="p-2.5 rounded-xl bg-rose-50">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">Confirm Deletion</h4>
            </div>
            <p className="text-sm text-slate-600">
              Are you sure you want to remove{' '}
              <strong className="text-slate-900">
                {confirmDeleteStudent.name}
              </strong>{' '}
              ({confirmDeleteStudent.studentId})? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setConfirmDeleteStudent(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeletion}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-500/20"
              >
                Delete Student
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentList;
