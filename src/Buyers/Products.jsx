import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search, X, SlidersHorizontal, ShoppingCart, ShoppingBag,
  ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight,
  MapPin, Sprout, Check, Heart, Star, Tractor
} from "lucide-react";
import "../Styles/Buyers/Products.css";

const categories = [
  "Vegetables", "Fruits", "Grains & Pulses", "Leafy Greens",
  "Dairy Products", "Herbs & Spices", "Dry Fruits", "Seeds",
  "Organic Produce", "Flowers", "Mushrooms", "Honey", "Oils",
  "Flour & Atta", "Jaggery & Sugar", "Pickles",
  "Plantation Crops", "Other Essentials"
];

const productsData = [
  { id: 1, productName: "Fresh Red Tomatoes", category: "Vegetables", price: 35, unit: "kg", availableQuantity: 120, farmerName: "Green Valley Farm", farmLocation: "Ahmedabad, Gujarat", image: "photo-1546094096-0df4bcaaa337", description: "Freshly harvested red tomatoes, naturally grown and full of flavour.", harvestLabel: "Freshly harvested", isAvailable: true, rating: 4.8, popularity: 98, createdAt: "2026-11-25" },
  { id: 2, productName: "Farm Fresh Mangoes", category: "Fruits", price: 110, unit: "kg", availableQuantity: 65, farmerName: "Sunshine Orchards", farmLocation: "Junagadh, Gujarat", image: "photo-1553279768-865429fa0078", description: "Naturally ripened mangoes sourced directly from the orchard.", harvestLabel: "Farm fresh", isAvailable: true, rating: 4.9, popularity: 95, createdAt: "2026-11-24" },
  { id: 3, productName: "Premium Wheat Grains", category: "Grains & Pulses", price: 42, unit: "kg", availableQuantity: 250, farmerName: "Annapurna Farms", farmLocation: "Anand, Gujarat", image: "photo-1574323347407-f5e1ad6d020b", description: "Clean, quality wheat grains carefully harvested and sorted.", harvestLabel: "Quality grains", isAvailable: true, rating: 4.7, popularity: 87, createdAt: "2026-11-20" },
  { id: 4, productName: "Organic Baby Spinach", category: "Leafy Greens", price: 28, unit: "bunch", availableQuantity: 45, farmerName: "Fresh Leaf Collective", farmLocation: "Gandhinagar, Gujarat", image: "photo-1576045057995-568f588f82fb", description: "Tender green spinach leaves, freshly picked for everyday meals.", harvestLabel: "Picked today", isAvailable: true, rating: 4.8, popularity: 91, createdAt: "2026-11-26" },
  { id: 5, productName: "Pure Farm Milk", category: "Dairy Products", price: 58, unit: "litre", availableQuantity: 35, farmerName: "Happy Cow Dairy", farmLocation: "Mehsana, Gujarat", image: "photo-1563636619-e9143da7973b", description: "Fresh farm milk collected daily from a local dairy.", harvestLabel: "Daily fresh", isAvailable: true, rating: 4.9, popularity: 96, createdAt: "2026-11-26" },
  { id: 6, productName: "Aromatic Turmeric", category: "Herbs & Spices", price: 145, unit: "kg", availableQuantity: 30, farmerName: "Spice Route Farm", farmLocation: "Unjha, Gujarat", image: "photo-1615485500704-8e990f9900f2", description: "Richly coloured turmeric with a warm aroma and earthy flavour.", harvestLabel: "Naturally grown", isAvailable: true, rating: 4.7, popularity: 89, createdAt: "2026-11-18" },
  { id: 7, productName: "Premium Almonds", category: "Dry Fruits", price: 680, unit: "kg", availableQuantity: 20, farmerName: "Nutri Harvest", farmLocation: "Ahmedabad, Gujarat", image: "photo-1508061253366-f7da158b6d46", description: "Carefully selected almonds, perfect for daily nutrition.", harvestLabel: "Premium quality", isAvailable: true, rating: 4.9, popularity: 92, createdAt: "2026-11-21" },
  { id: 8, productName: "Organic Sunflower Seeds", category: "Seeds", price: 160, unit: "kg", availableQuantity: 55, farmerName: "Seed & Soil Farm", farmLocation: "Rajkot, Gujarat", image: "photo-1501004318641-b39e6451bec6", description: "Nutritious sunflower seeds selected for quality and freshness.", harvestLabel: "Farm selected", isAvailable: true, rating: 4.6, popularity: 82, createdAt: "2026-11-19" },
  { id: 9, productName: "Organic Seasonal Produce", category: "Organic Produce", price: 75, unit: "kg", availableQuantity: 40, farmerName: "Earth First Organics", farmLocation: "Vadodara, Gujarat", image: "photo-1542838132-92c53300491e", description: "A seasonal selection grown with care using organic practices.", harvestLabel: "Organic choice", isAvailable: true, rating: 4.8, popularity: 94, createdAt: "2026-11-26" },
  { id: 10, productName: "Fresh Seasonal Flowers", category: "Flowers", price: 90, unit: "bunch", availableQuantity: 18, farmerName: "Blooming Fields", farmLocation: "Anand, Gujarat", image: "photo-1490750967868-88aa4486c946", description: "Beautiful seasonal flowers freshly gathered from local fields.", harvestLabel: "Fresh blooms", isAvailable: true, rating: 4.7, popularity: 79, createdAt: "2026-11-23" },
  { id: 11, productName: "Fresh Button Mushrooms", category: "Mushrooms", price: 125, unit: "kg", availableQuantity: 25, farmerName: "Mushroom Valley", farmLocation: "Surat, Gujarat", image: "photo-1504545102780-26774c1bb073", description: "Fresh button mushrooms with a delicate texture and flavour.", harvestLabel: "Freshly packed", isAvailable: true, rating: 4.6, popularity: 84, createdAt: "2026-11-25" },
  { id: 12, productName: "Pure Natural Honey", category: "Honey", price: 320, unit: "kg", availableQuantity: 22, farmerName: "Golden Hive Farms", farmLocation: "Gir, Gujarat", image: "photo-1587049352851-8d4e89133924", description: "Naturally collected honey with a rich golden colour and flavour.", harvestLabel: "Pure & natural", isAvailable: true, rating: 4.9, popularity: 97, createdAt: "2026-11-22" },
  { id: 13, productName: "Cold Pressed Groundnut Oil", category: "Oils", price: 210, unit: "litre", availableQuantity: 32, farmerName: "Village Press", farmLocation: "Rajkot, Gujarat", image: "photo-1474979266404-7eaacbcd87c5", description: "Traditional cold-pressed oil prepared from quality groundnuts.", harvestLabel: "Traditional press", isAvailable: true, rating: 4.8, popularity: 90, createdAt: "2026-11-17" },
  { id: 14, productName: "Stone Ground Wheat Atta", category: "Flour & Atta", price: 48, unit: "kg", availableQuantity: 80, farmerName: "Grain House", farmLocation: "Anand, Gujarat", image: "photo-1627485937980-221c88ac04f9", description: "Freshly milled wheat flour for soft rotis and everyday cooking.", harvestLabel: "Freshly milled", isAvailable: true, rating: 4.7, popularity: 86, createdAt: "2026-11-20" },
  { id: 15, productName: "Traditional Organic Jaggery", category: "Jaggery & Sugar", price: 85, unit: "kg", availableQuantity: 60, farmerName: "Sweet Roots Farm", farmLocation: "Bharuch, Gujarat", image: "photo-1601050690597-df0568f70950", description: "Traditional jaggery made from sugarcane with a rich natural taste.", harvestLabel: "Traditional goodness", isAvailable: true, rating: 4.8, popularity: 88, createdAt: "2026-11-16" },
  { id: 16, productName: "Homestyle Mango Pickle", category: "Pickles", price: 150, unit: "jar", availableQuantity: 15, farmerName: "Grandma's Kitchen", farmLocation: "Ahmedabad, Gujarat", image: "photo-1589135233689-6c4b4f6f4b12", description: "A traditional pickle prepared with mangoes and aromatic spices.", harvestLabel: "Homestyle", isAvailable: true, rating: 4.9, popularity: 93, createdAt: "2026-11-15" },
  { id: 17, productName: "Fresh Farm Sugarcane", category: "Plantation Crops", price: 32, unit: "kg", availableQuantity: 100, farmerName: "Green Cane Estate", farmLocation: "Bardoli, Gujarat", image: "photo-1500382017468-9049fed747ef", description: "Fresh sugarcane harvested from local farmland.", harvestLabel: "Direct from farm", isAvailable: true, rating: 4.6, popularity: 80, createdAt: "2026-11-19" },
  { id: 18, productName: "Farm Fresh Seasonal Basket", category: "Other Essentials", price: 199, unit: "basket", availableQuantity: 12, farmerName: "CropCircle Farmers", farmLocation: "Gujarat, India", image: "photo-1543168256-418811576931", description: "A handpicked basket of seasonal farm essentials.", harvestLabel: "Seasonal selection", isAvailable: true, rating: 4.7, popularity: 85, createdAt: "2026-11-26" }
];

const imageUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

const ITEMS_PER_PAGE = 25;

function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  isWishlisted,
  isAddedToCart,
  onToggleWishlist,
  animationDelay = 0
}) {
  const isAvailable = product.isAvailable && product.availableQuantity > 0;

  return (
    <article className="product-card" data-aos={["fade-up", "zoom-in", "fade-right", "flip-up", "fade-left"][Math.floor(animationDelay / 55) % 5]} data-aos-delay={animationDelay}>
      <div className="product-card-image-wrap">
        <img
          src={imageUrl(product.image)}
          alt={product.productName}
          className="product-card-image"
          loading="lazy"
        />
        <span className={`product-image-availability ${isAvailable ? "available" : "unavailable"}`}>
          <span /> {isAvailable ? "Available" : "Unavailable"}
        </span>
        <button
          type="button"
          className={`product-card-wishlist ${isWishlisted ? "wishlisted" : ""}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={17} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="product-card-body">
        <div className="product-card-farmer">
          <Sprout size={14} />
          <span>{product.farmerName}</span>
        </div>
        <h3>{product.productName}</h3>
        <div className="product-card-price-row">
          <div className="product-card-price">
            <strong>₹{product.price}</strong>
            <span>/ 1 {product.unit}</span>
          </div>
          <span className="product-card-rating"><Star size={13} fill="currentColor" /> {product.rating}</span>
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className={`product-add-btn ${isAddedToCart ? "is-added" : ""}`}
            onClick={() => onAddToCart(product)}
            disabled={!isAvailable || isAddedToCart}
          >
            {isAddedToCart ? <Check size={16} /> : <ShoppingCart size={15} />} Add to Cart
          </button>
          <button
            type="button"
            className="product-details-btn"
            onClick={() => onViewDetails(product)}
          >
            View Details <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minPrice, setMinPrice] = useState(1);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [farmFilter, setFarmFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [availability, setAvailability] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const category = searchParams.get("category") || "All";
    setSelectedCategory(categories.includes(category) ? category : "All");
  }, [searchParams]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search, selectedCategory, minPrice, maxPrice,
    farmFilter, locationFilter, availability, sortBy
  ]);

  useEffect(() => {
    document.body.style.overflow = mobileFiltersOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFiltersOpen]);

  // AOS is loaded through the project's existing CDN script.
  useEffect(() => {
    if (!window.AOS) return;
    window.AOS.init({
      duration: 850,
      easing: "ease-out-cubic",
      once: true,
      offset: 65,
      mirror: false
    });
    window.AOS.refresh();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((p) =>
        [
          p.productName,
          p.category,
          p.farmerName,
          p.farmLocation
        ].join(" ").toLowerCase().includes(query)
      );
    }

    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    if (farmFilter.trim()) {
      result = result.filter((p) =>
        p.farmerName.toLowerCase().includes(farmFilter.trim().toLowerCase())
      );
    }

    if (locationFilter.trim()) {
      result = result.filter((p) =>
        p.farmLocation.toLowerCase().includes(locationFilter.trim().toLowerCase())
      );
    }

    if (availability === "in-stock") {
      result = result.filter((p) => p.isAvailable && p.availableQuantity > 0);
    } else if (availability === "out-of-stock") {
      result = result.filter(
        (p) => !p.isAvailable || p.availableQuantity <= 0
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => b.popularity - a.popularity);
    }

    return result;
  }, [
    search, selectedCategory, minPrice, maxPrice,
    farmFilter, locationFilter, availability, sortBy
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );

  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    if (!window.AOS) return;
    const refreshId = window.setTimeout(() => window.AOS.refreshHard(), 80);
    return () => window.clearTimeout(refreshId);
  }, [currentPage, filteredProducts.length, selectedCategory]);

  const changeCategory = (category) => {
    setSelectedCategory(category);

    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }

    setMobileFiltersOpen(false);
  };

  const addToCart = (product) => {
    if (!product.isAvailable || product.availableQuantity <= 0) return;
    setCart((previous) => previous.some((item) => item.id === product.id)
      ? previous
      : [...previous, { ...product, quantity: 1 }]);
  };

  const handleViewDetails = (product) => {
    // Details page will be connected when its route is ready.
    console.info("Product details:", product.id);
  };

  const toggleWishlist = (productId) => {
    const exists = wishlist.includes(productId);

    setWishlist((previous) =>
      exists
        ? previous.filter((id) => id !== productId)
        : [...previous, productId]
    );

  };


  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setMinPrice(1);
    setMaxPrice(10000);
    setFarmFilter("");
    setLocationFilter("");
    setAvailability("all");
    setSortBy("featured");
    setSearchParams({});
    setMobileFiltersOpen(false);
  };

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <main className="products-page">
      {/* HERO BANNER — ORIGINAL DESIGN PRESERVED */}
      <section className="products-hero" data-aos="fade-down">
        <div className="products-hero-image" />
        <div className="products-hero-overlay" />

        <div className="products-hero-inner container">
          <div className="products-breadcrumb" data-aos="fade-right">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Products</span>
            {selectedCategory !== "All" && (
              <>
                <span>/</span>
                <span className="products-breadcrumb-current">
                  {selectedCategory}
                </span>
              </>
            )}
          </div>

          <div className="products-hero-content" data-aos="fade-up">
            <span className="products-hero-kicker" data-aos="fade-right" data-aos-delay="100">
              <Sprout size={16} /> FROM OUR FARMS TO YOUR TABLE
            </span>

            <h1 data-aos="fade-up" data-aos-delay="180">
              Goodness, grown<br />
              <em>close to home.</em>
            </h1>

            <p data-aos="fade-up" data-aos-delay="260">
              Explore fresh harvests and everyday essentials,
              thoughtfully brought to you by local farmers.
            </p>

            <div className="products-hero-note" data-aos="zoom-in" data-aos-delay="340">
              <span className="products-hero-note-icon">
                <ShoppingBag size={15} />
              </span>
              <span>Fresh picks. Fair prices. Local roots.</span>
            </div>
          </div>

          <div className="products-hero-bottom" data-aos="fade-up" data-aos-delay="420">
            <span>THE CROPCIRCLE COLLECTION</span>
            <span>Grown with care. Chosen with love.</span>
          </div>
        </div>
      </section>

      <section className="products-main container" data-aos="fade-up">
        <div className="products-section-heading" data-aos="fade-up">
          <div>
            <span className="products-overline" data-aos="fade-right">
              A FRESHER WAY TO SHOP
            </span>
            <h2 data-aos="zoom-in" data-aos-delay="120">
              Explore our <em>products.</em>
            </h2>
            <p data-aos="fade-left" data-aos-delay="220">
              Find your everyday favourites, straight from local farms.
            </p>
          </div>

        </div>

        <div className="products-toolbar" data-aos="fade-up" data-aos-delay="100">
          <div className="products-search" data-aos="fade-right">
            <Search size={18} />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, farmers or location..."
              aria-label="Search products"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="products-mobile-filter-btn" data-aos="zoom-in"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          <label className="products-sort">
            <span>Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
            <ChevronDown size={15} />
          </label>
        </div>

        <div className="products-layout">
          {mobileFiltersOpen && (
            <button
              type="button"
              className="products-filter-backdrop"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
            />
          )}

          <aside
            data-aos="fade-right"
            className={`products-sidebar ${
              mobileFiltersOpen ? "products-sidebar-open" : ""
            }`}
          >
            <div className="products-sidebar-heading" data-aos="fade-right">
              <div>
                <SlidersHorizontal size={17} />
                <h3>Filters</h3>
              </div>

              <button
                type="button"
                className="products-reset-btn"
                onClick={resetFilters}
              >
                Reset all
              </button>

              <button
                type="button"
                className="products-sidebar-close"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>

            <div className="products-filter-group" data-aos="fade-right">
              <div className="products-category-heading" data-aos="fade-right">
                <h4>Categories</h4>
                <span>{categories.length + 1} categories</span>
              </div>

              <div className="products-category-list">
                <button
                  type="button"
                  className={`products-category-option ${
                    selectedCategory === "All" ? "active" : ""
                  }`}
                  onClick={() => changeCategory("All")}
                >
                  <span>All Products</span>
                </button>

                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    className={`products-category-option ${
                      selectedCategory === category ? "active" : ""
                    }`}
                    onClick={() => changeCategory(category)}
                  >
                    <span>{category}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="products-filter-divider" />

            <div className="products-filter-group" data-aos="zoom-in">
              <div className="products-filter-title-row">
                <h4>Price range</h4>
                <strong>₹{minPrice} – ₹{maxPrice}</strong>
              </div>
              <div className="products-price-inputs">
                <label><span>Min price</span><div>₹<input type="number" min="1" max={maxPrice} value={minPrice} onChange={(e) => setMinPrice(Math.max(1, Math.min(Number(e.target.value || 1), maxPrice)))} /></div></label>
                <label><span>Max price</span><div>₹<input type="number" min={minPrice} max="10000" value={maxPrice} onChange={(e) => setMaxPrice(Math.min(10000, Math.max(minPrice, Number(e.target.value || minPrice))))} /></div></label>
              </div>
              <input className="products-price-range" type="range" min={minPrice} max="10000" step="10" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
              <div className="products-price-labels"><span>₹{minPrice} <small>Min</small></span><span>₹10,000 <small>Max</small></span></div>
            </div>

            <div className="products-filter-divider" />

            <div className="products-filter-group" data-aos="fade-left">
              <h4>Location</h4>
              <div className="products-filter-input-wrap">
                <MapPin size={14} />
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="City or state..."
                />
              </div>
            </div>

            <div className="products-filter-divider" />

            <div className="products-filter-group" data-aos="flip-up">
              <h4>Availability</h4>
              <select
                className="products-filter-select"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
              >
                <option value="all">All products</option>
                <option value="in-stock">Available</option>
                <option value="out-of-stock">Unavailable</option>
              </select>
            </div>

            <div className="products-filter-divider" />

            <div className="products-filter-group" data-aos="fade-up">
              <h4>Farm name</h4>
              <div className="products-filter-input-wrap">
                <Tractor size={15} />
                <input
                  type="text"
                  value={farmFilter}
                  onChange={(e) => setFarmFilter(e.target.value)}
                  placeholder="Search farm name..."
                />
              </div>
            </div>

            <div className="products-filter-divider" />

            <div className="products-sidebar-note" data-aos="zoom-in">
              <Sprout size={17} />
              <p>
                Every purchase supports our local farming community.
              </p>
            </div>
          </aside>

          <div className="products-results">
            <div className="products-results-heading" data-aos="fade-left">
              <div>
                <h3>
                  {selectedCategory === "All"
                    ? "All Products"
                    : selectedCategory}
                </h3>

                <p>
                  Showing <strong>{filteredProducts.length}</strong> fresh finds
                  {search && <> for <strong>“{search}”</strong></>}
                </p>
              </div>

              {selectedCategory !== "All" && (
                <button
                  type="button"
                  className="products-active-filter"
                  onClick={() => changeCategory("All")}
                >
                  {selectedCategory} <X size={13} />
                </button>
              )}
            </div>

            {visibleProducts.length > 0 ? (
              <>
                <div className="products-grid" data-aos="fade-up">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={addToCart}
                      onViewDetails={handleViewDetails}
                      isWishlisted={wishlist.includes(product.id)}
                      isAddedToCart={cart.some((item) => item.id === product.id)}
                      onToggleWishlist={toggleWishlist}
                      animationDelay={Math.min(index, 8) * 55}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="products-pagination" data-aos="zoom-in">
                    <span className="products-page-info">
                      Page {currentPage} of {totalPages}
                    </span>

                    <div className="products-page-controls">
                      <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                        aria-label="Previous page"
                      >
                        <ChevronLeft size={16} />
                      </button>

                      {pageNumbers.map((page) => (
                        <button
                          type="button"
                          key={page}
                          className={currentPage === page ? "active" : ""}
                          onClick={() => {
                            setCurrentPage(page);
                            document
                              .querySelector(".products-results-heading")
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "start"
                              });
                          }}
                        >
                          {page}
                        </button>
                      ))}

                      <button
                        type="button"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                        aria-label="Next page"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="products-empty">
                <span><Search size={25} /></span>
                <h3>No products found</h3>
                <p>
                  We couldn't find anything matching your filters.
                  Try changing your search or category.
                </p>
                <button type="button" onClick={resetFilters}>
                  Clear all filters <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>


      <section className="products-signoff" data-aos="zoom-in">
        <span />
        <p data-aos="zoom-in">Good food. Good people. Good roots.</p>
        <span />
      </section>
    </main>
  );
}
