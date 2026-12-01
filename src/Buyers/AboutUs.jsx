import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Sprout, ShoppingBasket, Handshake,
  Heart, Quote, Store, MapPin, PackageCheck
} from "lucide-react";
import "../Styles/Buyers/AboutUs.css";

const photos = {
  // Warm, colourful market and food imagery keeps the hero background from looking like a green field.
  heroBackground: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=2200&q=90",
  heroMarket: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=90",
  heroGrower: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=90",
  heroField: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=90",
  heroFruit: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=90",
  heroHarvest: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=1000&q=90",
  heroFarmShop: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1000&q=90",
  story: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=90",
  storyDetail: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=88",
  values: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=88",
  valueLocal: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=700&q=88",
  valueTrust: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=700&q=88",
  valueCare: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=700&q=88",
  harvest: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=88",
  farmer: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=90",
  buyer: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=90",
  flowMarket: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1000&q=90",
  howHeading: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=90"
};

const values = [
  { icon: Sprout, title: "Rooted in local", text: "We make nearby harvests easier to discover, so local produce can find local tables.", tone: "sage", image: photos.valueLocal },
  { icon: Handshake, title: "Built on trust", text: "Clear listings, honest availability and direct conversations keep every connection meaningful.", tone: "peach", image: photos.valueTrust },
  { icon: Heart, title: "Care at every step", text: "From the first listing to the final handover, every part of the journey deserves care.", tone: "yellow", image: photos.valueCare }
];

