import { configureStore } from "@reduxjs/toolkit";
import seatReducer from "./seatSlice";
import bookingReducer from "./bookingSlice";
import movieReducer from "./movieSlice";
export const store = configureStore({
	reducer: {
		seat: seatReducer,
		booking: bookingReducer,
		movie: movieReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
