
import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import cookie from "js-cookie"
import {
  ShoppingBasket,
  Leaf,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2
} from "lucide-react"
import "../Styles/Buyers/Login.css"

const BuyerLogin = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 850,
        once: true,
        offset: 45,
        easing: "ease-out-cubic"
      })
      window.AOS.refresh()
    }
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()

    if (loading) return

    setLoading(true)

    let formData = new FormData(e.currentTarget)

    let buyerData = {
      email: formData.get("email"),
      password: formData.get("password")
    }

    try {
      let response = await axios.post(
        "http://localhost:5000/buyers/login",
        buyerData
      )

      if (response.data.success) {
        cookie.set("buyerToken", response.data.token)

        localStorage.setItem(
          "buyerData",
          JSON.stringify(response.data.buyer)
        )

        window.dispatchEvent(new Event("authChange"))

        alert(response.data.message)

        navigate("/")
      }

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="buyer-login-page">
      <div className="buyer-login-container row g-0">

        <section className="buyer-login-left col-12 col-lg-5">
          <div className="buyer-login-brand" data-aos="fade-down">
            <div className="buyer-login-brand-icon">
              <ShoppingBasket size={25} />
            </div>
            <span>CropCircle</span>
          </div>

          <div className="buyer-login-left-content">
            <span className="buyer-login-eyebrow" data-aos="fade-right" data-aos-delay="100">
              <Leaf size={15} />
              GOOD TO HAVE YOU BACK
            </span>

            <h1 data-aos="fade-up" data-aos-delay="200">
              Fresh choices.
              <br />
              Local farms.
              <br />
              <span>Better business.</span>
            </h1>

            <p data-aos="fade-up" data-aos-delay="300">
              Your next fresh harvest is just around the corner. Discover
              nearby farms, reserve quality produce and keep your business
              connected with local growers.
            </p>

            <div className="buyer-login-benefits">
              <div data-aos="fade-right" data-aos-delay="400">
                <CheckCircle2 size={19} />
                <span>Discover farms around your location</span>
              </div>

              <div data-aos="fade-right" data-aos-delay="500">
                <CheckCircle2 size={19} />
                <span>Reserve fresh produce with ease</span>
              </div>

              <div data-aos="fade-right" data-aos-delay="600">
                <CheckCircle2 size={19} />
                <span>Keep track of your orders</span>
              </div>
            </div>
          </div>

          <div className="buyer-login-left-footer" data-aos="fade-up" data-aos-delay="700">
            From local growers to your business, made simple.
          </div>
        </section>

        <section className="buyer-login-right col-12 col-lg-7">
          <div className="buyer-login-form-heading" data-aos="fade-down">
            <span className="buyer-login-form-tag">
              BUYER LOGIN
            </span>

            <h2>Welcome back!</h2>

            <p>
              Sign in to discover fresh produce from farms near you.
            </p>
          </div>

          <form className="buyer-login-form" onSubmit={handleLogin}>
            <div className="buyer-login-input-group" data-aos="fade-up" data-aos-delay="150">
              <label>
                Email Address <span>*</span>
              </label>

              <div className="buyer-login-input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your business email"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="buyer-login-input-group" data-aos="fade-up" data-aos-delay="250">
              <label>
                Password <span>*</span>
              </label>

              <div className="buyer-login-input-wrapper">
                <LockKeyhole size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="buyer-login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="buyer-login-options" data-aos="fade-up" data-aos-delay="300">
              <label className="buyer-login-remember">
                <input type="checkbox" name="rememberMe" />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="buyer-login-submit"
              data-aos="fade-up"
              data-aos-delay="400"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Your Account"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="buyer-login-signup" data-aos="fade-up" data-aos-delay="450">
            New to CropCircle?
            <Link to="/buyersignup"> Create Buyer Account</Link>
          </div>

          <div className="buyer-login-switch" data-aos="fade-up" data-aos-delay="500">
            <span>Are you a farmer?</span>
            <Link to="/login"> Login as Farmer</Link>
          </div>

          <div className="buyer-login-security" data-aos="fade-up" data-aos-delay="550">
            <LockKeyhole size={14} />
            Your information is secure
          </div>
        </section>

      </div>
    </main>
  )
}

export default BuyerLogin
