import { configureStore } from "@reduxjs/toolkit";
import { counterReducer, userReducer } from '../feature/counter-slice';

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        user: userReducer
    }
});