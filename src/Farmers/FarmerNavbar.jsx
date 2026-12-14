
import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    Menu,
    X,
    MessageCircle,
    Bell,
    UserRound,
    LayoutDashboard,
    Package,
    Plus,
    ShoppingBag,
    LogOut,
    Sprout
} from "lucide-react";
import "../Styles/Farmers/FarmerNavbar.css";

function FarmerNavbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Overview", path: "/farmer/dashboard", icon: LayoutDashboard },
        { name: "My Products", path: "/farmer/products", icon: Package },
        { name: "Add Product", path: "/farmer/add-product", icon: Plus },
        { name: "Orders", path: "/farmer/orders", icon: ShoppingBag }
    ];

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <div className="farmer-top-strip">
                <div className="farmer-top-inner">
                    <span>🌱 Your farm, your harvest, your growth.</span>
                    <span>Growing local. Supporting farmers.</span>
                </div>
            </div>

            <header className={`farmer-navbar-header ${isScrolled ? "farmer-navbar-scrolled" : ""}`}>
                <div className="farmer-navbar-container">

                    <div className="farmer-navbar-main">

                        <Link to="/farmer/dashboard" className="farmer-navbar-brand" onClick={closeMenu}>
                            <img src="/cropcircle-logo.svg" alt="CropCircle" />
                        </Link>

                        <div className="farmer-navbar-welcome">
                            <span>
                                <Sprout size={13} />
                                WELCOME BACK
                            </span>
                            <strong>Green Valley Farm</strong>
                        </div>

                        <div className="farmer-navbar-actions">

                            <Link
                                to="/farmer/messages"
                                className="farmer-navbar-icon"
                                aria-label="Messages"
                            >
                                <MessageCircle size={18} />
                            </Link>

                            <button className="farmer-navbar-icon" aria-label="Notifications">
                                <Bell size={18} />
                                <span className="farmer-notification-dot"></span>
                            </button>

                            <Link
                                to="/farmer/profile"
                                className="farmer-navbar-icon"
                                aria-label="My Profile"
                            >
                                <UserRound size={18} />
                            </Link>

                            <button
                                className="farmer-menu-toggle"
                                onClick={() => setMenuOpen(!menuOpen)}
                                aria-label="Toggle navigation"
                            >
                                {menuOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>

                        </div>
                    </div>

                    <div className={`farmer-navbar-bottom ${menuOpen ? "farmer-menu-open" : ""}`}>

                        <nav className="farmer-navbar-links">
                            {navItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.name}
                                        to={item.path}
                                        end={item.path === "/farmer/dashboard"}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            `farmer-navbar-link ${isActive ? "farmer-link-active" : ""}`
                                        }
                                    >
                                        <Icon size={16} />
                                        <span>{item.name}</span>
                                    </NavLink>
                                );
                            })}

                            <Link to="/farmer/messages" className="farmer-mobile-message" onClick={closeMenu}>
                                <MessageCircle size={16} />
                                Messages
                            </Link>

                            <Link to="/farmer/profile" className="farmer-mobile-profile" onClick={closeMenu}>
                                <UserRound size={16} />
                                My Profile
                            </Link>

                            <button className="farmer-mobile-logout">
                                <LogOut size={16} />
                                Logout
                            </button>
                        </nav>

                        <button className="farmer-navbar-logout">
                            <LogOut size={15} />
                            Logout
                        </button>

                    </div>
                </div>
            </header>
        </>
    );
}

export default FarmerNavbar;
