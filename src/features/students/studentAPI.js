import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const DEPARTMENTS = ['CSE', 'EEE', 'BBA', 'English', 'Pharmacy'];
const SEMESTERS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];

// Standalone async helper used by createAsyncThunk
export const fetchStudentsApiCall = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error(`Failed to fetch students (HTTP ${response.status})`);
  }
  const data = await response.json();
  return data.map((user, index) => ({
    studentId: `STU-${1000 + user.id}`,
    name: user.name,
    email: user.email,
    department: DEPARTMENTS[index % DEPARTMENTS.length],
    semester: SEMESTERS[index % SEMESTERS.length],
  }));
};

// Bonus Task 3: RTK Query API Slice
export const studentApi = createApi({
  reducerPath: 'studentApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
  tagTypes: ['Students'],
  endpoints: (builder) => ({
    getStudents: builder.query({
      query: () => 'users',
      transformResponse: (response) =>
        response.map((user, index) => ({
          studentId: `STU-${1000 + user.id}`,
          name: user.name,
          email: user.email,
          department: DEPARTMENTS[index % DEPARTMENTS.length],
          semester: SEMESTERS[index % SEMESTERS.length],
        })),
      providesTags: ['Students'],
    }),
  }),
});

export const { useGetStudentsQuery } = studentApi;
