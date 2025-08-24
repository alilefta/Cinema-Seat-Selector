import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { recalculateTotal, selectMovie } from "@/store/bookingSlice";
import { type AppDispatch, type RootState } from "@/store/store";
import type { Movie } from "@/types/types";
import { useDispatch, useSelector } from "react-redux";
export const MovieSelector = () => {
	const movies = useSelector<RootState>((state: RootState) => state.movie) as Movie[];
	const dispatch = useDispatch<AppDispatch>();

	return (
		<div className=" flex flex-col items-center justify-center p-2">
			<h2 className="text-3xl mb-8 font-semibold">Select movie</h2>
			<Select
				onValueChange={(value: string) => {
					const movie = movies.find((m) => m.title === value);
					if (!movie) return;
					dispatch(selectMovie({ movie: movie }));
					dispatch(recalculateTotal());
				}}
			>
				<SelectTrigger className="w-[300px]">
					<SelectValue placeholder="Movie" />
				</SelectTrigger>
				<SelectContent>
					{movies.map((movie, index) => (
						<SelectItem key={index} value={movie.title}>
							<div className="w-5 h-5 bg-blue-800 rounded-2xl"></div>
							{movie.title}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
};
