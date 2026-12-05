import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchStudentsApiCall } from './studentAPI';

// Task 4 & 5: createAsyncThunk with pending, fulfilled, and rejected states
export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchStudentsApiCall();
    } catch (error) {
      return rejectWithValue(error.message || 'Unable to fetch student data.');
    }
  }
);

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  searchQuery: '',
  departmentFilter: 'All',
  editingStudent: null,
  currentPage: 1,
  itemsPerPage: 5,
};

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    // Sync RTK Query fetched results into global student state if not yet initialized
    setInitialStudents: (state, action) => {
      if (state.items.length === 0) {
        state.items = action.payload;
        state.status = 'succeeded';
      }
    },
    // Force reload from API
    replaceAllStudents: (state, action) => {
      state.items = action.payload;
      state.status = 'succeeded';
      state.error = null;
      state.currentPage = 1;
    },
    // Task 2: Add a new student
    addStudent: (state, action) => {
      state.items.unshift(action.payload);
      state.currentPage = 1;
    },
    // Task 2: Update student information
    updateStudent: (state, action) => {
      const index = state.items.findIndex(
        (s) => s.studentId === action.payload.studentId
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      state.editingStudent = null;
    },
    // Task 2: Delete a student
    deleteStudent: (state, action) => {
      state.items = state.items.filter(
        (student) => student.studentId !== action.payload
      );
      const totalPages = Math.max(
        1,
        Math.ceil(state.items.length / state.itemsPerPage)
      );
      if (state.currentPage > totalPages) {
        state.currentPage = totalPages;
      }
    },
    // Task 2: Search students by name
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    // Bonus Task 2: Department filter
    setDepartmentFilter: (state, action) => {
      state.departmentFilter = action.payload;
      state.currentPage = 1;
    },
    // Set student being edited
    setEditingStudent: (state, action) => {
      state.editingStudent = action.payload;
    },
    clearEditingStudent: (state) => {
      state.editingStudent = null;
    },
    // Bonus Task 1: Pagination
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
  // Task 5: Handle pending, fulfilled, and rejected states from createAsyncThunk
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Something went wrong while fetching students.';
      });
  },
});

export const {
  setInitialStudents,
  replaceAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  setSearchQuery,
  setDepartmentFilter,
  setEditingStudent,
  clearEditingStudent,
  setCurrentPage,
} = studentSlice.actions;

export default studentSlice.reducer;
