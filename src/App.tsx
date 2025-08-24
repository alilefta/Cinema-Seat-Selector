import { Provider } from "react-redux";
import { BookingSummary } from "./components/app_components/BookingSummary";
import { MovieSelector } from "./components/app_components/MovieSelector";
import { SeatsLayout } from "./components/app_components/SeatsLayout";
import { store } from "./store/store";

function App() {
	return (
		<Provider store={store}>
			<div className="w-full flex items-center justify-center flex-col">
				<div className="w-full flex items-center px-3 py-4 bg-gray-800 text-neutral-50">
					<h4 className="text-2xl font-serif">Cinema Booking</h4>
				</div>
				<div className="grid py-3 grid-cols-2 gap-2 grid-rows-1 w-full bg-blue-300  *:bg-gray-100    *:shadow-md p-2 *:border-2 *:rounded-2xl">
					<MovieSelector />
					<SeatsLayout />
				</div>
				<BookingSummary />
			</div>
		</Provider>
	);
}

export default App;
