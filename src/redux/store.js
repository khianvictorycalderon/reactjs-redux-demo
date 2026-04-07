import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../feature/counter-slice';

export const store = configureStore({
    reducer: {
        counter: counterReducer
    }
});