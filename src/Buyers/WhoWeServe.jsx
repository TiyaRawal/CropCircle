import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Sprout, Store, ShoppingBasket,
  MapPin, Handshake, Leaf, PackageCheck, HeartHandshake
} from "lucide-react";
import "../Styles/Buyers/WhoWeServe.css";

const images = {
  hero: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2200&q=90",
  farmer: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=90",
  farmerFallback: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
  buyer: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=90",
  community: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=90",
  market: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=90",
  harvest: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=1100&q=90"
};

function Whoweserve() {
  useEffect(() => {
    const page = document.querySelector(".serve-page");
    if (!page) return;
    let attempts = 0;
    let frame;
    let cancelled = false;
    const reveal = () => page.querySelectorAll("[data-aos]").forEach((item) => item.classList.add("aos-animate"));
    const initAOS = () => {
      if (cancelled) return;
      if (window.AOS && typeof window.AOS.init === "function") {
        try {
          window.AOS.init({ once: false, mirror: true, duration: 850, easing: "ease-out-cubic", offset: 70 });
          window.AOS.refreshHard?.();
        } catch (error) { reveal(); }
      } else if (attempts < 30) {
        attempts += 1;
        frame = requestAnimationFrame(initAOS);
      } else reveal();
    };
    frame = requestAnimationFrame(initAOS);
    return () => { cancelled = true; if (frame) cancelAnimationFrame(frame); };
  }, []);

  return (
    <main className="serve-page">
      <section className="serve-hero">
        <div className="serve-hero-bg" style={{ backgroundImage: `linear-gradient(90deg, rgba(12,42,28,.82), rgba(12,42,28,.48)), url(${images.hero})` }} />
        <div className="serve-hero-inner container">
          <nav className="products-breadcrumb serve-breadcrumb" aria-label="Breadcrumb" data-aos="fade-down" data-aos-duration="500">
            <Link to="/">Home</Link><span>/</span><span className="products-breadcrumb-current">Who We Serve</span>
          </nav>
          <div className="serve-hero-copy">
            <span className="serve-kicker" data-aos="fade-down" data-aos-delay="80"><i /> ROOTED IN LOCAL. CONNECTED BY CROPCIRCLE.</span>
            <h1 data-aos="fade-up" data-aos-delay="150">For the people who <em>grow.</em><br />And those who bring it to the table.</h1>
            <p data-aos="fade-up-right" data-aos-delay="260">We bring local farmers and food businesses closer, making it easier to share fresh harvests, discover nearby produce and build direct connections.</p>
            <Link to="/signup" className="serve-hero-link" data-aos="zoom-in-up" data-aos-delay="370">Discover your place in CropCircle <ArrowRight size={17} /></Link>
          </div>
        </div>
        <span className="serve-hero-stripe" />
      </section>

      <section className="serve-intro serve-section">
        <div className="serve-intro-copy" data-aos="fade-right" data-aos-duration="950">
          <span className="serve-eyebrow">WHO WE CONNECT</span>
          <h2>Different roles.<br /><em>One shared harvest.</em></h2>
        </div>
        <p data-aos="fade-left" data-aos-duration="950">CropCircle is designed around the people who make local food possible. We give growers and food businesses a simpler way to find one another, share availability and build reliable connections.</p>
      </section>

      <section className="serve-audience serve-section">
        <article className="serve-card serve-farmer-card" data-aos="fade-right" data-aos-duration="1000">
          <div className="serve-card-image"><img src={images.farmer} alt="A farmer working among fresh crops" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = images.farmerFallback; }} /></div>
          <div className="serve-card-content">
            <span className="serve-card-tag"><Sprout size={15} /> FOR GROWERS</span>
            <h2>For the <em>Farmers</em></h2>
            <p>Your harvest deserves to reach the people looking for it. CropCircle helps farmers share what is fresh, show available quantities and connect directly with nearby buyers.</p>
            <ul>
              <li><span><PackageCheck size={17} /></span> List and manage fresh produce</li>
              <li><span><MapPin size={17} /></span> Get discovered by nearby buyers</li>
              <li><span><Handshake size={17} /></span> Handle reservations and order updates</li>
            </ul>
            <Link to="/signup" className="serve-card-link">Join as a Farmer <ArrowUpRight size={17} /></Link>
          </div>
          <span className="serve-card-accent farmer-accent" />
        </article>

        <article className="serve-card serve-buyer-card" data-aos="fade-left" data-aos-duration="1000">
          <div className="serve-card-image"><img src={images.buyer} alt="A food professional preparing ingredients in a kitchen" loading="lazy" /></div>
          <div className="serve-card-content">
            <span className="serve-card-tag buyer-tag"><ShoppingBasket size={15} /> FOR FOOD BUSINESSES</span>
            <h2>For the <em>Buyers</em></h2>
            <p>Find fresh produce without the extra searching. Restaurants and food businesses can explore nearby farm listings, compare availability and reserve the quantities they need.</p>
            <ul>
              <li><span><Store size={17} /></span> Discover produce from local farms</li>
              <li><span><ShoppingBasket size={17} /></span> Reserve quantities that suit your needs</li>
              <li><span><HeartHandshake size={17} /></span> Connect and coordinate with farmers</li>
            </ul>
            <Link to="/signup" className="serve-card-link buyer-link">Join as a Buyer <ArrowUpRight size={17} /></Link>
          </div>
          <span className="serve-card-accent buyer-accent" />
        </article>
      </section>

      <section className="serve-flow serve-section">
        <div className="serve-flow-heading" data-aos="fade-up">
          <span className="serve-eyebrow">HOW THE CIRCLE WORKS</span>
          <h2>From the farm<br /><em>to the people who need it.</em></h2>
          <p>A simple connection that helps fresh produce find its way from local growers to nearby kitchens.</p>
        </div>
        <div className="serve-flow-track">
          <article className="serve-flow-step" data-aos="fade-right" data-aos-delay="50">
            <div className="serve-flow-visual flow-farm"><img src={images.harvest} alt="Fresh produce being harvested" loading="lazy" /><span><Sprout size={21} /></span></div>
            <small>THE FARM</small><h3>Farmers list the harvest</h3><p>Growers add fresh produce, prices and available quantities to their listings.</p>
          </article>
          <div className="serve-flow-connector" data-aos="zoom-in" data-aos-delay="140"><ArrowRight size={22} /></div>
          <article className="serve-flow-step" data-aos="fade-up" data-aos-delay="190">
            <div className="serve-flow-visual flow-discover"><img src={images.market} alt="Fresh produce displayed at a local market" loading="lazy" /><span><MapPin size={21} /></span></div>
            <small>DISCOVERY</small><h3>Buyers explore nearby</h3><p>Restaurants browse local listings and find produce that fits their needs.</p>
          </article>
          <div className="serve-flow-connector" data-aos="zoom-in" data-aos-delay="260"><ArrowRight size={22} /></div>
          <article className="serve-flow-step" data-aos="fade-left" data-aos-delay="320">
            <div className="serve-flow-visual flow-order"><img src={images.buyer} alt="Fresh ingredients being prepared in a kitchen" loading="lazy" /><span><ShoppingBasket size={21} /></span></div>
            <small>CONNECTION</small><h3>Reserve and coordinate</h3><p>Buyers reserve quantities, then coordinate pickup or delivery with the farmer.</p>
          </article>
        </div>
        <div className="serve-flow-note" data-aos="fade-up"><Handshake size={19} /><span>One platform. Two sides. A closer local food connection.</span></div>
      </section>

      <section className="serve-community">
        <div className="serve-community-image" data-aos="zoom-in-right" data-aos-duration="1000"><img src={images.community} alt="A freshly prepared meal made with seasonal ingredients" loading="lazy" /></div>
        <div className="serve-community-copy" data-aos="fade-left" data-aos-duration="950">
          <span className="serve-eyebrow">BEYOND THE MARKETPLACE</span>
          <h2>And for the <em>communities</em> around them.</h2>
          <p>When local growers and food businesses connect, the benefits can travel further. More visibility for nearby farms, stronger local relationships and more opportunities to bring seasonal produce to local tables.</p>
          <div className="serve-community-points">
            <div><span><Leaf size={18} /></span><p><strong>Local by nature</strong><small>Make nearby produce easier to discover.</small></p></div>
            <div><span><HeartHandshake size={18} /></span><p><strong>Connected by choice</strong><small>Build relationships between growers and buyers.</small></p></div>
          </div>
        </div>
      </section>

      <section className="serve-why serve-section">
        <div className="serve-why-heading" data-aos="fade-up">
          <span className="serve-eyebrow">THE CROPCIRCLE CONNECTION</span>
          <h2>Closer connections make<br /><em>a meaningful difference.</em></h2>
        </div>
        <div className="serve-why-grid">
          <article className="serve-why-item" data-aos="flip-up" data-aos-delay="60"><div className="serve-why-icon green-icon"><Sprout size={22} /></div><h3>More visibility</h3><p>Farmers can put their available harvest in front of buyers who are actively looking.</p></article>
          <article className="serve-why-item" data-aos="flip-up" data-aos-delay="170"><div className="serve-why-icon yellow-icon"><MapPin size={22} /></div><h3>Nearby discovery</h3><p>Buyers can explore produce from farms around their location and needs.</p></article>
          <article className="serve-why-item" data-aos="flip-up" data-aos-delay="280"><div className="serve-why-icon red-icon"><Handshake size={22} /></div><h3>Direct connection</h3><p>Clear reservations, order updates and chat help both sides stay in touch.</p></article>
        </div>
      </section>


    </main>
  );
}

export default Whoweserve;
