
import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    Menu,
    X,
    ShoppingCart,
    UserRound
} from "lucide-react";
import "../Styles/Buyers/BuyerNavbar.css";

function BuyerNavbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMobileMenu = () => {
        document.querySelector(".buyer-navbar-mobile")?.removeAttribute("open");
    };

    const navClass = ({ isActive }) =>
        `buyer-navbar-link ${isActive ? "buyer-navbar-link-active" : ""}`;

    return (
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
                            <NavLink to="/" end className={navClass}>
                                Home
                            </NavLink>

                            <NavLink to="/aboutus" className={navClass}>
                                About Us
                            </NavLink>

                            <NavLink to="/products" className={navClass}>
                                Products
                            </NavLink>

                            <NavLink to="/who-we-serve" className={navClass}>
                                Who We Serve
                            </NavLink>

                            <NavLink to="/faqs" className={navClass}>
                                FAQ
                            </NavLink>
                        </div>

                        <div className="buyer-navbar-actions">
                            <Link to="/cart" className="buyer-navbar-cart" aria-label="Shopping Cart">
                                <ShoppingCart size={20} />
                                <span>Cart</span>
                            </Link>

                            <Link to="/buyer/profile" className="buyer-navbar-profile">
                                <UserRound size={18} />
                                <span>My Account</span>
                            </Link>
                        </div>

                        <details className="buyer-navbar-mobile">
                            <summary>
                                <Menu className="buyer-navbar-menu-icon" size={25} />
                                <X className="buyer-navbar-close-icon" size={25} />
                            </summary>

                            <div className="buyer-navbar-mobile-panel">
                                <Link to="/" onClick={closeMobileMenu}>Home</Link>
                                <Link to="/aboutus" onClick={closeMobileMenu}>About Us</Link>
                                <Link to="/products" onClick={closeMobileMenu}>Products</Link>
                                <Link to="/who-we-serve" onClick={closeMobileMenu}>Who We Serve</Link>
                                <Link to="/faqs" onClick={closeMobileMenu}>FAQ</Link>
                                <Link to="/cart" onClick={closeMobileMenu}>Cart</Link>
                                <Link to="/buyer/profile" onClick={closeMobileMenu}>My Account</Link>
                            </div>
                        </details>
                    </nav>
                </div>
            </header>
        </>
    );
}

export default BuyerNavbar;
