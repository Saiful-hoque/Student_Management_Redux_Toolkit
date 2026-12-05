import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UserPlus, Save, X } from 'lucide-react';
import {
  addStudent,
  updateStudent,
  clearEditingStudent,
} from '../features/students/studentSlice';

const DEPARTMENTS = ['CSE', 'EEE', 'BBA', 'English', 'Pharmacy'];
const SEMESTERS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

const StudentForm = () => {
  const dispatch = useDispatch();
  const { editingStudent, items } = useSelector((state) => state.students);

  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    email: '',
    department: 'CSE',
    semester: '1st',
  });

  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
      setErrorMsg('');
    } else {
      setFormData({
        studentId: '',
        name: '',
        email: '',
        department: 'CSE',
        semester: '1st',
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedId = formData.studentId.trim();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedId || !trimmedName || !trimmedEmail) {
      setErrorMsg('Student ID, Name, and Email are required.');
      return;
    }

    if (!editingStudent) {
      const exists = items.some(
        (s) => s.studentId.toLowerCase() === trimmedId.toLowerCase()
      );
      if (exists) {
        setErrorMsg(`Student ID "${trimmedId}" already exists.`);
        return;
      }
      dispatch(
        addStudent({
          studentId: trimmedId,
          name: trimmedName,
          email: trimmedEmail,
          department: formData.department,
          semester: formData.semester,
        })
      );
    } else {
      dispatch(
        updateStudent({
          studentId: editingStudent.studentId,
          name: trimmedName,
          email: trimmedEmail,
          department: formData.department,
          semester: formData.semester,
        })
      );
    }

    setFormData({
      studentId: '',
      name: '',
      email: '',
      department: 'CSE',
      semester: '1st',
    });
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {editingStudent ? 'Update Student' : 'Add New Student'}
            </h2>
            <p className="text-xs text-slate-500">
              {editingStudent
                ? `Editing record ${editingStudent.studentId}`
                : 'Fill in student details below'}
            </p>
          </div>
        </div>

        {editingStudent && (
          <button
            type="button"
            onClick={() => dispatch(clearEditingStudent())}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            title="Cancel Edit"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
            Student ID *
          </label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            disabled={Boolean(editingStudent)}
            placeholder="e.g. STU-1011"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Saiful Hoque"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@university.edu"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Department
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
              Semester
            </label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {SEMESTERS.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm shadow-md transition-all ${
            editingStudent
              ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20'
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20'
          }`}
        >
          {editingStudent ? (
            <>
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </>
          ) : (
            <>
              <UserPlus className="w-4 h-4" />
              <span>Add Student</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
