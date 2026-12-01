
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  X,
  ArrowUpRight,
  Store,
  ShoppingBasket
} from "lucide-react";
import "../Styles/Buyers/AllCategories.css";

const categories = [
  {
    name: "Vegetables",
    subtitle: "Fresh from the soil",
    label: "FRESH HARVEST",
    image: "photo-1540420773420-3366772f4999"
  },
  {
    name: "Fruits",
    subtitle: "Nature's sweetest gifts",
    label: "NATURALLY SWEET",
    image: "photo-1610832958506-aa56368176cf"
  },
  {
    name: "Grains & Pulses",
    subtitle: "Goodness in every grain",
    label: "FARM ESSENTIALS",
    image: "photo-1574323347407-f5e1ad6d020b"
  },
  {
    name: "Leafy Greens",
    subtitle: "Fresh, green & wholesome",
    label: "FRESH PICKS",
    image: "photo-1576045057995-568f588f82fb"
  },
  {
    name: "Dairy Products",
    subtitle: "Naturally nourishing",
    label: "DAILY GOODNESS",
    image: "photo-1628088062854-d1870b4553da"
  },
  {
    name: "Herbs & Spices",
    subtitle: "A touch of freshness",
    label: "FLAVOURFUL FINDS",
    image: "photo-1596040033229-a9821ebd058d"
  },
  {
    name: "Dry Fruits",
    subtitle: "Naturally rich goodness",
    label: "NATURAL GOODNESS",
    image: "photo-1508061253366-f7da158b6d46"
  },
  {
    name: "Seeds",
    subtitle: "Small seeds, big goodness",
    label: "GROWING GOODNESS",
    image: "photo-1416879595882-3373a0480b5b"
  },
  {
    name: "Organic Produce",
    subtitle: "Grown with extra care",
    label: "GROWN WITH CARE",
    image: "photo-1542838132-92c53300491e"
  },
  {
    name: "Flowers",
    subtitle: "Nature in full bloom",
    label: "NATURE'S BEAUTY",
    image: "photo-1490750967868-88aa4486c946"
  },
  {
    name: "Mushrooms",
    subtitle: "Earthy and wholesome",
    label: "EARTHY FRESHNESS",
    image: "photo-1504545102780-26774c1bb073"
  },
  {
    name: "Honey",
    subtitle: "Pure golden goodness",
    label: "PURE & NATURAL",
    image: "photo-1587049352851-8d4e89133924"
  },
  {
    name: "Oils",
    subtitle: "Naturally extracted",
    label: "KITCHEN ESSENTIALS",
    image: "photo-1474979266404-7eaacbcd87c5"
  },
  {
    name: "Flour & Atta",
    subtitle: "Freshly milled essentials",
    label: "EVERYDAY ESSENTIALS",
    image: "photo-1627485937980-221c88ac04f9"
  },
  {
    name: "Jaggery & Sugar",
    subtitle: "Traditional sweetness",
    label: "TRADITIONAL PICKS",
    image: "photo-1601050690597-df0568f70950"
  },
  {
    name: "Pickles",
    subtitle: "Homemade flavours",
    label: "HOMESTYLE FLAVOURS",
    image: "photo-1589135233689-6c4b4f6f4b12"
  },
  {
    name: "Plantation Crops",
    subtitle: "From farms and orchards",
    label: "FROM THE FARM",
    image: "photo-1500382017468-9049fed747ef"
  },
  {
    name: "Other Essentials",
    subtitle: "More from our farmers",
    label: "EXPLORE MORE",
    image: "photo-1543168256-418811576931"
  }
];

