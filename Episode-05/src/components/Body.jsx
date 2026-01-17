import { use, useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
export const Body = () => {
    const [listOfRestaurant, setListOfRestaurant] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    

    const topRatedRestaurantsHandeler = () => { 
        const filteredList = listOfRestaurant.filter(
            (res) => res.info.avgRating > 4.5
        );
        setListOfRestaurant(filteredList);
        console.log("Top Rated Restaurants Button Clicked", listOfRestaurant);
    }

    //useEffect will run when the component is rendered for the first time
    useEffect(() => {
        fetchData();
    }, []); 

    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.920539208890478&lng=77.60921593755484&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        // console.log("JSON ==>",json);
        // console.log(" ACTUAL JSON ==>",json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setListOfRestaurant(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurants(json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        // API Call to fetch data from server
    }
    
    //!is loading is good way to show while data is being fetched from server
    //!answer is no ,instead of loading we can use the shimmer UI
    // if (listOfRestaurant.length === 0) { //* condition rendering
    //     // return <h1>Loading....</h1>;
    //     return <Shimmer />;
    // }

    // whenever state variable update react re render the compoent and react trigger a reconciliation cycle and then react update the real DOM
    
    // confiug driven UI

    return listOfRestaurant.length === 0 ? (<Shimmer />) :(
        <div>
            <div className="body">
                <div className="filter" >
                    <div className="search">
                        {/* <icon className="search-icon"></icon> */}
                        <input type="text"
                            className="search-box"
                            placeholder="Search"
                            value={searchText}
                            // readOnly={true}
                            onChange={(e) => {
                                setSearchText(e.target.value)
                                const filteredRestaurants = listOfRestaurant.filter((res) =>
                                    res.info.name.toLowerCase().includes(searchText.toLowerCase())
                                );
                                setFilteredRestaurants(filteredRestaurants);  
                            }}
                        />
                        <button
                            className="search-btn"
                            onClick={() => {
                                console.log('search button is click', searchText);

                                const filteredRestaurants = listOfRestaurant.filter((res) =>
                                    res.info.name.toLowerCase().includes(searchText.toLowerCase())
                                );
                                setFilteredRestaurants(filteredRestaurants);   
                            }}
                        >Search</button>
                    </div>
                    <button
                        className="filter-btn"
                        onClick={() => { topRatedRestaurantsHandeler(); }}
                    >Top Rated Restaurants</button>
                    {/* <button>Top Rated Restaurants</button> */}
                </div>
                <div className="res-conatiner">
                    {/* <h1>Biryani Restaurants</h1> */}
                    {/* { console.log("RENDER", listOfRestaurant) } */}
                    {filteredRestaurants.map((resData) => (
                        // console.log(resData.info.id),
                      //not data <<<<< INDEX <<<<<< USE KEY
                        <RestaurantCard
                            key={resData.info.id} // why we need key beacause react uses key to identify which items have changed , added or removed
                            restaurant={resData}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
export default Body;