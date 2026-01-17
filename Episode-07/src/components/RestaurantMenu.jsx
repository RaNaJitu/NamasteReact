import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const [menu, setMenu] = useState(null);
  // const [resId] = useParams();
  // console.log("==LOG== ~ RestaurantMenu ~ resId:", resId)
  useEffect(() => {
    fetchMenu();
  }, []);
  
  const fetchMenu = async () => {
    const data = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=425&submitAction=ENTER1`);
    // const data = await fetch(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9352403&lng=77.624532&restaurantId=${resId}&submitAction=ENTER1`);
    console.log(data);
    const json = await data.json();
    console.log(json);
    setMenu(json);
  }
  return (
    <div className="menu">
      <h1>Restaurant Menu Page</h1>
      <h2>Menu Items</h2>
      <ul>
        <li>Paneer Butter Masala</li>
        <li>Dal Makhani</li>
        <li>Jeera Rice</li>
        <li>Naan</li>
        <li>Gulab Jamun</li>
      </ul>
    </div>

  );
}

export default RestaurantMenu;