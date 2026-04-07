import { configureStore } from "@reduxjs/toolkit";
import { counterReducer, userReducer } from '../feature/slices';

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        user: userReducer
    }
});