import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowUp, Leaf, MapPin, Sprout } from "lucide-react";
import "../Styles/Buyers/Footer.css";

function Footer() {
  useEffect(() => {
    const footer = document.querySelector(".crop-footer");
    if (!footer) return;

    const revealAll = () => {
      footer.querySelectorAll("[data-aos]").forEach((item) => item.classList.add("aos-animate"));
    };

    if (window.AOS?.init) {
      window.AOS.init({ once: true, duration: 850, easing: "ease-out-cubic", offset: 35 });
      window.AOS.refreshHard?.();
    } else {
      revealAll();
    }

    const fallbackTimer = window.setTimeout(revealAll, 1400);
    return () => window.clearTimeout(fallbackTimer);
  }, []);

  const year = new Date().getFullYear();

  const mainLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/aboutus" },
    { label: "Who We Serve", to: "/who-we-serve" },
    { label: "Products", to: "/products" },
    { label: "FAQs", to: "/faqs" }
  ];

  return (
    <footer className="crop-footer">
      <div className="footer-main container">
        <div className="footer-brand-area" data-aos="fade-right">
          <Link to="/" className="footer-logo-link" aria-label="CropCircle home">
            <img
              src="/logo.png"
              alt="CropCircle"
              className="footer-logo-image"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.nextElementSibling.style.display = "inline-flex";
              }}
            />
            <span className="footer-logo-fallback"><Sprout size={27} /> CropCircle</span>
          </Link>
          <p className="footer-tagline">Fresh from local farms, closer to your table.</p>
          <p className="footer-description">
            Connecting local growers and food businesses through a simpler way to discover, reserve and share fresh produce.
          </p>
          <span className="footer-location"><MapPin size={15} /> Growing local connections</span>
        </div>

        <nav className="footer-nav-group" aria-label="Explore CropCircle" data-aos="fade-up" data-aos-delay="100">
          <h3>Explore</h3>
          {mainLinks.map((item, index) => (
            <Link to={item.to} key={item.label} style={{ "--link-order": index }}>
              {item.label}<ArrowUpRight size={14} />
            </Link>
          ))}
        </nav>

        <nav className="footer-nav-group footer-join-group" aria-label="Join CropCircle" data-aos="fade-up" data-aos-delay="220">
          <h3>Join CropCircle</h3>
          <Link to="/signup?role=farmer">Join as Seller<ArrowUpRight size={14} /></Link>
          <Link to="/signup?role=buyer">Join as Buyer<ArrowUpRight size={14} /></Link>
          <Link to="/login">Login<ArrowUpRight size={14} /></Link>
          <p className="footer-join-note"><Leaf size={15} /> Better connections. Fresher possibilities.</p>
        </nav>
      </div>

      <div className="footer-bottom-line">
        <div className="container footer-bottom-content">
          <p>© {year} CropCircle. All rights reserved.</p>
          <span>Rooted in community, grown for everyone.</span>
          <button type="button" className="footer-top-button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
