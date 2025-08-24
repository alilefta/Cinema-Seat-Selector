export interface Seat {
	id: string;
	status: "available" | "selected" | "occupied";
}

export interface Movie {
	title: string;
	price: number;
	description?: string;
	rating?: number;
}
