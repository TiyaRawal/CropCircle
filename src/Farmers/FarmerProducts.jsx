
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/AxiosConfig";
import {
    Sprout,
    Plus,
    ArrowUpRight,
    Package,
    CircleCheck,
    CircleAlert,
    TrendingUp,
    Search,
    SlidersHorizontal,
    ChevronDown,
    CalendarDays,
    MapPin,
    Truck,
    Store,
    Banknote,
    CreditCard,
    Pencil,
    Trash2,
    Leaf,
    PackageCheck
} from "lucide-react";
import "../Styles/Farmers/FarmerProducts.css";

function FarmerProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [selectedStatus, setSelectedStatus] = useState("All Status");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get("/farmers/products");

                const fetchedProducts = response.data.products || [];

                const formattedProducts = fetchedProducts.map((product) => {
                    const fulfilmentValue =
                        product.fulfilment || product.fulfillment || [];

                    const paymentValue = product.payment || [];

                    const fulfilment = Array.isArray(fulfilmentValue)
                        ? fulfilmentValue
                        : [fulfilmentValue];

                    const payment = Array.isArray(paymentValue)
                        ? paymentValue
                        : [paymentValue];

                    const productImage = Array.isArray(product.images)
                        ? (
                            typeof product.images[0] === "string"
                                ? product.images[0]
                                : product.images[0]?.url ||
                                  product.images[0]?.secure_url
                        )
                        : typeof product.images === "string"
                            ? product.images
                            : product.image;

                    const quantity = Number(product.quantity) || 0;

                    const availability =
                        typeof product.availability === "string"
                            ? product.availability
                            : "Available";

                    const category =
                        typeof product.category === "string"
                            ? product.category
                            : "Other";

                    const location =
                        product.farmAddress ||
                        product.farmLocation ||
                        product.location;

                    const formattedLocation =
                        typeof location === "object" && location !== null
                            ? [
                                location.address,
                                location.city,
                                location.state
                            ].filter(Boolean).join(", ")
                            : location || "—";

                    return {
                        id: product._id || product.id,
                        name:
                            product.productName ||
                            product.productItem ||
                            product.name ||
                            "Unnamed Product",
                        category,
                        image:
                            productImage ||
                            "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700",
                        price: Number(product.price) || 0,
                        quantity,
                        unit:
                            product.quantityUnit ||
                            product.priceUnit ||
                            "Kg",
                        harvestDate: product.harvestDate || "—",
                        location: formattedLocation,
                        delivery: fulfilment.some(
                            (item) =>
                                typeof item === "string" &&
                                item.toLowerCase() === "delivery"
                        ),
                        pickup: fulfilment.some(
                            (item) =>
                                typeof item === "string" &&
                                item.toLowerCase() === "pickup"
                        ),
                        cash: payment.some(
                            (item) =>
                                typeof item === "string" &&
                                ["cash", "offline"].includes(item.toLowerCase())
                        ),
                        online: payment.some(
                            (item) =>
                                typeof item === "string" &&
                                item.toLowerCase() === "online"
                        ),
                        status:
                            quantity <= 0
                                ? "Out of Stock"
                                : availability
                    };
                });

                setProducts(formattedProducts);

            } catch (error) {
                console.log(
                    "Fetch Products Error:",
                    error.response?.data || error.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({
                duration: 800,
                easing: "ease-out-cubic",
                once: true,
                offset: 45,
                delay: 40,
                mirror: false
            });

            window.AOS.refresh();
        }
    }, []);

    const totalProducts = products.length;

    const availableProducts = products.filter(
        (product) => product.status === "Available"
    ).length;

    const outOfStockProducts = products.filter(
        (product) => product.status === "Out of Stock"
    ).length;

    const totalQuantity = products.reduce(
        (total, product) => total + Number(product.quantity || 0),
        0
    );

    const categories = [
        "All Categories",
        ...new Set(products.map((product) => product.category))
    ];

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch =
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory =
                selectedCategory === "All Categories" ||
                product.category === selectedCategory;

            const matchesStatus =
                selectedStatus === "All Status" ||
                product.status === selectedStatus;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [products, searchTerm, selectedCategory, selectedStatus]);

    useEffect(() => {
        if (window.AOS) {
            window.AOS.refreshHard();
        }
    }, [filteredProducts.length, searchTerm, selectedCategory, selectedStatus]);

    const deleteProduct = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/farmers/products/${id}`);

            setProducts((previousProducts) =>
                previousProducts.filter((product) => product.id !== id)
            );

        } catch (error) {
            console.log(
                "Delete Product Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to delete product. Please try again."
            );
        }
    };

    const clearFilters = () => {
        setSearchTerm("");
        setSelectedCategory("All Categories");
        setSelectedStatus("All Status");
    };

    return (
        <main className="farmer-products-page">
            <div className="farmer-products-container">

                <section
                    className="farmer-products-heading"
                    data-aos="fade-up"
                >
                    <div className="farmer-products-heading-content">
                        <span className="farmer-products-eyebrow">
                            <Sprout size={17} />
                            Farm Management
                        </span>

                        <h1>My Products</h1>

                        <p>
                            Manage your harvest, update listings and keep your
                            farm produce ready for buyers.
                        </p>
                    </div>

                    <Link
                        to="/farmer/addproduct"
                        className="farmer-add-product-btn"
                        data-aos="fade-left"
                        data-aos-delay="120"
                    >
                        <Plus size={21} />
                        <span>Add New Product</span>
                        <ArrowUpRight size={17} />
                    </Link>
                </section>

                <section className="farmer-products-stats">

                    <div
                        className="farmer-product-stat-card"
                        data-aos="fade-up"
                        data-aos-delay="50"
                    >
                        <div className="farmer-stat-icon stat-green">
                            <Package size={25} />
                        </div>

                        <div className="farmer-stat-info">
                            <span>Total Products</span>
                            <h3>{totalProducts}</h3>
                            <p>Products listed</p>
                        </div>
                    </div>

                    <div
                        className="farmer-product-stat-card"
                        data-aos="fade-up"
                        data-aos-delay="120"
                    >
                        <div className="farmer-stat-icon stat-yellow">
                            <CircleCheck size={25} />
                        </div>

                        <div className="farmer-stat-info">
                            <span>Available</span>
                            <h3>{availableProducts}</h3>
                            <p>Ready for orders</p>
                        </div>
                    </div>

                    <div
                        className="farmer-product-stat-card"
                        data-aos="fade-up"
                        data-aos-delay="190"
                    >
                        <div className="farmer-stat-icon stat-red">
                            <CircleAlert size={25} />
                        </div>

                        <div className="farmer-stat-info">
                            <span>Out of Stock</span>
                            <h3>{outOfStockProducts}</h3>
                            <p>Need restocking</p>
                        </div>
                    </div>

                    <div
                        className="farmer-product-stat-card"
                        data-aos="fade-up"
                        data-aos-delay="260"
                    >
                        <div className="farmer-stat-icon stat-sage">
                            <TrendingUp size={25} />
                        </div>

                        <div className="farmer-stat-info">
                            <span>Total Quantity</span>
                            <h3>
                                {totalQuantity}
                                <small>Kg</small>
                            </h3>
                            <p>Current inventory</p>
                        </div>
                    </div>

                </section>

                <section
                    className="farmer-products-toolbar"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    <div className="farmer-product-search">
                        <Search size={21} />

                        <input
                            type="text"
                            placeholder="Search your products..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                        />
                    </div>

                    <div className="farmer-product-filters">

                        <div className="farmer-product-select-wrap">
                            <SlidersHorizontal size={19} />

                            <select
                                value={selectedCategory}
                                onChange={(event) =>
                                    setSelectedCategory(event.target.value)
                                }
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>

                            <ChevronDown size={17} />
                        </div>

                        <div className="farmer-product-select-wrap status-select">
                            <select
                                value={selectedStatus}
                                onChange={(event) =>
                                    setSelectedStatus(event.target.value)
                                }
                            >
                                <option value="All Status">All Status</option>
                                <option value="Available">Available</option>
                                <option value="Out of Stock">Out of Stock</option>
                            </select>

                            <ChevronDown size={17} />
                        </div>

                    </div>
                </section>

                <section
                    className="farmer-inventory-heading"
                    data-aos="fade-up"
                >
                    <div>
                        <span className="farmer-products-eyebrow">
                            Your Inventory
                        </span>

                        <h2>Listed Produce</h2>

                        <p>
                            Showing {filteredProducts.length} of {totalProducts} products
                        </p>
                    </div>

                    <span className="farmer-inventory-note">
                        Fresh listings, managed by you
                    </span>
                </section>

                <section className="farmer-products-list">

                    {loading ? (
                        <div className="farmer-products-empty">
                            <div className="farmer-empty-icon">
                                <Package size={35} />
                            </div>

                            <h3>Loading products...</h3>

                            <p>Please wait while we fetch your products.</p>
                        </div>

                    ) : filteredProducts.length > 0 ? (
                        filteredProducts.map((product, index) => (
                            <article
                                className="farmer-product-card"
                                key={product.id}
                                data-aos="fade-up"
                                data-aos-delay={Math.min(index * 100, 300)}
                            >
                                <div
                                    className="farmer-product-image-wrap"
                                    data-aos="zoom-in"
                                    data-aos-delay={index * 60}
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="farmer-product-image"
                                    />

                                    <span className="farmer-product-category">
                                        {product.category}
                                    </span>
                                </div>

                                <div
                                    className="farmer-product-information"
                                    data-aos="fade-up"
                                    data-aos-delay={index * 60 + 80}
                                >
                                    <div className="farmer-product-title-row">
                                        <h3>{product.name}</h3>

                                        <span
                                            className={`farmer-product-status ${
                                                product.status === "Available"
                                                    ? "status-available"
                                                    : "status-out"
                                            }`}
                                        >
                                            <span></span>
                                            {product.status}
                                        </span>
                                    </div>

                                    <div className="farmer-product-meta">
                                        <span>
                                            <CalendarDays size={19} />
                                            {product.harvestDate}
                                        </span>

                                        <span>
                                            <MapPin size={20} />
                                            {product.location}
                                        </span>
                                    </div>

                                    <div className="farmer-product-divider"></div>

                                    <div className="farmer-product-options">

                                        <div className="farmer-product-option-group">
                                            <span className="farmer-option-label">
                                                Fulfilment
                                            </span>

                                            <div className="farmer-option-values">
                                                {product.delivery && (
                                                    <span>
                                                        <Truck size={19} />
                                                        Delivery
                                                    </span>
                                                )}

                                                {product.pickup && (
                                                    <span>
                                                        <Store size={19} />
                                                        Pickup
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="farmer-product-option-group">
                                            <span className="farmer-option-label">
                                                Payment
                                            </span>

                                            <div className="farmer-option-values">
                                                {product.cash && (
                                                    <span>
                                                        <Banknote size={19} />
                                                        Cash
                                                    </span>
                                                )}

                                                {product.online && (
                                                    <span>
                                                        <CreditCard size={19} />
                                                        Online
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <div
                                    className="farmer-product-side"
                                    data-aos="fade-left"
                                    data-aos-delay={index * 60 + 120}
                                >
                                    <div className="farmer-product-price">
                                        <span>Price / {product.unit}</span>
                                        <h3>₹{product.price}</h3>
                                        <p>
                                            {product.quantity} {product.unit} available
                                        </p>
                                    </div>

                                    <div className="farmer-product-card-actions">

                                        <Link
                                            to={`/farmer/viewproductdetails/${product.id}`}
                                            state={{ product }}
                                            className="farmer-product-view-btn"
                                        >
                                            View Details
                                        </Link>

                                        <Link
                                            to={`/farmer/updateproduct/${product.id}`}
                                            state={{ product }}
                                            className="farmer-product-edit-btn"
                                            title="Edit product"
                                            aria-label="Edit product"
                                        >
                                            <Pencil size={18} />
                                        </Link>

                                        <button
                                            className="farmer-product-delete-btn"
                                            onClick={() =>
                                                deleteProduct(product.id)
                                            }
                                            title="Delete product"
                                            aria-label="Delete product"
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                    </div>
                                </div>
                            </article>
                        ))

                    ) : (
                        <div
                            className="farmer-products-empty"
                            data-aos="zoom-in"
                        >
                            <div className="farmer-empty-icon">
                                <PackageCheck size={35} />
                            </div>

                            <h3>No products found</h3>

                            <p>
                                Try changing your search or filters to find
                                the products you are looking for.
                            </p>

                            <button onClick={clearFilters}>
                                Clear Filters
                            </button>
                        </div>
                    )}

                </section>

                <section
                    className="farmer-products-bottom-note"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    <div className="farmer-bottom-note-icon">
                        <Leaf size={22} />
                    </div>

                    <div>
                        <h4>Keep your inventory fresh</h4>
                        <p>
                            Update your product quantity and availability regularly
                            so buyers can reserve your latest harvest.
                        </p>
                    </div>
                </section>

            </div>
        </main>
    );
}

export default FarmerProducts;
