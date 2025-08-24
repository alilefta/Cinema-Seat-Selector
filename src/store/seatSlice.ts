import type { Seat } from "@/types/types";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { confirmBooking } from "./bookingSlice";
export interface SeatingState {
	seats: {
		[seatId: string]: Seat;
	};
	layout: {
		rows: number;
		seatsPerRow: number;
	};
}

const initialState: SeatingState = {
	seats: {},
	layout: { rows: 5, seatsPerRow: 10 },
};

const seatSlice = createSlice({
	name: "seat",
	initialState,
	reducers: {
		initializaSeats: (state, action: PayloadAction<{ rows: number; seatsPerRow: number }>) => {
			const seats: { [seatId: string]: { id: string; status: "available" | "occupied" | "selected" } } = {};
			const { rows, seatsPerRow } = action.payload;
			const start = "A".charCodeAt(0);
			const end = "A".charCodeAt(0) + rows;

			for (let i = start; i < end; i++) {
				for (let j = 1; j <= seatsPerRow; j++) {
					const pos = `${String.fromCharCode(i)}${j}`;
					seats[pos] = {
						id: pos,
						status: "available",
					};
				}
			}

			state.layout = { rows, seatsPerRow };
			state.seats = seats;
		},
		toggleSeatSelection: (state, action: PayloadAction<{ seatId: string }>) => {
			const seat = state.seats[action.payload.seatId];
			if (!seat) return;

			if (seat.status === "occupied") return;

			state.seats[action.payload.seatId] = { id: seat.id, status: seat.status === "available" ? "selected" : "available" };
		},
	},

	extraReducers: (builder) => {
		builder.addCase(confirmBooking, (state) => {
			for (const seatId in state.seats) {
				if (state.seats[seatId].status === "selected") {
					state.seats[seatId].status = "occupied";
				}
			}
		});
	},
});

export default seatSlice.reducer;
export const { initializaSeats, toggleSeatSelection } = seatSlice.actions;
