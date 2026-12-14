
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import cookie from "js-cookie";
import {
    Menu,
    X,
    Store,
    ArrowUpRight,
    ShoppingCart,
    UserRound,
    Package,
    MessageCircle,
    LogOut,
    ChevronDown,
    Heart
} from "lucide-react";

import CheckToken from "../utils/CheckToken";

import "../Styles/Buyers/Navbar.css";
import "../Styles/Buyers/BuyerNavbar.css";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [token, setToken] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const checkLogin = () => {
            setToken(CheckToken("/buyers/navbar") || false);
        };

        checkLogin();

        window.addEventListener("authChange", checkLogin);

        return () => {
            window.removeEventListener("authChange", checkLogin);
        };
    }, [location.pathname]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMobileMenu = (className) => {
        document.querySelector(`.${className}`)?.removeAttribute("open");
    };

    const closeAccountMenu = () => {
        document
            .querySelector(".buyer-navbar-account-menu")
            ?.removeAttribute("open");
    };

    const handleLogout = () => {
        cookie.remove("buyerToken");
        localStorage.removeItem("buyerData");

        setToken(false);

        window.dispatchEvent(new Event("authChange"));

        closeAccountMenu();
        closeMobileMenu("buyer-navbar-mobile");

        navigate("/");
    };

    const publicNavClass = ({ isActive }) =>
        `navbar-link ${isActive ? "navbar-link-active" : ""}`;

    const buyerNavClass = ({ isActive }) =>
        `buyer-navbar-link ${isActive ? "buyer-navbar-link-active" : ""}`;

    return (
        <>
            {!token ? (
                <>
                    <div className="navbar-top-strip">
                        <div className="navbar-top-inner">
                            <span>🌱 Fresh from local farms, straight to you</span>
                            <span>Growing together. Buying fresher.</span>
                        </div>
                    </div>

                    <header className={`navbar-header ${isScrolled ? "navbar-scrolled" : ""}`}>
                        <div className="navbar-container">
                            <nav className="navbar-main">
                                <Link to="/" className="navbar-brand">
                                    <img src="/cropcircle-logo.svg" alt="CropCircle" />
                                </Link>

                                <div className="navbar-links">
                                    <NavLink to="/" end className={publicNavClass}>Home</NavLink>
                                    <NavLink to="/aboutus" className={publicNavClass}>About Us</NavLink>
                                    <NavLink to="/who-we-serve" className={publicNavClass}>Who We Serve</NavLink>
                                    <NavLink to="/products" className={publicNavClass}>Products</NavLink>
                                    <NavLink to="/faqs" className={publicNavClass}>FAQ</NavLink>
                                </div>

                                <div className="navbar-actions">
                                    <Link to="/signup" className="navbar-seller-btn">
                                        <Store size={17} />
                                        Become a Seller
                                        <ArrowUpRight size={15} />
                                    </Link>

                                    <Link to="/joinus" className="navbar-signin">Sign Up</Link>
                                    <Link to="/loginas" className="navbar-signin">Login</Link>
                                </div>

                                <details className="navbar-mobile">
                                    <summary>
                                        <Menu className="navbar-menu-icon" size={25} />
                                        <X className="navbar-close-icon" size={25} />
                                    </summary>

                                    <div className="navbar-mobile-panel">
                                        <Link to="/">Home</Link>
                                        <Link to="/products">Products</Link>
                                        <Link to="/who-we-serve">Who We Serve</Link>
                                        <Link to="/aboutus">About Us</Link>
                                        <Link to="/faqs">FAQ</Link>
                                        <Link to="/joinus">Sign Up</Link>
                                        <Link to="/loginas">Login</Link>
                                        <Link to="/signup" className="navbar-mobile-seller">
                                            Become a Seller
                                        </Link>
                                    </div>
                                </details>
                            </nav>
                        </div>
                    </header>
                </>
            ) : (
                <>
                    <div className="buyer-navbar-top-strip">
                        <div className="buyer-navbar-top-inner">
                            <span>🌱 Fresh from local farms, straight to you</span>
                            <span>Growing together. Buying fresher.</span>
                        </div>
                    </div>

                    <header className={`buyer-navbar-header ${isScrolled ? "buyer-navbar-scrolled" : ""}`}>
                        <div className="buyer-navbar-container">
                            <nav className="buyer-navbar-main">
                                <Link to="/" className="buyer-navbar-brand">
                                    <img src="/cropcircle-logo.svg" alt="CropCircle" />
                                </Link>

                                <div className="buyer-navbar-links">
                                    <NavLink to="/" end className={buyerNavClass}>Home</NavLink>
                                    <NavLink to="/aboutus" className={buyerNavClass}>About Us</NavLink>
                                    <NavLink to="/products" className={buyerNavClass}>Products</NavLink>
                                    <NavLink to="/who-we-serve" className={buyerNavClass}>Who We Serve</NavLink>
                                    <NavLink to="/faqs" className={buyerNavClass}>FAQ</NavLink>
                                </div>

                                <div className="buyer-navbar-actions">
                                    <Link to="/buyer/cart" className="buyer-navbar-cart" aria-label="Shopping Cart">
                                        <ShoppingCart size={20} />
                                        <span>Cart</span>
                                    </Link>

                                    <details
                                        className="buyer-navbar-account-menu"
                                        onMouseEnter={(e) => e.currentTarget.setAttribute("open", "")}
                                        onMouseLeave={(e) => e.currentTarget.removeAttribute("open")}
                                    >
                                        <summary
                                            className="buyer-navbar-profile"
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            <UserRound size={18} />
                                            <span>My Account</span>
                                            <ChevronDown className="buyer-navbar-account-arrow" size={15} />
                                        </summary>

                                        <div className="buyer-navbar-account-dropdown">
                                            <Link to="/buyer/profile" onClick={closeAccountMenu}>
                                                <UserRound size={17} />
                                                My Profile
                                            </Link>

                                            <Link to="/buyer/orderstatus" onClick={closeAccountMenu}>
                                                <Package size={17} />
                                                All Orders
                                            </Link>

                                            <Link to="/buyer/chat" onClick={closeAccountMenu}>
                                                <MessageCircle size={17} />
                                                Chat
                                            </Link>

                                            <Link to="/buyer/wishlist" onClick={closeAccountMenu}>
                                                <Heart size={17} />
                                                Wishlist
                                            </Link>

                                            <div className="buyer-navbar-dropdown-divider"></div>

                                            <button type="button" onClick={handleLogout}>
                                                <LogOut size={17} />
                                                Logout
                                            </button>
                                        </div>
                                    </details>
                                </div>

                                <details className="buyer-navbar-mobile">
                                    <summary>
                                        <Menu className="buyer-navbar-menu-icon" size={25} />
                                        <X className="buyer-navbar-close-icon" size={25} />
                                    </summary>

                                    <div className="buyer-navbar-mobile-panel">
                                        <Link to="/" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>Home</Link>
                                        <Link to="/aboutus" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>About Us</Link>
                                        <Link to="/products" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>Products</Link>
                                        <Link to="/who-we-serve" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>Who We Serve</Link>
                                        <Link to="/faqs" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>FAQ</Link>
                                        <Link to="/buyer/cart" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>Cart</Link>
                                        <Link to="/buyer/profile" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>My Profile</Link>
                                        <Link to="/buyer/orderstatus" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>All Orders</Link>
                                        <Link to="/buyer/chat" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>Chat</Link>
                                        <Link to="/buyer/wishlist" onClick={() => closeMobileMenu("buyer-navbar-mobile")}>
                                            <Heart size={17} />
                                            Wishlist
                                        </Link>

                                        <button
                                            type="button"
                                            className="buyer-navbar-mobile-logout"
                                            onClick={handleLogout}
                                        >
                                            <LogOut size={17} />
                                            Logout
                                        </button>
                                    </div>
                                </details>
                            </nav>
                        </div>
                    </header>
                </>
            )}
        </>
    );
}

export default Navbar;
