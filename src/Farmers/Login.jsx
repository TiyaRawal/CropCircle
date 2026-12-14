
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    Sprout,
    Leaf,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    CheckCircle2
} from "lucide-react";

import "../Styles/Farmers/Login.css";

const FarmerLogin = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({
                duration: 850,
                once: true,
                offset: 50,
                easing: "ease-out-cubic"
            });
        }
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const email = formData.get("email");
        const password = formData.get("password");

        const farmerData = {
            email,
            password
        };

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:5000/farmers/login",
                farmerData
            );

            if (response.data.success) {
                localStorage.setItem("farmerToken", response.data.token);
                localStorage.setItem(
                    "farmerData",
                    JSON.stringify(response.data.farmer)
                );

                alert(response.data.message);
                navigate("/farmerdashboard");
            }

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="farmer-login-page">
            <div className="farmer-login-container row g-0">

                <div className="login-left col-12 col-lg-5">
                    <div className="login-brand" data-aos="fade-down">
                        <div className="login-brand-icon">
                            <Sprout size={25} />
                        </div>
                        <span>CropCircle</span>
                    </div>

                    <div className="login-left-content">
                        <span
                            className="login-eyebrow"
                            data-aos="fade-right"
                            data-aos-delay="100"
                        >
                            <Leaf size={15} />
                            WELCOME BACK
                        </span>

                        <h1 data-aos="fade-up" data-aos-delay="200">
                            Your farm.
                            <br />
                            Your community.
                            <br />
                            <span>Your growth.</span>
                        </h1>

                        <p data-aos="fade-up" data-aos-delay="300">
                            Your farming journey continues here. Connect with
                            local buyers, manage your produce, and grow your
                            business with CropCircle.
                        </p>

                        <div className="login-benefits">
                            <div data-aos="fade-right" data-aos-delay="400">
                                <CheckCircle2 size={19} />
                                <span>Manage your farm in one place</span>
                            </div>

                            <div data-aos="fade-right" data-aos-delay="500">
                                <CheckCircle2 size={19} />
                                <span>Stay connected with buyers</span>
                            </div>

                            <div data-aos="fade-right" data-aos-delay="600">
                                <CheckCircle2 size={19} />
                                <span>Keep growing with CropCircle</span>
                            </div>
                        </div>
                    </div>

                    <div
                        className="login-left-footer"
                        data-aos="fade-up"
                        data-aos-delay="700"
                    >
                        Fresh from farms, closer to you.
                    </div>
                </div>

                <div className="login-right col-12 col-lg-7">
                    <div className="login-form-heading" data-aos="fade-down">
                        <span className="login-form-tag">
                            FARMER LOGIN
                        </span>

                        <h2>Welcome back!</h2>

                        <p>
                            Login to continue your CropCircle journey.
                        </p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div
                            className="login-input-group"
                            data-aos="fade-up"
                            data-aos-delay="150"
                        >
                            <label>
                                Email Address <span>*</span>
                            </label>

                            <div className="login-input-wrapper">
                                <Mail size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div
                            className="login-input-group"
                            data-aos="fade-up"
                            data-aos-delay="250"
                        >
                            <label>
                                Password <span>*</span>
                            </label>

                            <div className="login-input-wrapper">
                                <LockKeyhole size={18} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />

                                {showPassword ? (
                                    <EyeOff
                                        className="login-eye-icon"
                                        size={18}
                                        onClick={() => setShowPassword(false)}
                                        style={{ cursor: "pointer" }}
                                    />
                                ) : (
                                    <Eye
                                        className="login-eye-icon"
                                        size={18}
                                        onClick={() => setShowPassword(true)}
                                        style={{ cursor: "pointer" }}
                                    />
                                )}
                            </div>
                        </div>

                        <div
                            className="login-options"
                            data-aos="fade-up"
                            data-aos-delay="300"
                        >
                            <label className="login-remember">
                                <input type="checkbox" name="rememberMe" />
                                <span>Remember me</span>
                            </label>

                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="login-submit-button"
                            data-aos="fade-up"
                            data-aos-delay="400"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login to Your Account"}
                            <ArrowRight size={19} />
                        </button>
                    </form>

                    <div
                        className="login-signup-link"
                        data-aos="fade-up"
                        data-aos-delay="450"
                    >
                        Don't have an account?
                        <Link to="/signup"> Create Account</Link>
                    </div>

                    <div
                        className="login-bottom-note"
                        data-aos="fade-up"
                        data-aos-delay="500"
                    >
                        Growing together, one harvest at a time.
                    </div>
                </div>

            </div>
        </div>
    );
};

export default FarmerLogin;