const getImageUrl = (image) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1000&q=85`;

const getCardPosition = (index) => {
  const position = index % 8;

  if (position === 0 || position === 5) {
    return "allcat-card-wide";
  }

  if (position === 3 || position === 4) {
    return "allcat-card-tall";
  }

  return "";
};

const getAnimation = (index) => {
  const animations = [
    "fade-up",
    "zoom-in-up",
    "fade-right",
    "flip-up",
    "fade-left",
    "zoom-in"
  ];

  return animations[index % animations.length];
};

function CategoryCard({ category, index }) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.name)}`}
      className={`allcat-card ${getCardPosition(index)}`}
      data-aos={getAnimation(index)}
      data-aos-delay={(index % 4) * 65}
      data-aos-duration="750"
    >
      <img
        src={getImageUrl(category.image)}
        alt={category.name}
        className="allcat-card-image"
        loading="lazy"
      />

      <span className="allcat-card-overlay" />

      <span className="allcat-card-label">
        {category.label}
      </span>

      <span className="allcat-card-content">
        <span className="allcat-card-copy">
          <strong>{category.name}</strong>
          <small>{category.subtitle}</small>
        </span>

        <span className="allcat-card-arrow">
          <ArrowUpRight size={18} />
        </span>
      </span>
    </Link>
  );
}

export default function AllCategories() {
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter((category) =>
      `${category.name} ${category.subtitle} ${category.label}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      mirror: false,
      anchorPlacement: "top-bottom"
    });

    return () => {
      AOS.refreshHard();
    };
  }, []);

  useEffect(() => {
    AOS.refreshHard();
    AOS.refresh();
  }, [filteredCategories]);

  return (
    <main className="allcat-page">

      {/* HERO */}

      <section className="allcat-intro">
        <div className="allcat-intro-photo" />
        <div className="allcat-intro-overlay" />

        <div className="allcat-intro-inner container">

          <div className="allcat-breadcrumb" data-aos="fade-down">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>All Categories</span>
          </div>

          <div className="allcat-intro-main">

            <div
              className="allcat-intro-copy"
              data-aos="fade-right"
              data-aos-duration="950"
            >
              <span className="allcat-kicker">
                <Store size={16} />
                THE CROPCIRCLE MARKETPLACE
              </span>

              <h1>
                Good food begins
                <br />
                <em>with good roots.</em>
              </h1>

              <p>
                Explore the best of the harvest — fresh produce,
                farm-grown favourites and everyday essentials,
                brought closer to your home.
              </p>

              <div className="allcat-hero-note">
                <span className="allcat-note-icon">
                  <ShoppingBasket size={15} />
                </span>
                <span>
                  From local farms, with love.
                </span>
              </div>
            </div>

          </div>

          {/* SEARCH */}

          <div
            className="allcat-search-wrap"
            data-aos="fade-up"
            data-aos-delay="250"
          >
            <div className="allcat-search">
              <Search size={19} />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="What are you looking for?"
                aria-label="Search categories"
              />

              {search && (
                <button
                  type="button"
                  className="allcat-clear-search"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <span className="allcat-search-note">
              {search
                ? `${filteredCategories.length} ${
                    filteredCategories.length === 1
                      ? "category"
                      : "categories"
                  } found`
                : "Find something fresh for every day."}
            </span>
          </div>

        </div>
      </section>

      {/* CATEGORY COLLECTION */}

      <section className="allcat-collection container">

        <div
          className="allcat-collection-heading"
          data-aos="fade-up"
        >
          <div>
            <span className="allcat-overline">
              A LITTLE SOMETHING FOR EVERY TABLE
            </span>

            <h2>
              Explore the <em>goodness.</em>
            </h2>
          </div>

          <div className="allcat-collection-count">
            <span>Showing</span>
            <strong>{filteredCategories.length}</strong>
            <span>of {categories.length}</span>
          </div>
        </div>

        {filteredCategories.length > 0 ? (
          <div className="allcat-grid">
            {filteredCategories.map((category, index) => (
              <CategoryCard
                key={category.name}
                category={category}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="allcat-no-results" data-aos="zoom-in">
            <span className="allcat-no-results-icon">
              <Search size={24} />
            </span>

            <h3>Nothing fresh found here</h3>

            <p>
              We couldn't find a matching category.
              Try a different search.
            </p>

            <button
              type="button"
              onClick={() => setSearch("")}
            >
              Clear search <ArrowUpRight size={15} />
            </button>
          </div>
        )}

      </section>

      {/* FOOTER SIGNOFF */}

      <section className="allcat-signoff" data-aos="fade-up">
        <span className="allcat-signoff-line" />
        <p>Grown with care. Shared with goodness.</p>
        <span className="allcat-signoff-line" />
      </section>

    </main>
  );
}
