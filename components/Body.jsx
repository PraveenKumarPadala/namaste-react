import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ShimmerUI from "./ShimmerUI";

const Body = () => {
	const [listOfRestaurants, setListOfRestaurants] = useState([]);
	const [searchText, setSearchText] = useState("");
	const [allRestaurants, setAllRestaurants] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [topRestaurants, setTopRestaurants] = useState("Top Rated Restaurants");

	useEffect(() => {
		fetchData();
	}, []);
	const fetchData = async () => {
		const data = await fetch(
			"https://corsproxy.io/?key=webdemo1&url=https%3A%2F%2Fwww.swiggy.com%2Fdapi%2Frestaurants%2Flist%2Fv5%3Flat%3D17.4358411%26lng%3D78.3467857%26collection%3D83639%26tags%3Dlayout_CCS_Biryani%26sortBy%3D%26filters%3D%26type%3Drcv2%26offset%3D0%26page_type%3Dnull",
		);
		const json = await data.json();
		const restaurants = json?.data?.cards?.slice(3) ?? [];
		setListOfRestaurants(restaurants);
		// Keep the full dataset so searches can start from every restaurant.
		setAllRestaurants(restaurants);
		setIsLoading(false);
	};

	// Loading is separate from results so an empty search doesn't show the shimmer.
	if (isLoading) return <ShimmerUI />;

	return (
		<div className="body">
			<div className="filter">
				<fieldset>
					<input
						type="text"
						className="search-btn"
						placeholder="Search restaurants"
						value={searchText}
						onChange={(e) => {
							setSearchText(e.target.value);
						}}
					/>{" "}
					<button
						onClick={() => {
							const query = searchText.trim().toLowerCase();
							// An empty query matches all restaurants and restores the full list.
							const filteredRes = allRestaurants.filter((res) =>
								res?.card?.card?.info?.name?.toLowerCase().includes(query),
							);
							setListOfRestaurants(filteredRes);
						}}
					>
						Search
					</button>
				</fieldset>
				<button
					className="filter-btn"
					onClick={() => {
            if(topRestaurants === "Top Rated Restaurants"){
              const filteredList = allRestaurants.filter(
							(e) => e.card.card.info.avgRating >= 4,
						);
            setListOfRestaurants(filteredList)
            setTopRestaurants("All Restaurants")
            }
            else{
              setListOfRestaurants(allRestaurants);
							setTopRestaurants("Top Rated Restaurants")
            }						
					}}
				>
					{topRestaurants}
				</button>
			</div>
			<div className="res-container">
				{listOfRestaurants.length === 0 ? (
					<h3>No results found</h3>
				) : (
					listOfRestaurants.map((restaurant) => (
						<RestaurantCard
							key={restaurant?.card?.card?.info?.id}
							resLists={restaurant}
						/>
					))
				)}
			</div>
		</div>
	);
};
export default Body;