function AboutUs() {
  useEffect(() => {
    const page = document.querySelector(".about-page");
    if (!page) return;

    // Keep the page visible if an external image fails, without changing its layout.
    const fallback = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85";
    const images = Array.from(page.querySelectorAll("img"));
    const imageErrorHandlers = [];
    images.forEach((img) => {
      const handleImageError = () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "true";
        img.src = fallback;
      };
      img.addEventListener("error", handleImageError);
      imageErrorHandlers.push([img, handleImageError]);
      if (img.complete && img.naturalWidth === 0) handleImageError();
    });

    // Initialise AOS on this route (refresh alone does not initialise AOS).
    // If the CDN is unavailable, reveal all content instead of leaving it hidden.
    let attempts = 0;
    let cancelled = false;
    let refreshFrame = 0;
    const startAOS = () => {
      if (cancelled) return;
      if (window.AOS && typeof window.AOS.init === "function") {
        try {
          window.AOS.init({
            once: false,
            mirror: true,
            duration: 850,
            easing: "ease-out-cubic",
            offset: 75,
            anchorPlacement: "top-bottom"
          });
          if (typeof window.AOS.refreshHard === "function") window.AOS.refreshHard();
          refreshFrame = requestAnimationFrame(() => {
            if (window.AOS && typeof window.AOS.refresh === "function") window.AOS.refresh();
          });
        } catch (error) {
          page.querySelectorAll("[data-aos]").forEach((element) => element.classList.add("aos-animate"));
        }
      } else if (attempts < 45) {
        attempts += 1;
        refreshFrame = requestAnimationFrame(startAOS);
      } else {
        page.querySelectorAll("[data-aos]").forEach((element) => element.classList.add("aos-animate"));
      }
    };
    refreshFrame = requestAnimationFrame(startAOS);

    const refreshAfterImages = () => {
      if (window.AOS && typeof window.AOS.refreshHard === "function") window.AOS.refreshHard();
    };
    images.forEach((img) => img.addEventListener("load", refreshAfterImages));

    return () => {
      cancelled = true;
      cancelAnimationFrame(refreshFrame);
      imageErrorHandlers.forEach(([img, handler]) => img.removeEventListener("error", handler));
      images.forEach((img) => img.removeEventListener("load", refreshAfterImages));
    };
  }, []);

  return (
    <main className="about-page">
      <section className="about-hero ">
        <div className="about-hero-background" style={{ backgroundImage: `url(${photos.heroBackground})` }} />
        <div className="about-hero-texture" />
        <div className="about-hero-inner container">
          <nav className="products-breadcrumb about-breadcrumb" aria-label="Breadcrumb" data-aos="fade-down" data-aos-duration="500">
            <Link to="/">Home</Link><span>/</span><span className="products-breadcrumb-current">About Us</span>
          </nav>
          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <span className="about-hero-kicker"><i /> THE STORY BEHIND CROPCIRCLE</span>
              <h1 data-aos="fade-up" data-aos-delay="100" data-aos-duration="1000">Closer to the <em>people</em><br />behind every harvest.</h1>
              <p data-aos="fade-up-right" data-aos-delay="220" data-aos-duration="900">Bringing farmers and food businesses together, so fresh local produce can find its way to the people who value it.</p>
              <Link to="/products" className="about-hero-link" data-aos="zoom-in-up" data-aos-delay="340">Explore local produce <ArrowRight size={17} /></Link>
              <div className="about-hero-note" data-aos="fade-up-left" data-aos-delay="450"><span className="about-note-mark"><Sprout size={17} /></span><span>GROWN WITH CARE <b>·</b> SHARED WITH PURPOSE</span></div>
            </div>
            <div className="about-hero-collage" aria-hidden="true">
              <div className="about-collage-image collage-left-top"><img src={photos.heroMarket} alt="" /></div>
              <div className="about-collage-image collage-left-middle"><img src={photos.heroGrower} alt="" /></div>
              <div className="about-collage-image collage-left-bottom"><img src={photos.heroField} alt="" /></div>
              <div className="about-collage-image collage-right-top"><img src={photos.heroFruit} alt="" /></div>
              <div className="about-collage-image collage-right-middle"><img src={photos.heroHarvest} alt="" /></div>
              <div className="about-collage-image collage-right-bottom"><img src={photos.heroFarmShop} alt="" /></div>
            </div>
          </div>
        </div>
        <span className="about-hero-bottom-line" />
      </section>

      <section className="about-story about-section" id="our-story" data-aos="fade-up" data-aos-duration="850">
        <div className="about-story-layout">
          <div className="about-story-visual" data-aos="fade-right" data-aos-duration="1000">
            <div className="about-story-image-main" data-aos="zoom-in-up" data-aos-delay="100"><img src={photos.story} alt="A colourful farmers market display of fresh seasonal vegetables" /></div>
            <div className="about-story-image-small" data-aos="flip-up" data-aos-delay="250"><img src={photos.storyDetail} alt="A chef preparing fresh seasonal greens for a farm-to-table meal" /></div>
            <span className="about-story-stamp"><Sprout size={19} /><span>LOCAL<br />BY NATURE</span></span>
          </div>
          <div className="about-story-copy" data-aos="fade-left" data-aos-duration="950">
            <span className="about-eyebrow" data-aos="fade-down">OUR STORY</span>
            <h2 data-aos="fade-up" data-aos-delay="100">A better connection starts <em>at the source.</em></h2>
            <p className="about-story-lead" data-aos="fade-up-right" data-aos-delay="180">Behind every fresh ingredient is a grower, a season, patience and a whole lot of work.</p>
            <p data-aos="fade-up" data-aos-delay="260">Finding the right produce or the right buyer can still feel complicated. Farmers need a simple way to show what is ready, while restaurants and food businesses need an easier way to discover what is growing nearby.</p>
            <p data-aos="fade-up-left" data-aos-delay="340">CropCircle brings both sides into one shared space. Farmers can list their harvests and manage requests, while buyers can explore local produce, reserve quantities and connect directly with growers.</p>
            <Link to="/products" className="about-inline-link" data-aos="zoom-in" data-aos-delay="420">Discover what’s growing <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="about-people-section" data-aos="fade-up-right" data-aos-duration="900">
        <div className="about-people-inner">
          <div className="about-section-heading" data-aos="slide-right" data-aos-duration="850">
            <span className="about-eyebrow">TWO SIDES, ONE CIRCLE</span>
            <h2>Different roles.<br /><em>Shared purpose.</em></h2>
            <p>A stronger local food journey happens when growers and buyers can meet halfway.</p>
          </div>
          <div className="about-role-cards">
            <article className="about-role-card about-farmer-card" data-aos="flip-left" data-aos-duration="950">
              <div className="about-role-content" data-aos="fade-up" data-aos-delay="120">
                <div className="about-role-top" data-aos="fade-down" data-aos-delay="180"><span>FOR THE GROWERS</span><span className="about-role-icon"><Sprout size={20} /></span></div>
                <h3 data-aos="zoom-in-up" data-aos-delay="220">Good things<br />start with <em>you.</em></h3>
                <p data-aos="fade-up-right" data-aos-delay="300">Showcase fresh harvests, update availability, manage reservations and reach buyers beyond the farm gate.</p>
                <Link to="/signup" data-aos="zoom-in" data-aos-delay="380">Join as a Farmer <ArrowUpRight size={17} /></Link>
              </div>
            </article>
            <article className="about-role-card about-buyer-card" data-aos="flip-right" data-aos-delay="160" data-aos-duration="950">
              <div className="about-role-content" data-aos="fade-up" data-aos-delay="120">
                <div className="about-role-top" data-aos="fade-down" data-aos-delay="180"><span>FOR THE BUYERS</span><span className="about-role-icon"><ShoppingBasket size={20} /></span></div>
                <h3 data-aos="zoom-in-up" data-aos-delay="220">Find fresh.<br />Choose <em>closer.</em></h3>
                <p data-aos="fade-up-left" data-aos-delay="300">Discover nearby produce, reserve the quantity you need and build direct relationships with local farmers.</p>
                <Link to="/signup" data-aos="zoom-in" data-aos-delay="380">Join as a Buyer <ArrowUpRight size={17} /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="about-values about-section" data-aos="fade-up-left" data-aos-duration="900">
        <div className="about-values-intro">
          <span className="about-eyebrow" data-aos="fade-down">WHAT MATTERS TO US</span>
          <h2 data-aos="fade-up" data-aos-delay="100">Good connections grow from <em>good values.</em></h2>
          <p >These simple beliefs shape how we bring people and produce closer together.</p>
          <div className="about-values-image" data-aos="zoom-in-up" data-aos-duration="1000"><img src={photos.values} alt="Local baskets filled with seasonal fruits and vegetables" /></div>
        </div>
        <div className="about-value-list">
          {values.map(({ icon: Icon, title, text, tone, image }, index) => (
            <article className={`about-value-card ${tone}`} data-aos={index === 0 ? "fade-right" : index === 1 ? "zoom-in-up" : "fade-left"} data-aos-delay={index * 140} data-aos-duration="850" key={title} style={{ "--reveal-delay": `${index * 100}ms` }}>
              <div className="about-value-thumb" data-aos="zoom-in" data-aos-delay="100"><img src={image} alt="" /></div>
              <span className="about-value-icon" data-aos="flip-up" data-aos-delay="180"><Icon size={21} /></span>
              <div><h3 data-aos="fade-up" data-aos-delay="220">{title}</h3><p data-aos="fade-up" data-aos-delay="300">{text}</p></div>
              <ArrowUpRight className="about-value-arrow" size={18} />
            </article>
          ))}
        </div>
      </section>

      <section className="about-how-section" data-aos="zoom-in-up" data-aos-duration="900">
        <div className="about-how-inner">
          <div className="about-how-heading" data-aos="fade-right" data-aos-duration="850">
            <span className="about-eyebrow" data-aos="fade-down">HOW CROPCIRCLE WORKS</span>
            <h2 data-aos="fade-up" data-aos-delay="100">From the field<br />to the <em>table.</em></h2>
            <p >A simple path that keeps the people behind the food connected.</p>
            <div className="about-how-photo" data-aos="zoom-in" data-aos-delay="200"><img src={photos.howHeading} alt="A farmer gathering fresh leafy greens from a growing garden" /></div>
          </div>
          <div className="about-how-flow">
            <article className="about-how-step" data-aos="flip-up" data-aos-duration="900">
              <div className="about-how-photo-tile" data-aos="zoom-in-up" data-aos-delay="100"><img src={photos.farmer} alt="Fresh produce being harvested at a local farm" /></div>
              <span className="about-how-icon" data-aos="flip-left" data-aos-delay="180"><Store size={21} /></span>
              <h3 data-aos="fade-up" data-aos-delay="220">Farmers share</h3><p data-aos="fade-up" data-aos-delay="300">Growers list their fresh produce, quantity and availability.</p>
            </article>
            <span className="about-flow-connector" data-aos="fade-up" data-aos-delay="160"><ArrowRight size={20} /></span>
            <article className="about-how-step" data-aos="flip-up" data-aos-duration="900">
              <div className="about-how-photo-tile" data-aos="zoom-in-up" data-aos-delay="100"><img src={photos.buyer} alt="A freshly prepared seasonal dish made with local ingredients" /></div>
              <span className="about-how-icon" data-aos="flip-left" data-aos-delay="180"><MapPin size={21} /></span>
              <h3 data-aos="fade-up" data-aos-delay="220">Buyers discover</h3><p data-aos="fade-up" data-aos-delay="300">Food businesses find nearby harvests that fit their needs.</p>
            </article>
            <span className="about-flow-connector" data-aos="fade-up" data-aos-delay="160"><ArrowRight size={20} /></span>
            <article className="about-how-step" data-aos="flip-up" data-aos-duration="900">
              <div className="about-how-photo-tile" data-aos="zoom-in-up" data-aos-delay="100"><img src={photos.flowMarket} alt="A colourful local produce shop with fresh seasonal ingredients" /></div>
              <span className="about-how-icon" data-aos="flip-left" data-aos-delay="180"><PackageCheck size={21} /></span>
              <h3 data-aos="fade-up" data-aos-delay="220">Orders connect</h3><p data-aos="fade-up" data-aos-delay="300">Reservations, updates and conversations bring both sides together.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-quote" data-aos="fade-up" data-aos-duration="900">
        <div className="about-quote-panel" data-aos="zoom-in-up" data-aos-duration="1100">
          <span className="about-quote-mark" data-aos="flip-down" data-aos-delay="120"><Quote size={21} /></span>
          <p data-aos="fade-up" data-aos-delay="220">“A stronger food community starts when we bring the people behind the food a little closer together.”</p>
          <span className="about-quote-caption" data-aos="fade-up" data-aos-delay="340">THE CROPCIRCLE WAY</span>
        </div>
      </section>

      <section className="about-closing" data-aos="fade-up" data-aos-duration="900">
        <span className="about-closing-icon"><Sprout size={19} /></span>
        <p >Whether you grow the harvest or bring it to the table, <strong>there’s a place for you in the circle.</strong></p>
        <Link to="/signup" >Be part of CropCircle <ArrowUpRight size={17} /></Link>
      </section>
    </main>
  );
}

export default AboutUs;
