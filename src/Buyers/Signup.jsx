
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
    UserRound,
    Building2,
    Mail,
    Phone,
    MapPin,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    ShoppingBasket,
    CheckCircle2,
    Leaf
} from "lucide-react";

import "../Styles/Buyers/Signup.css";

const BuyerSignup = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({
                duration: 850,
                once: true,
                offset: 45,
                easing: "ease-out-cubic"
            });
        }
    }, []);

    const handleSignup = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const fullName = formData.get("fullName");
        const businessName = formData.get("businessName");
        const email = formData.get("email");
        const mobileNumber = formData.get("mobileNumber");
        const city = formData.get("city");
        const state = formData.get("state");
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match.");
            return;
        }

        if (password.length < 8) {
            alert("Password must be at least 8 characters long.");
            return;
        }

        const buyerData = {
            fullName,
            businessName,
            email,
            mobileNumber,
            city,
            state,
            password
        };

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:5000/buyers/signup",
                buyerData
            );

            if (response.data.success) {
                alert(response.data.message);
                e.target.reset();
                navigate("/buyerlogin");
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
        <div className="buyer-signup-page">
            <div className="buyer-signup-container row g-0">

                <div className="buyer-signup-left col-12 col-lg-5">
                    <div className="buyer-signup-brand" data-aos="fade-down">
                        <div className="buyer-brand-icon">
                            <ShoppingBasket size={25} />
                        </div>
                        <span>CropCircle</span>
                    </div>

                    <div className="buyer-signup-left-content">
                        <span className="buyer-signup-eyebrow" data-aos="fade-right" data-aos-delay="100">
                            <Leaf size={15} />
                            SOURCE FRESH
                        </span>

                        <h1 data-aos="fade-up" data-aos-delay="200">
                            Fresh choices.
                            <br />
                            Better business.
                            <br />
                            <span>Closer to farms.</span>
                        </h1>

                        <p data-aos="fade-up" data-aos-delay="300">
                            Discover fresh harvests from nearby farms. Connect directly
                            with local growers and source quality produce for your
                            restaurant or business.
                        </p>

                        <div className="buyer-signup-benefits">
                            <div data-aos="fade-right" data-aos-delay="400">
                                <CheckCircle2 size={19} />
                                <span>Discover nearby farms</span>
                            </div>

                            <div data-aos="fade-right" data-aos-delay="500">
                                <CheckCircle2 size={19} />
                                <span>Reserve fresh produce easily</span>
                            </div>

                            <div data-aos="fade-right" data-aos-delay="600">
                                <CheckCircle2 size={19} />
                                <span>Manage your orders in one place</span>
                            </div>
                        </div>
                    </div>

                    <div className="buyer-signup-left-footer" data-aos="fade-up" data-aos-delay="700">
                        Good food begins with good connections.
                    </div>
                </div>

                <div className="buyer-signup-right col-12 col-lg-7">
                    <div className="buyer-form-heading" data-aos="fade-down">
                        <span className="buyer-form-tag">BUYER REGISTRATION</span>
                        <h2>Create your account</h2>
                        <p>Join CropCircle and bring fresh farm produce to your business.</p>
                    </div>

                    <form className="buyer-registration-form" onSubmit={handleSignup}>
                        <div className="buyer-input-group" data-aos="fade-up" data-aos-delay="100">
                            <label>
                                Full Name <span>*</span>
                            </label>
                            <div className="buyer-input-wrapper">
                                <UserRound size={18} />
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="buyer-input-group" data-aos="fade-up" data-aos-delay="150">
                            <label>
                                Business Name <span>*</span>
                            </label>
                            <div className="buyer-input-wrapper">
                                <Building2 size={18} />
                                <input
                                    type="text"
                                    name="businessName"
                                    placeholder="Restaurant or business name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="row g-3" data-aos="fade-up" data-aos-delay="200">
                            <div className="col-12 col-md-6">
                                <div className="buyer-input-group">
                                    <label>
                                        Email Address <span>*</span>
                                    </label>
                                    <div className="buyer-input-wrapper">
                                        <Mail size={18} />
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email address"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-md-6">
                                <div className="buyer-input-group">
                                    <label>
                                        Mobile Number <span>*</span>
                                    </label>
                                    <div className="buyer-input-wrapper">
                                        <Phone size={18} />
                                        <input
                                            type="tel"
                                            name="mobileNumber"
                                            placeholder="10-digit number"
                                            maxLength="10"
                                            pattern="[0-9]{10}"
                                            autoComplete="tel"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row g-3" data-aos="fade-up" data-aos-delay="250">
                            <div className="col-12 col-md-6">
                                <div className="buyer-input-group">
                                    <label>
                                        City <span>*</span>
                                    </label>
                                    <div className="buyer-input-wrapper">
                                        <MapPin size={18} />
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="Enter your city"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-md-6">
                                <div className="buyer-input-group">
                                    <label>
                                        State <span>*</span>
                                    </label>
                                    <div className="buyer-input-wrapper">
                                        <MapPin size={18} />
                                        <input
                                            type="text"
                                            name="state"
                                            placeholder="Enter your state"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row g-3" data-aos="fade-up" data-aos-delay="300">
                            <div className="col-12 col-md-6">
                                <div className="buyer-input-group">
                                    <label>
                                        Password <span>*</span>
                                    </label>
                                    <div className="buyer-input-wrapper">
                                        <LockKeyhole size={18} />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            placeholder="Minimum 8 characters"
                                            minLength="8"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="buyer-password-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label="Toggle password visibility"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-md-6">
                                <div className="buyer-input-group">
                                    <label>
                                        Confirm Password <span>*</span>
                                    </label>
                                    <div className="buyer-input-wrapper">
                                        <LockKeyhole size={18} />
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            placeholder="Re-enter password"
                                            minLength="8"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="buyer-password-toggle"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            aria-label="Toggle confirm password visibility"
                                        >
                                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="buyer-signup-terms" data-aos="fade-up" data-aos-delay="350">
                            <label>
                                <input type="checkbox" name="terms" required />
                                <span>
                                    I agree to the
                                    <a href="/terms"> Terms & Conditions</a>
                                    and
                                    <a href="/privacy"> Privacy Policy</a>.
                                </span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="buyer-signup-submit"
                            data-aos="fade-up"
                            data-aos-delay="400"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create Buyer Account"}
                            <ArrowRight size={19} />
                        </button>
                    </form>

                    <div className="buyer-signup-login" data-aos="fade-up" data-aos-delay="450">
                        Already have an account?
                        <Link to="/buyerlogin"> Login</Link>
                    </div>

                    <div className="buyer-security-note" data-aos="fade-up" data-aos-delay="500">
                        <LockKeyhole size={14} />
                        Your information is secure
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BuyerSignup;
