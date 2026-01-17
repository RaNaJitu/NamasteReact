import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
    // console.log(props.restaurant.card.card);
    const {
        id,
        name,
        cuisines,
        cloudinaryImageId,
        lastMileTravelString,
        avgRatingString,
        costForTwo,
        areaName,
    } = props?.restaurant?.info;

  return (
        <div
            // key={id}
            className="restaurant-card"
            style={{ backgroundColor: "#f0f0f0" }}
        >
            <img
                className="res-img"
                src={CDN_URL + cloudinaryImageId}
                alt={name}
            />
            <h3>{name}</h3>
            <p>{cuisines.join(", ")}</p>
            <p>{lastMileTravelString}</p>
      <p>{costForTwo} <strong>{ areaName}</strong></p>
      <p>⭐ {avgRatingString} . {props?.restaurant?.card?.card?.info?.sla?.slaString}</p>
        </div>
    );
};

export default RestaurantCard;