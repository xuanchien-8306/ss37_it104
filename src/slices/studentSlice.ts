import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
import axios from "axios"
import type { Student } from "../features/students/types";

// lấy danh sách
export const fetchStudents = createAsyncThunk<Student[], void>("students/fetchAll", async()=>{
    const res = await axios.get<Student[]>("http://localhost:8080/students");
    return res.data
})

// thêm
export const addStudent = createAsyncThunk("students/add", async (student: Omit<Student, "id">) => {
    const res = await axios.post<Student>("http://localhost:8080/students", student);
    return res.data
})

// xoá
export const deleteStudent = createAsyncThunk("student/delete", async (id: number) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    return id
})

// cập nhật
export const updateStudent = createAsyncThunk("student/update", async (student: Student) => {
    const res = await axios.put<Student>(`http://localhost:8080/students/${student.id}`, student);
    return res.data
})

interface StudentState{
    list: Student[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: StudentState = {
    list: [],
    status: "idle",
    error: null
}

const studentSlice = createSlice({
    name: "students",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
        // fetch
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStudents.fulfilled, (state, action: PayloadAction<Student[]>) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Lỗi tải dữ liệu";
      })

      // add
      .addCase(addStudent.fulfilled, (state, action: PayloadAction<Student>) => {
        state.list.push(action.payload);
      })

      // delete
      .addCase(deleteStudent.fulfilled, (state, action: PayloadAction<number>) => {
        state.list = state.list.filter((s) => s.id !== action.payload);
      })

      // update
      .addCase(updateStudent.fulfilled, (state, action: PayloadAction<Student>) => {
        const idx = state.list.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
      });
  },
});

export default studentSlice.reducer;