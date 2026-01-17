import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";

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
