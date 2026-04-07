import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: 0,
    reducers: {
        increment: (state) => state + 1,
        decrement: (state) => state - 1,
        reset: (state) => state = 0
    }
});

const userSlice = createSlice({
    name: "user",
    initialState: "John Doe",
    reducers: {
        update: (state, action) => state = action.payload
    }
})

export const {
    increment,
    decrement,
    reset
} = counterSlice.actions;

export const {
    update
} = userSlice.actions;

export const counterReducer = counterSlice.reducer;
export const userReducer = userSlice.reducer;