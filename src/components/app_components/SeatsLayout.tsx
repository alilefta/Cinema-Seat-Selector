import { Button } from "../ui/button";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "@/store/store";
import { initializaSeats, toggleSeatSelection } from "@/store/seatSlice";
import { addSeat, recalculateTotal, removeSeat } from "@/store/bookingSlice";
import { useSeatsMatrix } from "@/utils/useSeatsMatrix";

export const SeatsLayout = () => {
	const { rows, seatsPerRow } = useSelector((state: RootState) => state.seat.layout);
	const seats = useSelector((state: RootState) => state.seat.seats);
	const bookedSeats = useSelector((state: RootState) => state.booking.selectedSeats);
	const dispatch = useDispatch<AppDispatch>();
	const dispatchRef = useRef(dispatch);
	const availableSeats = useSeatsMatrix({ rows, seatsPerRow, seats });

	useEffect(() => {
		dispatchRef.current(initializaSeats({ rows: 5, seatsPerRow: 10 }));
	}, []);

	const handleSeatSelection = (cell: string) => {
		dispatch(toggleSeatSelection({ seatId: cell }));

		const isSeatExist = bookedSeats.find((v) => v === cell);

		if (!isSeatExist) {
			dispatch(addSeat({ seatId: cell }));
		} else {
			dispatch(removeSeat({ seatId: cell }));
		}

		dispatch(recalculateTotal());
	};

	const getCellColor = (cell: string) => {
		if (seats[cell] && seats[cell].status) {
			switch (seats[cell].status) {
				case "available":
					return "bg-blue-300";
				case "occupied":
					return "bg-gray-300";
				case "selected":
					return "bg-emerald-500";
			}
		}
		return "bg-blue-300";
	};

	const rowStyle = {
		gridTemplateRows: `repeat(${rows}, auto)`,
	};
	const cellStyle = {
		gridTemplateColumns: `repeat(${seatsPerRow}, auto)`,
	};
	return (
		<div className="w-full flex flex-col items-center justify-center px-2 py-4">
			<h2 className="text-3xl mb-2">Select Your Seats</h2>
			<div className="grid grid-cols-2 gap-10 mt-5">
				<div className="flex items-center justify-center">
					<span className="bg-blue-300 w-5 h-5 border-1"></span>
					<p className="ml-2">Available</p>
				</div>

				<div className="flex items-center justify-center ">
					<span className="bg-gray-400 w-5 h-5 border-1"></span>
					<p className="ml-2">Occupied</p>
				</div>
			</div>
			<div style={rowStyle} className={`grid gap-3 mt-3 border-2 rounded-2xl p-3  transform  `}>
				{availableSeats.map((row, index) => (
					<div key={index} style={cellStyle} className={`grid grid-rows-auto gap-3 mx-auto `}>
						{row.map((cell, i) => (
							<Button
								key={i}
								variant={"ghost"}
								size={"sm"}
								disabled={seats[cell] && seats[cell].status === "occupied" ? true : false}
								className=" p-0 hover:rounded-b-md hover:rounded-t-2xl cursor-pointer group"
								onClick={() => {
									handleSeatSelection(cell);
								}}
							>
								<p className={`min-w-[45px] text-center ${getCellColor(cell)} rounded-b-md rounded-t-2xl p-2 group-hover:bg-blue-400`}>{cell}</p>
							</Button>
						))}
					</div>
				))}
			</div>
		</div>
	);
};
