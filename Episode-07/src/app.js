import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import About from "./components/About";
import Constact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";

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
            <Outlet />
        </div>
    );
};

const appRouter = createBrowserRouter([
    {   
        path: "/",
        element: <AppLayout />,
        errorElement: <Error />,
        children: [
            {   
                path: "/",
                element: <Body />,
            },
            {   
                path: "/about",
                element: <About />,
            },
            {   
                path: "/contact",
                element: <Constact />,
            },
            {
                path: "/restaurant/:resId",
                element: <RestaurantMenu />,
            }
        ],
    },
    
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
