import { configureStore } from "@reduxjs/toolkit";
import studentSlice from "../slices/studentSlice";
export const store = configureStore({
    reducer:{
        students: studentSlice
    },
    devTools: true
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch