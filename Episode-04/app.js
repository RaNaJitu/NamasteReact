import React from "react";
import ReactDOM from "react-dom/client";

/**
 *
 * Planning for the UI
 * Before we start coding, plan things out. Planning will make
 * things easier to understand. We should know exactly what to
 * build:
 * Name the App
 * UI Structure
 * Header
 *    - Logo
 *    - Nav Items
 *  Body
 *    - Search
 *    - Restaurant Container
 *      - Restaurant Card
 *      - Dish Name
 *      - Image
 *      - Restaurant Name
 *      - Rating
 *      - Cuisines
 *      - Time to Deliver
 *
 *  Footer
 *    - Copyright
 *    - Links
 *    - Address
 *    - Contact
 */
const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img
                    className="logo"
                    src="https://images.seeklogo.com/logo-png/48/2/food-delivery-symbol-logo-png_seeklogo-486549.png"
                />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

const restaurantList = [
    {
        card: {
            card: {
                info: {
                    id: "36464",
                    name: "Social",
                    cloudinaryImageId: "bdbomszetaqkuibrfseb",
                    locality: "Koramangala",
                    areaName: "Koramangala",
                    costForTwo: "₹500 for two",
                    cuisines: [
                        "Chinese",
                        "Fast Food",
                        "Biryani",
                        "Pizzas",
                        "Salads",
                        "Kebabs",
                        "Juices",
                        "Desserts",
                        "Beverages",
                    ],
                    avgRating: 4.5,
                    parentId: "616464",
                    avgRatingString: "4.5",
                    totalRatingsString: "8.4K+",
                    promoted: true,
                    adTrackingId:
                        "cid=9e083112-41b2-498d-82e0-efd965398e96~p=0~adgrpid=9e083112-41b2-498d-82e0-efd965398e96#ag2~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=36464~plpr=COLLECTION~eid=b8491a04-9db4-4377-a7ba-1bc682127856~srvts=1767706494700~collid=83639",
                    sla: {
                        deliveryTime: 46,
                        lastMileTravel: 3.6,
                        serviceability: "SERVICEABLE",
                        slaString: "45-50 mins",
                        lastMileTravelString: "3.6 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-06 23:30:00",
                        opened: true,
                    },
                    badges: {},
                    isOpen: true,
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            textExtendedBadges: {},
                            textBased: {},
                            imageBased: {},
                        },
                    },
                    aggregatedDiscountInfoV3: {
                        header: "ITEMS",
                        subHeader: "AT ₹199",
                        logoCtx: {
                            text: "BENEFITS",
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "4.2",
                            ratingCount: "25K+",
                        },
                        source: "GOOGLE",
                        sourceIconImageId:
                            "v1704440323/google_ratings/rating_google_tag",
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                    campaignId: "9e083112-41b2-498d-82e0-efd965398e96",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=36464&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
    {
        card: {
            card: {
                info: {
                    id: "664075",
                    name: "Mani's Dum Biryani",
                    cloudinaryImageId:
                        "FOOD_CATALOG/IMAGES/CMS/2024/3/27/bc960282-e31e-4e77-97e9-6c6ec9cec813_c46e6499-a9ca-43e8-91d5-85aa6f0afa15.jpg",
                    locality: "2nd Stage",
                    areaName: "BTM Layout",
                    costForTwo: "₹400 for two",
                    cuisines: ["Andhra", "Biryani", "North Indian"],
                    avgRating: 4.5,
                    parentId: "623",
                    avgRatingString: "4.5",
                    totalRatingsString: "8.5K+",
                    sla: {
                        deliveryTime: 20,
                        lastMileTravel: 0.9,
                        serviceability: "SERVICEABLE",
                        slaString: "20-25 mins",
                        lastMileTravelString: "0.9 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-06 23:00:00",
                        opened: true,
                    },
                    badges: {
                        imageBadges: [
                            {
                                imageId:
                                    "android/static-assets/icons/big_rx.png",
                                description: "bolt!",
                            },
                        ],
                    },
                    isOpen: true,
                    aggregatedDiscountInfoV2: {},
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            textBased: {},
                            imageBased: {
                                badgeObject: [
                                    {
                                        attributes: {
                                            imageId:
                                                "android/static-assets/icons/big_rx.png",
                                            description: "bolt!",
                                        },
                                    },
                                ],
                            },
                            textExtendedBadges: {},
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "--",
                        },
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=664075&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
    {
        card: {
            card: {
                info: {
                    id: "705624",
                    name: "Aromas of Biryani",
                    cloudinaryImageId:
                        "FOOD_CATALOG/IMAGES/CMS/2025/10/28/5b044717-c90d-4b66-b98d-0481959658c1_725a20ff-024b-4030-88d0-19944a6ac97d.jpg",
                    locality: "S T Bed Extension",
                    areaName: "Koramangala",
                    costForTwo: "₹600 for two",
                    cuisines: [
                        "Biryani",
                        "North Indian",
                        "Tandoor",
                        "Beverages",
                    ],
                    avgRating: 4.3,
                    parentId: "36155",
                    avgRatingString: "4.3",
                    totalRatingsString: "1.9K+",
                    promoted: true,
                    adTrackingId:
                        "cid=3d6428ed-9e61-4833-b868-c308584dc275~p=2~adgrpid=3d6428ed-9e61-4833-b868-c308584dc275#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=705624~plpr=COLLECTION~eid=2d71e02e-4b0a-43ef-ae5e-e1bcd52e4afc~srvts=1767706494701~collid=83639",
                    sla: {
                        deliveryTime: 33,
                        lastMileTravel: 3,
                        serviceability: "SERVICEABLE",
                        slaString: "30-35 mins",
                        lastMileTravelString: "3.0 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-07 02:00:00",
                        opened: true,
                    },
                    badges: {},
                    isOpen: true,
                    aggregatedDiscountInfoV2: {},
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            textBased: {},
                            imageBased: {},
                            textExtendedBadges: {},
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "4.5",
                            ratingCount: "503",
                        },
                        source: "GOOGLE",
                        sourceIconImageId:
                            "v1704440323/google_ratings/rating_google_tag",
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                    campaignId: "3d6428ed-9e61-4833-b868-c308584dc275",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=705624&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
    {
        card: {
            card: {
                info: {
                    id: "229",
                    name: "Meghana Foods",
                    cloudinaryImageId:
                        "FOOD_CATALOG/IMAGES/CMS/2025/12/29/57bebf52-5a58-42e0-af9d-3d872d52de83_2d89d14b-3568-4be1-946d-1d7b0539edae.jpg",
                    locality: "Koramangala",
                    areaName: "Koramangala",
                    costForTwo: "₹500 for two",
                    cuisines: [
                        "Biryani",
                        "Andhra",
                        "South Indian",
                        "Chinese",
                        "Seafood",
                    ],
                    avgRating: 4.6,
                    parentId: "635",
                    avgRatingString: "4.6",
                    totalRatingsString: "194K+",
                    sla: {
                        deliveryTime: 34,
                        lastMileTravel: 3,
                        serviceability: "SERVICEABLE",
                        slaString: "30-35 mins",
                        lastMileTravelString: "3.0 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-07 02:00:00",
                        opened: true,
                    },
                    badges: {
                        imageBadges: [
                            {
                                imageId: "Rxawards/_CATEGORY-Biryani.png",
                                description: "Delivery!",
                            },
                        ],
                    },
                    isOpen: true,
                    aggregatedDiscountInfoV2: {},
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            imageBased: {
                                badgeObject: [
                                    {
                                        attributes: {
                                            imageId:
                                                "Rxawards/_CATEGORY-Biryani.png",
                                            description: "Delivery!",
                                        },
                                    },
                                ],
                            },
                            textExtendedBadges: {},
                            textBased: {},
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "4.3",
                            ratingCount: "21K+",
                        },
                        source: "GOOGLE",
                        sourceIconImageId:
                            "v1704440323/google_ratings/rating_google_tag",
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=229&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
    {
        card: {
            card: {
                info: {
                    id: "394978",
                    name: "Lucknowee - Nawabi Rolls And Kebabs",
                    cloudinaryImageId:
                        "RX_THUMBNAIL/IMAGES/VENDOR/2024/4/22/d0ccfafe-ef75-4bc8-b314-12eddc5d1ec7_394978.jpg",
                    locality: "Koramangala",
                    areaName: "Koramangala",
                    costForTwo: "₹600 for two",
                    cuisines: [
                        "rolls",
                        "shawarma",
                        "Kebabs",
                        "Biryani",
                        "North Indian",
                        "Mughlai",
                        "Desserts",
                    ],
                    avgRating: 4.1,
                    parentId: "513255",
                    avgRatingString: "4.1",
                    totalRatingsString: "568",
                    promoted: true,
                    adTrackingId:
                        "cid=df50fa3f-9e63-4434-81e5-a0f2d3cb53bf~p=3~adgrpid=df50fa3f-9e63-4434-81e5-a0f2d3cb53bf#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=394978~plpr=COLLECTION~eid=eb2e4047-a33c-44fa-bd99-8beed1296663~srvts=1767706494701~collid=83639",
                    sla: {
                        deliveryTime: 45,
                        lastMileTravel: 3.6,
                        serviceability: "SERVICEABLE",
                        slaString: "45-50 mins",
                        lastMileTravelString: "3.6 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-06 23:30:00",
                        opened: true,
                    },
                    badges: {
                        imageBadges: [
                            {
                                imageId: "newg.png",
                                description: "Gourmet",
                            },
                        ],
                    },
                    isOpen: true,
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            imageBased: {
                                badgeObject: [
                                    {
                                        attributes: {
                                            imageId: "newg.png",
                                            description: "Gourmet",
                                        },
                                    },
                                ],
                            },
                            textExtendedBadges: {},
                            textBased: {},
                        },
                    },
                    aggregatedDiscountInfoV3: {
                        header: "ITEMS",
                        subHeader: "AT ₹299",
                        logoCtx: {
                            text: "BENEFITS",
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "4.3",
                            ratingCount: "11K+",
                        },
                        source: "GOOGLE",
                        sourceIconImageId:
                            "v1704440323/google_ratings/rating_google_tag",
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                    campaignId: "df50fa3f-9e63-4434-81e5-a0f2d3cb53bf",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=394978&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
    {
        card: {
            card: {
                info: {
                    id: "445274",
                    name: "Biryani Blues",
                    cloudinaryImageId: "97377e54937c079fe269d744aa66274a",
                    locality: "Kaikondrahalli",
                    areaName: "Bellandur Sarjapur",
                    costForTwo: "₹400 for two",
                    cuisines: ["Biryani", "Lucknowi", "Hyderabadi", "Kebabs"],
                    avgRating: 4.1,
                    parentId: "13813",
                    avgRatingString: "4.1",
                    totalRatingsString: "3.1K+",
                    sla: {
                        deliveryTime: 17,
                        lastMileTravel: 0.2,
                        serviceability: "SERVICEABLE",
                        slaString: "15-20 mins",
                        lastMileTravelString: "0.2 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-07 03:00:00",
                        opened: true,
                    },
                    badges: {
                        imageBadges: [
                            {
                                imageId:
                                    "android/static-assets/icons/big_rx.png",
                                description: "bolt!",
                            },
                        ],
                    },
                    isOpen: true,
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            textBased: {},
                            imageBased: {
                                badgeObject: [
                                    {
                                        attributes: {
                                            imageId:
                                                "android/static-assets/icons/big_rx.png",
                                            description: "bolt!",
                                        },
                                    },
                                ],
                            },
                            textExtendedBadges: {},
                        },
                    },
                    aggregatedDiscountInfoV3: {
                        header: "ITEMS",
                        subHeader: "AT ₹69",
                        logoCtx: {
                            text: "BENEFITS",
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "--",
                        },
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=445274&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
    {
        card: {
            card: {
                info: {
                    id: "340645",
                    name: "RNR Biryani - Taste of 1953",
                    cloudinaryImageId: "jhdven0c7dkmypffoigf",
                    locality: "4th B Block",
                    areaName: "Koramangala",
                    costForTwo: "₹350 for two",
                    cuisines: ["Biryani", "South Indian", "Kebabs"],
                    avgRating: 4.4,
                    parentId: "11620",
                    avgRatingString: "4.4",
                    totalRatingsString: "8.7K+",
                    promoted: true,
                    adTrackingId:
                        "cid=d3e52a16-1428-4c3d-a664-99746da39d29~p=4~adgrpid=d3e52a16-1428-4c3d-a664-99746da39d29#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=340645~plpr=COLLECTION~eid=4ae7ecca-b7af-490b-b113-df567241c7ea~srvts=1767706494701~collid=83639",
                    sla: {
                        deliveryTime: 30,
                        lastMileTravel: 3,
                        serviceability: "SERVICEABLE",
                        slaString: "30-35 mins",
                        lastMileTravelString: "3.0 km",
                        iconType: "ICON_TYPE_EMPTY",
                    },
                    availability: {
                        nextCloseTime: "2026-01-07 01:00:00",
                        opened: true,
                    },
                    badges: {},
                    isOpen: true,
                    type: "F",
                    badgesV2: {
                        entityBadges: {
                            textBased: {},
                            imageBased: {},
                            textExtendedBadges: {},
                        },
                    },
                    aggregatedDiscountInfoV3: {
                        header: "ITEMS",
                        subHeader: "AT ₹99",
                        logoCtx: {
                            text: "BENEFITS",
                        },
                    },
                    orderabilityCommunication: {
                        title: {},
                        subTitle: {},
                        message: {},
                        customIcon: {},
                        commsStyling: {},
                    },
                    differentiatedUi: {
                        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                        differentiatedUiMediaDetails: {
                            mediaType: "ADS_MEDIA_ENUM_IMAGE",
                            lottie: {},
                            video: {},
                        },
                    },
                    reviewsSummary: {},
                    displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                    restaurantOfferPresentationInfo: {},
                    externalRatings: {
                        aggregatedRating: {
                            rating: "--",
                        },
                    },
                    ratingsDisplayPreference:
                        "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
                    campaignId: "d3e52a16-1428-4c3d-a664-99746da39d29",
                },
                analytics: {},
                cta: {
                    link: "swiggy://menu?restaurant_id=340645&source=collection&query=Biryani",
                    text: "RESTAURANT_MENU",
                    type: "DEEPLINK",
                },
                widgetId:
                    "collectionV5RestaurantListWidget_SimRestoRelevance_food",
            },
            relevance: {
                type: "RELEVANCE_TYPE_ON_MENU_RETURN",
                sectionId: "MENU_RETURN_FOOD",
            },
        },
    },
];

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
    } = props?.restaurant?.card?.card?.info;
    const img = `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${cloudinaryImageId}`;
  return (
        <div
            // key={id}
            className="restaurant-card"
            style={{ backgroundColor: "#f0f0f0" }}
        >
            <img
                className="res-img"
                src={img}
                alt={name}
            />
            <h3>{name}</h3>
            <p>{cuisines.join(", ")}</p>
            <p>{lastMileTravelString}</p>
            <p>{costForTwo}</p>
            <p>⭐ {avgRatingString}</p>
        </div>
    );
};

const Body = () => {
    return (
        <div>
            <div className="body">
                <div className="search" />
                <div className="res-conatiner">
                    {/* <h1>Biryani Restaurants</h1> */}
                    {restaurantList.map((resData) => (
                      //not user key(not acceptable) <<<<< INDEX as key  <<<<<< USE unique id
                        <RestaurantCard
                            key={resData.card.card.info.id} // why we need key beacause react uses key to identify which items have changed , added or removed
                            restaurant={resData}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Body />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
