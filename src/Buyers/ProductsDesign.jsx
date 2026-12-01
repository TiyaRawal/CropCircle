import React, { useMemo, useState } from "react";
import "../Styles/Buyers/ProductsDesign.css";

const products = [
  {
    id: 1,
    name: "Fresh Red Tomatoes",
    category: "Vegetables",
    price: 35,
    unit: "kg",
    farmer: "Green Valley Farm",
    place: "Ahmedabad, Gujarat",
    stock: "Fresh today",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=900&q=85",
  },
  {
    id: 2,
    name: "Organic Strawberries",
    category: "Fruits",
    price: 120,
    unit: "box",
    farmer: "Nature's Basket",
    place: "Nashik, Maharashtra",
    stock: "Limited harvest",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=900&q=85",
  },
  {
    id: 3,
    name: "Golden Wheat",
    category: "Grains & Pulses",
    price: 42,
    unit: "kg",
    farmer: "Sunrise Farms",
    place: "Anand, Gujarat",
    stock: "In stock",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=900&q=85",
  },
  {
    id: 4,
    name: "Fresh Green Spinach",
    category: "Leafy Greens",
    price: 25,
    unit: "bunch",
    farmer: "Earth Roots",
    place: "Vadodara, Gujarat",
    stock: "Just harvested",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=900&q=85",
  },
  {
    id: 5,
    name: "Farm Fresh Carrots",
    category: "Vegetables",
    price: 40,
    unit: "kg",
    farmer: "Harvest Home",
    place: "Mehsana, Gujarat",
    stock: "In stock",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=900&q=85",
  },
  {
    id: 6,
    name: "Sweet Yellow Mangoes",
    category: "Fruits",
    price: 95,
    unit: "kg",
    farmer: "Mango Orchard",
    place: "Junagadh, Gujarat",
    stock: "Seasonal pick",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=900&q=85",
  },
  {
    id: 7,
    name: "Brown Chickpeas",
    category: "Grains & Pulses",
    price: 78,
    unit: "kg",
    farmer: "Desi Crop Farm",
    place: "Rajkot, Gujarat",
    stock: "In stock",
    image: "https://images.unsplash.com/photo-1515543904379-3d757faq?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    name: "Fresh Coriander",
    category: "Leafy Greens",
    price: 18,
    unit: "bunch",
    farmer: "Little Leaf Farm",
    place: "Gandhinagar, Gujarat",
    stock: "Fresh today",
    image: "https://images.unsplash.com/photo-1588879460618-924a7b7f1f9b?w=900&q=85",
  },
];

const categories = [
  "All Products",
  "Vegetables",
  "Fruits",
  "Grains & Pulses",
  "Leafy Greens",
];

const concepts = [
  ["01", "Farmhouse Editorial", "Warm photography · spacious layout"],
  ["02", "Colourful Market", "Bold produce colours · lively shapes"],
  ["03", "Clean Marketplace", "Compact · structured · minimal"],
  ["04", "Organic Boutique", "Soft botanical · premium feel"],
  ["05", "Forest Select", "Deep green · high contrast"],
  ["06", "Harvest Bento", "Asymmetric · magazine-inspired"],
];

