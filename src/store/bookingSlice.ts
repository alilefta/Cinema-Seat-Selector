import type { Movie } from "@/types/types";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface BookingState {
	selectedMovie: Movie;
	selectedSeats: string[]; // Array of seat IDs, e.g., ['A1', 'C12']
	discountCode: string | null;
	totalPrice: number;
}

interface Discount {
	code: string;
	type: "percentage" | "fixed";
	amount: number;
}

const AvailableDiscounts: Discount[] = [
	{ code: "SAVE10", type: "percentage", amount: 10 },
	{ code: "BLACKFRIDAY20", type: "fixed", amount: 20 },
];

const initialState: BookingState = {
	selectedMovie: {
		title: "",
		price: 0,
	},
	selectedSeats: [],
	discountCode: null,
	totalPrice: 0,
};

// Senior-Level Refinement: "Thunks" for Asynchronous Logic
// What if applying a discount code required an API call to a server to validate it? A reducer must always be a pure, synchronous function.
// The answer in Redux is a "thunk". A thunk is a function that can contain asynchronous logic and can dispatch other actions. RTK has built-in support for this with createAsyncThunk.
// 1. Define the thunk
export const validateDiscountCode = createAsyncThunk(
	"booking/validateDiscount", // Action type prefix
	async (code: string, { rejectWithValue }) => {
		// 2. Perform async logic
		const response = await fetch(`/api/discounts?code=${code}`);
		if (!response.ok) {
			return rejectWithValue("Invalid code");
		}
		const data = await response.json();
		return data; // This becomes the action.payload
	}
);

// // 3. Handle the thunk's lifecycle in the slice
// createSlice({
//   name: 'booking',
//   initialState,
//   reducers: { /* ... */ },
//   extraReducers: (builder) => {
//     builder
//       .addCase(validateDiscountCode.pending, (state) => { /* show loading spinner */ })
//       .addCase(validateDiscountCode.fulfilled, (state, action) => {
//         // action.payload is the data returned from the async function
//         state.discountCode = action.payload.code;
//       })
//       .addCase(validateDiscountCode.rejected, (state, action) => { /* show error message */ });
//   }
// });

const bookingSlice = createSlice({
	name: "booking",
	initialState,
	reducers: {
		addSeat: (state, action: PayloadAction<{ seatId: string }>) => {
			if (state.selectedSeats.find((c) => c === action.payload.seatId)) {
				return;
			}

			state.selectedSeats.push(action.payload.seatId);
		},
		removeSeat: (state, action: PayloadAction<{ seatId: string }>) => {
			state.selectedSeats = state.selectedSeats.filter((seat) => seat !== action.payload.seatId);
		},
		applyDiscount: (state, action: PayloadAction<{ code: string }>) => {
			const findDiscount = AvailableDiscounts.find((d) => d.code === action.payload.code);
			if (findDiscount) {
				state.discountCode = action.payload.code;
			} else {
				state.discountCode = null;
			}
		},
		recalculateTotal: (state) => {
			const totalSeats = state.selectedSeats.length;
			const moviePrice = state.selectedMovie.price;

			if (totalSeats === 0) {
				state.totalPrice = moviePrice;
				return;
			}

			if (state.discountCode) {
				const d = AvailableDiscounts.find((item) => item.code === state.discountCode);
				if (!d) return;

				if (d.type === "percentage") {
					console.log(d);
					state.totalPrice = totalSeats * moviePrice - totalSeats * moviePrice * (d.amount / 100);
				}

				if (d.type === "fixed") {
					state.totalPrice = totalSeats * moviePrice - d.amount;
				}
			} else {
				state.totalPrice = totalSeats * moviePrice;
			}
		},

		selectMovie: (state, action: PayloadAction<{ movie: Movie }>) => {
			state.selectedMovie = action.payload.movie;
		},

		confirmBooking: () => {},
	},
});

export default bookingSlice.reducer;
export const { addSeat, removeSeat, applyDiscount, recalculateTotal, selectMovie, confirmBooking } = bookingSlice.actions;
