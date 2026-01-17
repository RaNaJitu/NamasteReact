import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";

// in Episode 5 why react is faster that thing will explaing
// ANS: React creating the vertual DOM and when ever state changes react update the vertual DOM first and then it compare with the real DOM and only update the part which is changed in real DOM this is called RECONCILIATION and it will work on diffreact algorithm (react fiber)

const Header = () => {
    const btnName = "Login";
    const [btnReactName, setBtnReactName] = useState("login");
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_URL} />
            </div>
            <div className="nav-items">
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/about">About Us</Link>
                    </li>
                    <li>
                        <Link to="/contact">Contact Us</Link>
                    </li>
                    <li>Cart</li>
                    <button
                        className="login-btn"
                        onClick={() => {
                            // btnName === "Logout"
                            console.log("Button Clicked", btnName);
                            // setBtnReactName("logout");
                            btnReactName === "login"
                                ? setBtnReactName("Logout")
                                : setBtnReactName("Login");
                        }}
                    >
                        {btnReactName}
                    </button>
                </ul>
            </div>
        </div>
    );
};
export default Header;