function ProductCard({ product, variant }) {
  return (
    <article className={`pd-card pd-card-v${variant}`}>
      <div className="pd-card-photo">
        <img src={product.image} alt={product.name} />

        <span className="pd-card-category">
          {product.category}
        </span>

        <button className="pd-heart" type="button">
          ♡
        </button>

        <span className="pd-card-stock">
          {product.stock}
        </span>
      </div>

      <div className="pd-card-content">
        <span className="pd-farmer">
          {product.farmer}
        </span>

        <h3>{product.name}</h3>

        <p className="pd-place">
          ⌖ {product.place}
        </p>

        <div className="pd-card-foot">
          <div className="pd-price">
            <strong>₹{product.price}</strong>
            <small> / {product.unit}</small>
          </div>

          <button type="button" className="pd-add">
            Add to cart <span>+</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductGrid({ items, variant }) {
  return (
    <div className={`pd-grid pd-grid-v${variant}`}>
      {items.length ? (
        items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            variant={variant}
          />
        ))
      ) : (
        <div className="pd-empty">
          <span>🌱</span>
          <h3>No products found</h3>
          <p>Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}

export default function ProductsDesign() {
  const [design, setDesign] = useState(0);
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(1000);

  const visibleProducts = useMemo(() => {
    let list = products.filter((product) => {
      const matchesCategory =
        category === "All Products" ||
        product.category === category;

      const matchesSearch =
        `${product.name} ${product.farmer} ${product.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesPrice = product.price <= maxPrice;

      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (sort === "low") {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [category, search, sort, maxPrice]);

  const filters = (
    <div className="pd-category-list">
      {categories.map((item) => (
        <button
          key={item}
          className={category === item ? "is-active" : ""}
          onClick={() => setCategory(item)}
        >
          <span>{item}</span>

          <small>
            {item === "All Products"
              ? products.length
              : products.filter((p) => p.category === item).length}
          </small>
        </button>
      ))}
    </div>
  );

  const searchSort = (
    <div className="pd-search-sort">
      <label className="pd-searchbox">
        <span>⌕</span>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search vegetables, fruits, farmers..."
        />

        {search && (
          <button onClick={() => setSearch("")}>×</button>
        )}
      </label>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="featured">Sort: Featured</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );

  const heading = (
    <div className="pd-results-heading">
      <div>
        <span className="pd-eyebrow">
          STRAIGHT FROM THE FARM
        </span>

        <h2>
          Fresh finds <em>for you.</em>
        </h2>

        <p>
          Good food starts with good roots. Explore what's fresh today.
        </p>
      </div>

      <span className="pd-result-count">
        {visibleProducts.length} products
      </span>
    </div>
  );

  return (
    <main className={`pd-showcase pd-theme-${design}`}>

      {/* DESIGN SELECTOR */}

      <section className="pd-concept-panel">
        <div className="pd-concept-top">
          <div>
            <span className="pd-eyebrow">
              CROPCIRCLE · PRODUCT PAGE CONCEPTS
            </span>

            <h1>Choose the direction.</h1>

            <p>
              Six different page compositions. Select one to preview it below.
            </p>
          </div>

          <span className="pd-six-count">
            06 CONCEPTS
          </span>
        </div>

        <div className="pd-concept-tabs">
          {concepts.map((item, index) => (
            <button
              key={item[0]}
              onClick={() => setDesign(index)}
              className={design === index ? "selected" : ""}
            >
              <b>{item[0]}</b>

              <span>
                <strong>{item[1]}</strong>
                <small>{item[2]}</small>
              </span>

              <i>{design === index ? "✓" : "↗"}</i>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCT PAGE PREVIEW */}

      <section className="pd-site-preview">

        <header className="pd-nav">
          <a className="pd-brand" href="#pd-market">
            <span>✳</span> CropCircle
          </a>

          <nav>
            <a href="#pd-market">Marketplace</a>
            <a href="#pd-categories">Categories</a>
            <a href="#pd-market">Our farmers</a>
          </nav>

          <button className="pd-nav-cart">
            ♡ <span>My Cart</span>
          </button>
        </header>

        {/* DESIGN 1 */}

        {design === 0 && (
          <section className="pd-hero pd-hero-editorial">
            <div className="pd-hero-copy">
              <span className="pd-eyebrow">
                ✳ THE FARMER'S MARKET
              </span>

              <h2>
                Good food.
                <br />
                <em>Good roots.</em>
              </h2>

              <p>
                Discover fresh, locally grown produce directly
                from the farmers who grow it with care.
              </p>

              <a href="#pd-market" className="pd-hero-cta">
                Explore fresh produce <span>↗</span>
              </a>

              <div className="pd-hero-meta">
                GROWN WITH CARE <i /> SHARED WITH LOVE
              </div>
            </div>

            <div className="pd-hero-image editorial-image">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1300&q=90"
                alt="Fresh market produce"
              />

              <span className="pd-image-stamp">
                Fresh
                <br />
                from farms
              </span>
            </div>
          </section>
        )}

        {/* DESIGN 2 */}

        {design === 1 && (
          <section className="pd-hero pd-hero-market">
            <div className="market-orbit">
              FRESH
              <br />
              DAILY
            </div>

            <div className="pd-hero-copy">
              <span className="pd-eyebrow">
                YOUR LOCAL HARVEST IS HERE
              </span>

              <h2>
                A little more
                <br />
                <em>freshness!</em>
              </h2>

              <p>
                Colourful, seasonal and full of goodness.
                Meet your next favourite farm finds.
              </p>

              <a href="#pd-market" className="pd-hero-cta">
                Shop the harvest <span>→</span>
              </a>
            </div>

            <div className="market-photo">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1300&q=90"
                alt="Fresh produce market"
              />

              <span>Picked with love ♥</span>
            </div>

            <div className="market-scribble">
              FRESH • LOCAL • SEASONAL
            </div>
          </section>
        )}

        {/* DESIGN 3 */}

        {design === 2 && (
          <section className="pd-hero pd-hero-clean">
            <div className="clean-copy">
              <span className="pd-eyebrow">
                CROPCIRCLE MARKETPLACE / 2026
              </span>

              <h2>
                Fresh produce,
                <br />
                <em>made simple.</em>
              </h2>

              <p>
                One marketplace. Local farmers.
                Produce you can feel good about.
              </p>

              <a href="#pd-market" className="pd-hero-cta">
                Browse products <span>↗</span>
              </a>
            </div>

            <div className="clean-photo">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1300&q=90"
                alt="Fresh vegetables"
              />

              <span>01 / FARM TO TABLE</span>
            </div>
          </section>
        )}

        {/* DESIGN 4 */}

        {design === 3 && (
          <section className="pd-hero pd-hero-boutique">
            <div className="boutique-photo">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1300&q=90"
                alt="Organic produce"
              />

              <span className="boutique-seal">
                GROWN
                <br />
                NATURALLY
              </span>
            </div>

            <div className="pd-hero-copy">
              <span className="pd-eyebrow">
                A SLOWER, FRESHER WAY TO SHOP
              </span>

              <h2>
                From the soil,
                <br />
                <em>with love.</em>
              </h2>

              <p>
                Thoughtfully grown produce from people
                who care about every harvest.
              </p>

              <a href="#pd-market" className="pd-hero-cta">
                Discover the collection <span>↗</span>
              </a>

              <small className="boutique-note">
                SEASONAL PICKS · HONEST PRICES · LOCAL FARMERS
              </small>
            </div>
          </section>
        )}

        {/* DESIGN 5 */}

        {design === 4 && (
          <section className="pd-hero pd-hero-forest">
            <div className="pd-hero-copy">
              <span className="pd-eyebrow">
                ✳ ROOTED IN THE GOOD THINGS
              </span>

              <h2>
                Nature's best.
                <br />
                <em>At your table.</em>
              </h2>

              <p>
                Explore a considered selection of fresh produce,
                sourced directly from trusted growers.
              </p>

              <a href="#pd-market" className="pd-hero-cta">
                Explore the harvest <span>↗</span>
              </a>

              <div className="forest-proof">
                <b>LOCAL</b><i />
                <b>SEASONAL</b><i />
                <b>FRESH</b>
              </div>
            </div>

            <div className="forest-photo">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1300&q=90"
                alt="Farm fresh vegetables"
              />

              <span>THE FRESH MARKET / VOL. 01</span>
            </div>
          </section>
        )}

        {/* DESIGN 6 */}

        {design === 5 && (
          <section className="pd-hero pd-hero-bento">
            <div className="bento-copy">
              <span className="pd-eyebrow">
                GOOD THINGS ARE GROWING
              </span>

              <h2>
                Meet your
                <br />
                <em>fresh picks.</em>
              </h2>

              <p>
                Farm-fresh favourites, all in one happy place.
              </p>

              <a href="#pd-market" className="pd-hero-cta">
                Find your favourites <span>↗</span>
              </a>
            </div>

            <div className="bento-main-photo">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1300&q=90"
                alt="Fresh farm market"
              />

              <span>THE GOOD FOOD CLUB</span>
            </div>

            <div className="bento-mini bento-mini-one">
              <b>01</b>
              <span>FRESH<br />PICKS</span>
            </div>

            <div className="bento-mini bento-mini-two">
              <span>Grown close.<br />Shared fresh.</span>
              ✳
            </div>
          </section>
        )}

        {/* COMMON PRODUCTS SECTION */}

        <section className="pd-market" id="pd-market">
          {heading}

          <div className="pd-toolbar">
            {searchSort}
          </div>

          <div className="pd-shop-layout">
            <aside className="pd-sidebar">
              <div className="pd-sidebar-title">
                <strong>Categories</strong>
                <span>Browse all</span>
              </div>

              <div id="pd-categories">
                {filters}
              </div>

              <div className="pd-price-filter">
                <strong>Price range</strong>

                <div className="pd-price-line">
                  <span>₹20</span>
                  <span>₹{maxPrice.toLocaleString("en-IN")}+</span>
                </div>

                <input
                  type="range"
                  min="20"
                  max="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Maximum price"
                />
              </div>

              <div className="pd-sidebar-note">
                ✳
                <span>
                  Shop local.
                  <br />
                  Support growers.
                </span>
              </div>
            </aside>

            <div className="pd-products-area">
              <div className="pd-products-top">
                <span>
                  Showing <b>{visibleProducts.length}</b> fresh finds
                </span>

                <span>
                  FRESHLY LISTED <i>✳</i>
                </span>
              </div>

              <ProductGrid
                items={visibleProducts}
                variant={design}
              />
            </div>
          </div>
        </section>

        <footer className="pd-preview-footer">
          <span>✳</span>
          Better food. Better roots. Better together.
        </footer>
      </section>
    </main>
  );
}