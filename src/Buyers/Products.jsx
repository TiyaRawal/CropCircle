
import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import {
  Search,
  X,
  SlidersHorizontal,
  ShoppingCart,
  ShoppingBag,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sprout,
  Check,
  Heart,
  Star,
  Tractor,
  LockKeyhole
} from "lucide-react";

import api from "../utils/AxiosConfig";
import CheckToken from "../utils/CheckToken";
import "../Styles/Buyers/Products.css";

const fallbackImages = {
  Vegetables: "photo-1546094096-0df4bcaaa337",
  Fruits: "photo-1553279768-865429fa0078",
  "Grains & Pulses": "photo-1574323347407-f5e1ad6d020b",
  "Leafy Greens": "photo-1576045057995-568f588f82fb",
  Dairy: "photo-1563636619-e9143da7973b",
  "Dairy Products": "photo-1563636619-e9143da7973b",
  "Herbs & Spices": "photo-1615485500704-8e990f9900f2",
  "Dry Fruits": "photo-1508061253366-f7da158b6d46",
  Seeds: "photo-1501004318641-b39e6451bec6",
  "Organic Produce": "photo-1542838132-92c53300491e",
  Flowers: "photo-1490750967868-88aa4486c946",
  Mushrooms: "photo-1504545102780-26774c1bb073",
  Honey: "photo-1587049352851-8d4e89133924",
  Oils: "photo-1474979266404-7eaacbcd87c5",
  "Flour & Atta": "photo-1627485937980-221c88ac04f9",
  "Jaggery & Sugar": "photo-1601050690597-df0568f70950",
  Pickles: "photo-1589135233689-6c4b4f6f4b12",
  "Plantation Crops": "photo-1500382017468-9049fed747ef",
  "Other Essentials": "photo-1543168256-418811576931"
};

