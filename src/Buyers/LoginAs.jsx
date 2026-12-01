
import React, { useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Sprout,
  ShoppingBasket,
  ArrowUpRight,
  Check,
  Leaf,
  LockKeyhole
} from "lucide-react"
import "../Styles/Buyers/LoginAs.css"

const LoginAs = () => {
  useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        duration: 900,
        once: true,
        offset: 45,
        easing: "ease-out-cubic"
      })
      window.AOS.refresh()
    }
  }, [])

  return (
    <main className="loginas-page">
      <section className="loginas-heading">
        <span className="loginas-overline" data-aos="fade-down">
          <Leaf size={14} /> WELCOME BACK TO CROPCIRCLE
        </span>

        <h1 data-aos="zoom-in" data-aos-delay="100">
          Login to Your <span>Account</span>
        </h1>

        <p data-aos="fade-up" data-aos-delay="200">
          Your farm and fresh connections are just a step away.
        </p>
      </section>

      <section className="loginas-options">
        <article
          className="loginas-card loginas-farmer-card"
          data-aos="fade-right"
          data-aos-delay="150"
        >
          <div className="loginas-visual loginas-farmer-visual">
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=90"
              alt="Farmer working with fresh crops"
            />
            <div className="loginas-image-shade"></div>
            <span className="loginas-image-label">FARMER LOGIN</span>
            <div className="loginas-image-icon">
              <Sprout size={23} />
            </div>
          </div>

          <div className="loginas-card-content">
            <span className="loginas-card-kicker">YOUR FARM DASHBOARD</span>

            <h2>Login as a Farmer</h2>

            <p>
              Manage your produce, keep track of reservations and stay
              connected with your buyers.
            </p>

            <div className="loginas-benefits">
              <span><Check /> Manage your listings</span>
              <span><Check /> Track buyer orders</span>
            </div>

            <Link to="/login" className="loginas-card-button loginas-farmer-button">
              Continue as Farmer <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>

        <article
          className="loginas-card loginas-buyer-card"
          data-aos="fade-left"
          data-aos-delay="250"
        >
          <div className="loginas-visual loginas-buyer-visual">
            <img
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=90"
              alt="Restaurant kitchen preparing fresh food"
            />
            <div className="loginas-image-shade"></div>
            <span className="loginas-image-label">BUYER LOGIN</span>
            <div className="loginas-image-icon">
              <ShoppingBasket size={23} />
            </div>
          </div>

          <div className="loginas-card-content">
            <span className="loginas-card-kicker">YOUR BUYING SPACE</span>

            <h2>Login as a Buyer</h2>

            <p>
              Explore nearby farms, manage your produce reservations
              and stay in touch with farmers.
            </p>

            <div className="loginas-benefits">
              <span><Check /> Discover local produce</span>
              <span><Check /> Manage your reservations</span>
            </div>

            <Link to="/buyerlogin" className="loginas-card-button loginas-buyer-button">
              Continue as Buyer <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>
      </section>

      <div className="loginas-signup-note" data-aos="fade-up" data-aos-delay="350">
        New to CropCircle?
        <Link to="/joinus"> Create an account</Link>
      </div>

      <div className="loginas-security-note" data-aos="fade-up" data-aos-delay="400">
        <LockKeyhole size={14} />
        Your account and information stay secure.
      </div>
    </main>
  )
}

export default LoginAs
