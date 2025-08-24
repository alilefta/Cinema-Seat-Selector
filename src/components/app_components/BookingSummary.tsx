import { type AppDispatch, type RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { BadgeDollarSignIcon, DollarSign, Film, Ticket } from "lucide-react";
import { Input } from "../ui/input";
import { useState } from "react";
import { applyDiscount, confirmBooking, recalculateTotal } from "@/store/bookingSlice";

export const BookingSummary = () => {
	const { selectedSeats, totalPrice, selectedMovie } = useSelector((state: RootState) => state.booking);
	const [discount, setDiscount] = useState("");
	const dispatch = useDispatch<AppDispatch>();

	return (
		<div className="w-full bg-gray-200 p-3  flex items-center flex-col">
			<h2 className="text-2xl  font-black my-3">Your Booking Summary</h2>
			<div className="px-5 py-5 rounded-2xl shadow-2xl space-y-2 min-w-1/2 mt-4">
				<div className="flex items-center  justify-between ">
					<div className="space-y-2 bg-gray-100 p-4 rounded-2xl w-full">
						<h4 className="flex items-center">
							<Ticket className="stroke-blue-500  size-5" />
							<span className="ml-2">
								Seats: {selectedSeats.length}, [{selectedSeats.join(", ")}]
							</span>
						</h4>

						<h4 className="flex items-center">
							<Film className="stroke-blue-500 size-5" />
							<span className="ml-2">Selected Movie: {selectedMovie.title}</span>
						</h4>
					</div>

					{/* <div>
						<h4 className="flex items-center">
							<DollarSign className="stroke-blue-500  size-5" />
							<span className="ml-2 text-md font-medium">
								Price: <span>${totalPrice}</span>
							</span>
						</h4>
						<h4 className="flex items-center">
							<DollarSign className="stroke-blue-500  size-5" />
							<span className="ml-2 text-md font-medium">
								Discount: <span>${discount}</span>
							</span>
						</h4>
					</div> */}
				</div>

				<h4 className="flex items-center mt-5">
					<BadgeDollarSignIcon className="stroke-blue-500 size-5" />
					<span className="ml-2 font-medium">Do you have a discount code?</span>
				</h4>
				<div className="flex items-center justify-around  mb-4">
					<Input
						className="border-2  border-gray-500 ml-5"
						placeholder="Apply Discount Code"
						value={discount}
						onChange={(e) => {
							setDiscount(e.currentTarget.value);
						}}
					/>
					<Button
						className="bg-teal-400 hover:bg-teal-500 ml-2"
						variant={"default"}
						onClick={() => {
							dispatch(applyDiscount({ code: discount }));
							dispatch(recalculateTotal());
						}}
					>
						Apply
					</Button>
				</div>

				<hr className="bg-blue-500 w-full h-1 mt-3" />
				<div className="mt-7  flex items-center  justify-between">
					<div>
						{/* <h4 className="flex items-center  ">
							Before Discount: <span className="font-bold  ml-2">${beforeDiscountTotal.current}</span>
						</h4> */}
						<h4 className="flex items-center  ">
							After Discount: <span className="font-bold  ml-2">$200</span>
						</h4>

						<h4 className="flex items-center mt-4">
							<DollarSign className="stroke-blue-500  size-5" />
							<span className="ml-2 text-2xl font-bold">
								Total Price: <span>${totalPrice}</span>
							</span>
						</h4>
					</div>
					<Button
						className="cursor-pointer mt-3"
						onClick={() => {
							dispatch(confirmBooking());
						}}
					>
						Confirm Booking
					</Button>
				</div>
			</div>
		</div>
	);
};
