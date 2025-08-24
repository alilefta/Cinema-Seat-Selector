import type { Movie } from "@/types/types";
import { createSlice } from "@reduxjs/toolkit";

export type MovieState = Movie[];

const initialState: MovieState = [
	{ title: "The Last Horizon", price: 20 },
	{ title: "Echoes of Tomorrow", price: 10 },
	{ title: "Midnight Chase", price: 15 },
	{ title: "Fading Lights", price: 8 },
	{ title: "Crimson Sky", price: 11 },
];

const movieSlice = createSlice({
	name: "movie",
	initialState,
	reducers: {},
});

export default movieSlice.reducer;