const imageUrl = (image) => {
  if (!image) {
    image = fallbackImages["Other Essentials"];
  }

  if (image.startsWith("http")) {
    return image;
  }

  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=85`;
};

const formatProduct = (product) => {
  let category = product.category || "Other Essentials";

  if (category === "Dairy") {
    category = "Dairy Products";
  }

  let productImage = "";

  if (Array.isArray(product.images) && product.images.length > 0) {
    let firstImage = product.images[0];

    if (typeof firstImage === "string") {
      productImage = firstImage;
    } else {
      productImage = firstImage?.url || firstImage?.secure_url || "";
    }
  } else if (typeof product.images === "string") {
    productImage = product.images;
  }

  return {
    id: String(product._id),
    productName:
      product.productName ||
      product.customItem ||
      product.productItem ||
      "Farm Product",
    category: category,
    price: Number(product.price) || 0,
    unit: product.priceUnit || product.quantityUnit || "kg",
    availableQuantity: Number(product.quantity) || 0,
    farmerName: product.farmerName || "Local Farmer",
    farmLocation:
      product.farmLocation || product.location || "Location not provided",
    image:
      productImage ||
      fallbackImages[category] ||
      fallbackImages["Other Essentials"],
    description: product.description || "Fresh produce directly from local farms.",
    harvestLabel: product.quality || "Farm fresh",
    isAvailable: product.availability === "Available",
    rating: Number(product.rating) || 0,
    popularity: Number(product.popularity) || 0,
    createdAt: product.createdAt || product.updatedAt || "",
    rawProduct: product
  };
};

const ITEMS_PER_PAGE = 25;

function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  isWishlisted,
  isAddedToCart,
  isAddingToCart,
  onToggleWishlist,
  animationDelay = 0
}) {
  const isAvailable = product.isAvailable && product.availableQuantity > 0;

  return (
    <article
      className="product-card"
      data-aos={
        ["fade-up", "zoom-in", "fade-right", "flip-up", "fade-left"][
          Math.floor(animationDelay / 55) % 5
        ]
      }
      data-aos-delay={animationDelay}
    >
      <div className="product-card-image-wrap">
        <img
          src={imageUrl(product.image)}
          alt={product.productName}
          className="product-card-image"
          loading="lazy"
        />

        <span
          className={`product-image-availability ${
            isAvailable ? "available" : "unavailable"
          }`}
        >
          <span /> {isAvailable ? "Available" : "Unavailable"}
        </span>

        <button
          type="button"
          className={`product-card-wishlist ${
            isWishlisted ? "wishlisted" : ""
          }`}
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

          {product.rating > 0 && (
            <span className="product-card-rating">
              <Star size={13} fill="currentColor" />
              {product.rating}
            </span>
          )}
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className={`product-add-btn ${isAddedToCart ? "is-added" : ""}`}
            onClick={() => onAddToCart(product)}
            disabled={!isAvailable || isAddedToCart || isAddingToCart}
          >
            {isAddingToCart ? (
              "Adding..."
            ) : isAddedToCart ? (
              <>
                <Check size={16} />
                Added
              </>
            ) : (
              <>
                <ShoppingCart size={15} />
                Add to Cart
              </>
            )}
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

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [productsData, setProductsData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
  const [addingProduct, setAddingProduct] = useState("");
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    let getCategories = async () => {
      try {
        let response = await api.get("/categories");

        if (response.data.categories) {
          setCategories(
            response.data.categories.map((category) => category.name)
          );
        }
      } catch (e) {
        console.log("Error fetching categories:", e);
      }
    };

    getCategories();
  }, []);

  useEffect(() => {
    let getProducts = async () => {
      try {
        setLoading(true);
        setError("");

        let response = await api.get("/buyers/products");

        if (response.data.success) {
          let products = response.data.products.map(formatProduct);
          setProductsData(products);
        } else {
          setError("Unable to load products.");
        }
      } catch (e) {
        console.log(e);
        setError("Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  useEffect(() => {
    let getCart = async () => {
      if (!CheckToken("/buyers/cart")) {
        setCart([]);
        return;
      }

      try {
        let response = await api.get("/buyers/cart");

        if (response.data.success) {
          let cartIds = response.data.data.map((item) =>
            String(item._id)
          );

          setCart(cartIds);
        }
      } catch (e) {
        console.log("Error fetching cart:", e);
      }
    };

    getCart();
  }, []);

  useEffect(() => {
    let getWishlist = async () => {
      if (!CheckToken("/buyers/wishlist")) {
        setWishlist([]);
        return;
      }

      try {
        let response = await api.get("/buyers/wishlist");

        let wishlistIds = (response.data.products || []).map((product) =>
          String(product._id)
        );

        setWishlist(wishlistIds);
      } catch (e) {
        console.log("Error fetching wishlist:", e);

        if (e.response?.status === 401 || e.response?.status === 403) {
          setWishlist([]);
        }
      }
    };

    getWishlist();
  }, []);

  useEffect(() => {
    const category = searchParams.get("category") || "All";

    setSelectedCategory(
      categories.includes(category) ? category : "All"
    );
  }, [searchParams, categories]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    selectedCategory,
    minPrice,
    maxPrice,
    farmFilter,
    locationFilter,
    availability,
    sortBy
  ]);

  useEffect(() => {
    document.body.style.overflow = mobileFiltersOpen || loginModalOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFiltersOpen, loginModalOpen]);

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
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    result = result.filter(
      (p) => p.price >= minPrice && p.price <= maxPrice
    );

    if (farmFilter.trim()) {
      result = result.filter((p) =>
        p.farmerName
          .toLowerCase()
          .includes(farmFilter.trim().toLowerCase())
      );
    }

    if (locationFilter.trim()) {
      result = result.filter((p) =>
        p.farmLocation
          .toLowerCase()
          .includes(locationFilter.trim().toLowerCase())
      );
    }

    if (availability === "in-stock") {
      result = result.filter(
        (p) => p.isAvailable && p.availableQuantity > 0
      );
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
    productsData,
    search,
    selectedCategory,
    minPrice,
    maxPrice,
    farmFilter,
    locationFilter,
    availability,
    sortBy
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

    const refreshId = window.setTimeout(
      () => window.AOS.refreshHard(),
      80
    );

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

  const addToCart = async (product) => {
    if (!CheckToken("/buyers/cart")) {
      setLoginModalOpen(true);
      return;
    }

    if (!product.isAvailable || product.availableQuantity <= 0) {
      return;
    }

    if (cart.includes(String(product.id))) {
      return;
    }

    try {
      setAddingProduct(String(product.id));

      let response = await api.post("/buyers/cart", {
        productId: product.id,
        quantity: Math.max(1, Number(product.rawProduct.minOrder) || 1)
      });

      if (response.data.success) {
        setCart((previous) =>
          previous.includes(String(product.id))
            ? previous
            : [...previous, String(product.id)]
        );
      }

    } catch (e) {
      console.log("Add to Cart Error:", e);

      if (e.response?.status === 401 || e.response?.status === 403) {
        setLoginModalOpen(true);
        return;
      }

      alert(
        e.response?.data?.message ||
        "Unable to add product to cart."
      );

    } finally {
      setAddingProduct("");
    }
  };

  const handleViewDetails = (product) => {
    if (!CheckToken("/buyers/products")) {
      setLoginModalOpen(true);
      return;
    }

    navigate(`/buyer/viewdetails/${product.id}`, {
      state: {
        product: product.rawProduct
      }
    });
  };

  const toggleWishlist = async (productId) => {
    if (!CheckToken("/buyers/wishlist")) {
      setLoginModalOpen(true);
      return;
    }

    const id = String(productId);
    const exists = wishlist.includes(id);

    try {
      if (exists) {
        await api.delete(`/buyers/wishlist/${id}`);

        setWishlist((previous) =>
          previous.filter((item) => item !== id)
        );
      } else {
        await api.post("/buyers/wishlist", {
          productId: id
        });

        setWishlist((previous) =>
          previous.includes(id) ? previous : [...previous, id]
        );
      }
    } catch (e) {
      console.log("Wishlist Error:", e);

      if (e.response?.status === 401 || e.response?.status === 403) {
        setLoginModalOpen(true);
        return;
      }

      alert(
        e.response?.data?.message ||
        "Unable to update wishlist."
      );
    }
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

      {loginModalOpen && (
        <div
          onClick={() => setLoginModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 30, 20, 0.65)",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 9999
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fffdf8",
              width: "100%",
              maxWidth: "420px",
              padding: "35px 28px",
              borderRadius: "18px",
              textAlign: "center",
              position: "relative",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)"
            }}
          >
            <button
              type="button"
              onClick={() => setLoginModalOpen(false)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                border: "none",
                background: "#f1f1eb",
                borderRadius: "50%",
                width: "34px",
                height: "34px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                width: "65px",
                height: "65px",
                borderRadius: "50%",
                background: "#eaf1e8",
                color: "#174c32",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px"
              }}
            >
              <LockKeyhole size={28} />
            </div>

            <h3
              style={{
                color: "#174c32",
                fontSize: "23px",
                fontWeight: 700,
                marginBottom: "10px"
              }}
            >
              Login Required
            </h3>

            <p
              style={{
                color: "#686d66",
                fontSize: "14px",
                lineHeight: 1.7,
                marginBottom: "25px"
              }}
            >
              Please login to your buyer account to add products to your
              cart or wishlist and view product details.
            </p>

            <button
              type="button"
              onClick={() => navigate("/buyerlogin")}
              style={{
                width: "100%",
                border: "none",
                borderRadius: "8px",
                background: "#174c32",
                color: "#fff",
                padding: "13px 20px",
                fontSize: "15px",
                fontWeight: 600,
                cursor: "pointer",
                marginBottom: "12px"
              }}
            >
              Login Now
            </button>

            <button
              type="button"
              onClick={() => setLoginModalOpen(false)}
              style={{
                border: "none",
                background: "transparent",
                color: "#686d66",
                fontSize: "14px",
                fontWeight: 500,
                cursor: "pointer",
                padding: "8px"
              }}
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}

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
            <span
              className="products-hero-kicker"
              data-aos="fade-right"
              data-aos-delay="100"
            >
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

            <div
              className="products-hero-note"
              data-aos="zoom-in"
              data-aos-delay="340"
            >
              <span className="products-hero-note-icon">
                <ShoppingBag size={15} />
              </span>
              <span>Fresh picks. Fair prices. Local roots.</span>
            </div>
          </div>

          <div
            className="products-hero-bottom"
            data-aos="fade-up"
            data-aos-delay="420"
          >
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

        <div
          className="products-toolbar"
          data-aos="fade-up"
          data-aos-delay="100"
        >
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
            className="products-mobile-filter-btn"
            data-aos="zoom-in"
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
                <label>
                  <span>Min price</span>
                  <div>
                    ₹
                    <input
                      type="number"
                      min="1"
                      max={maxPrice}
                      value={minPrice}
                      onChange={(e) =>
                        setMinPrice(
                          Math.max(
                            1,
                            Math.min(Number(e.target.value || 1), maxPrice)
                          )
                        )
                      }
                    />
                  </div>
                </label>

                <label>
                  <span>Max price</span>
                  <div>
                    ₹
                    <input
                      type="number"
                      min={minPrice}
                      max="10000"
                      value={maxPrice}
                      onChange={(e) =>
                        setMaxPrice(
                          Math.min(
                            10000,
                            Math.max(
                              minPrice,
                              Number(e.target.value || minPrice)
                            )
                          )
                        )
                      }
                    />
                  </div>
                </label>
              </div>

              <input
                className="products-price-range"
                type="range"
                min={minPrice}
                max="10000"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />

              <div className="products-price-labels">
                <span>₹{minPrice} <small>Min</small></span>
                <span>₹10,000 <small>Max</small></span>
              </div>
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

            {loading ? (
              <div className="products-empty">
                <h3>Loading products...</h3>
                <p>Please wait while we fetch fresh products.</p>
              </div>
            ) : error ? (
              <div className="products-empty">
                <h3>Unable to load products</h3>
                <p>{error}</p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            ) : visibleProducts.length > 0 ? (
              <>
                <div className="products-grid" data-aos="fade-up">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={addToCart}
                      onViewDetails={handleViewDetails}
                      isWishlisted={wishlist.includes(product.id)}
                      isAddedToCart={cart.includes(String(product.id))}
                      isAddingToCart={addingProduct === String(product.id)}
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
                <span>
                  <Search size={25} />
                </span>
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

export default Products;
