
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sprout,
  UserRound,
  Store,
  Mail,
  Phone,
  MapPin,
  LockKeyhole,
  Eye,
  ArrowRight,
  Leaf,
  CheckCircle2
} from "lucide-react";
import "../styles/Farmers/Signup.css";

const FarmerSignup = () => {
  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 850,
        once: true,
        offset: 50,
        easing: "ease-out-cubic",
      });
    }
  }, []);

  return (
    <div className="farmer-signup-page">
      <div className="farmer-signup-container row g-0">

        <div className="signup-left col-12 col-lg-5">
          <div className="signup-brand" data-aos="fade-down">
            <div className="signup-brand-icon">
              <Sprout size={25} />
            </div>
            <span>CropCircle</span>
          </div>

          <div className="signup-left-content">
            <span
              className="signup-eyebrow"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              <Leaf size={15} />
              GROW WITH US
            </span>

            <h1 data-aos="fade-up" data-aos-delay="200">
              Your farm.
              <br />
              Your journey.
              <br />
              <span>Your marketplace.</span>
            </h1>

            <p data-aos="fade-up" data-aos-delay="300">
              Bring your fresh produce closer to buyers. Connect with businesses
              and grow your farming journey with CropCircle.
            </p>

            <div className="signup-benefits">
              <div data-aos="fade-right" data-aos-delay="400">
                <CheckCircle2 size={19} />
                <span>Reach more local buyers</span>
              </div>

              <div data-aos="fade-right" data-aos-delay="500">
                <CheckCircle2 size={19} />
                <span>Manage your farm listings</span>
              </div>

              <div data-aos="fade-right" data-aos-delay="600">
                <CheckCircle2 size={19} />
                <span>Connect directly with buyers</span>
              </div>
            </div>
          </div>

          <div
            className="signup-left-footer"
            data-aos="fade-up"
            data-aos-delay="700"
          >
            Fresh from farms, closer to you.
          </div>
        </div>

        <div className="signup-right col-12 col-lg-7">
          <div className="signup-form-heading" data-aos="fade-down">
            <span className="signup-form-tag">FARMER REGISTRATION</span>
            <h2>Create your account</h2>
            <p>Start your journey with the CropCircle community.</p>
          </div>

          <form>
            <div
              className="signup-input-group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <label>
                Full Name <span>*</span>
              </label>

              <div className="signup-input-wrapper">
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

            <div
              className="signup-input-group"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <label>
                Farm Name <span>*</span>
              </label>

              <div className="signup-input-wrapper">
                <Store size={18} />
                <input
                  type="text"
                  name="farmName"
                  placeholder="Enter your farm name"
                  required
                />
              </div>
            </div>

            <div className="row g-3" data-aos="fade-up" data-aos-delay="200">
              <div className="col-12 col-md-6">
                <div className="signup-input-group">
                  <label>
                    Email Address <span>*</span>
                  </label>

                  <div className="signup-input-wrapper">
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
                <div className="signup-input-group">
                  <label>
                    Mobile Number <span>*</span>
                  </label>

                  <div className="signup-input-wrapper">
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
                <div className="signup-input-group">
                  <label>
                    City <span>*</span>
                  </label>

                  <div className="signup-input-wrapper">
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
                <div className="signup-input-group">
                  <label>
                    State <span>*</span>
                  </label>

                  <div className="signup-input-wrapper">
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
                <div className="signup-input-group">
                  <label>
                    Password <span>*</span>
                  </label>

                  <div className="signup-input-wrapper">
                    <LockKeyhole size={18} />
                    <input
                      type="password"
                      name="password"
                      placeholder="Minimum 8 characters"
                      minLength="8"
                      autoComplete="new-password"
                      required
                    />
                    <Eye className="signup-eye-icon" size={18} />
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="signup-input-group">
                  <label>
                    Confirm Password <span>*</span>
                  </label>

                  <div className="signup-input-wrapper">
                    <LockKeyhole size={18} />
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Re-enter password"
                      minLength="8"
                      autoComplete="new-password"
                      required
                    />
                    <Eye className="signup-eye-icon" size={18} />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="signup-terms"
              data-aos="fade-up"
              data-aos-delay="350"
            >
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
              type="button"
              className="signup-submit-button"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Create Farmer Account
              <ArrowRight size={19} />
            </button>
          </form>

          <div
            className="signup-login-link"
            data-aos="fade-up"
            data-aos-delay="450"
          >
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

          <div
            className="signup-bottom-note"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            By joining CropCircle, you're growing a better connection between
            farms and buyers.
          </div>
        </div>

      </div>
    </div>
  );
};

export default FarmerSignup;
