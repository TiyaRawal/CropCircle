
import React, { useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Sprout,
  ShoppingBasket,
  ArrowUpRight,
  Check,
  Leaf
} from "lucide-react"
import "../Styles/Buyers/JoinUs.css"

const JoinUs = () => {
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
    <main className="joinus-page">
      <section className="joinus-heading">
        <span className="joinus-overline" data-aos="fade-down">
          <Leaf size={14} /> YOUR CROP CIRCLE JOURNEY
        </span>

        <h1 data-aos="zoom-in" data-aos-delay="100">
          Choose How You <span>Join Us</span>
        </h1>

        <p data-aos="fade-up" data-aos-delay="200">
          Growing fresh connections starts with you.
        </p>
      </section>

      <section className="joinus-options">
        <article className="joinus-card farmer-card" data-aos="fade-right" data-aos-delay="150">
          <div className="joinus-visual farmer-visual">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=90"
              alt="Green agricultural fields"
            />
            <div className="joinus-image-shade"></div>
            <span className="joinus-image-label">FOR GROWERS</span>
            <div className="joinus-image-icon">
              <Sprout size={23} />
            </div>
          </div>

          <div className="joinus-card-content">
            <span className="joinus-card-kicker">GROW WITH US</span>

            <h2>Join as a Farmer</h2>

            <p>
              Bring your harvest to local businesses and find new
              opportunities for your farm.
            </p>

            <div className="joinus-benefits">
              <span><Check /> Sell your fresh produce</span>
              <span><Check /> Connect with nearby buyers</span>
            </div>

            <Link to="/signup" className="joinus-card-button farmer-button">
              Create Farmer Account <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>

        <article className="joinus-card buyer-card" data-aos="fade-left" data-aos-delay="250">
          <div className="joinus-visual buyer-visual">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=90"
              alt="Fresh colourful vegetables at a market"
            />
            <div className="joinus-image-shade"></div>
            <span className="joinus-image-label">FOR BUSINESSES</span>
            <div className="joinus-image-icon">
              <ShoppingBasket size={23} />
            </div>
          </div>

          <div className="joinus-card-content">
            <span className="joinus-card-kicker">SOURCE FRESH</span>

            <h2>Join as a Buyer</h2>

            <p>
              Discover local farms and source fresh produce for your
              restaurant or business.
            </p>

            <div className="joinus-benefits">
              <span><Check /> Explore nearby farms</span>
              <span><Check /> Reserve fresh produce</span>
            </div>

            <Link to="/buyersignup" className="joinus-card-button buyer-button">
              Create Buyer Account <ArrowUpRight size={18} />
            </Link>
          </div>
        </article>
      </section>

      <div className="joinus-login-note" data-aos="fade-up" data-aos-delay="300">
        Already have an account?
        <Link to="/login"> Login here</Link>
      </div>
    </main>
  )
}

export default JoinUs
