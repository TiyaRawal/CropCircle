import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    Menu,
    X,
    Store,
    ArrowUpRight
} from "lucide-react";
import "../Styles/Buyers/Navbar.css";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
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
                            <NavLink to="/" end className={({ isActive }) => `navbar-link ${isActive ? "navbar-link-active" : ""}`}>
                                Home
                            </NavLink>

                            <NavLink to="/products" className={({ isActive }) => `navbar-link ${isActive ? "navbar-link-active" : ""}`}>
                                Products
                            </NavLink>

                            <NavLink to="/who-we-serve" className={({ isActive }) => `navbar-link ${isActive ? "navbar-link-active" : ""}`}>
                                Who We Serve
                            </NavLink>

                            <NavLink to="/aboutus" className={({ isActive }) => `navbar-link ${isActive ? "navbar-link-active" : ""}`}>
                                About Us
                            </NavLink>

                            <NavLink to="/faqs" className={({ isActive }) => `navbar-link ${isActive ? "navbar-link-active" : ""}`}>
                                FAQ
                            </NavLink>
                        </div>

                        <div className="navbar-actions">
                            <Link to="/signup" className="navbar-seller-btn">
                                <Store size={17} />
                                Become a Seller
                                <ArrowUpRight size={15} />
                            </Link>

                            <Link to="/joinus" className="navbar-signin">
                                Sign Up
                            </Link>

                            <Link to="/loginas" className="navbar-signin">
                                Login
                            </Link>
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
    );
}

export default Navbar;
