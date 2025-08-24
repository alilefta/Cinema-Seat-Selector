import type { Seat } from "@/types/types";
import { useMemo } from "react";

export const useSeatsMatrix = ({ rows, seatsPerRow, seats }: { rows: number; seatsPerRow: number; seats: { [seatId: string]: Seat } }) => {
	const matrixOfSeats = useMemo(() => {
		const matrixLayout: string[][] = [];
		const allKeys = [];

		for (const key in seats) {
			allKeys.push(key);
		}

		// let colStart = 0;
		// let coldEnd = layout.seatsPerRow;

		// for (let x = 0; x < layout.rows; x++) {
		// 	matrixLayout.push(allKeys.slice(colStart, coldEnd));
		// 	colStart = coldEnd;
		// 	coldEnd = coldEnd + layout.seatsPerRow;
		// }

		let c = 0;
		for (let i = 0; i < rows; i++) {
			const row = [];
			for (let j = 0; j < seatsPerRow; j++) {
				row.push(allKeys[c]);
				c++;
			}
			matrixLayout.push(row);
		}

		return matrixLayout;
	}, [rows, seatsPerRow, seats]);

	return matrixOfSeats;
};
