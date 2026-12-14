
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    ShoppingCart,
    MapPin,
    Truck,
    Store,
    ShieldCheck,
    Minus,
    Plus,
    CheckCircle2,
    Heart,
    Wallet,
    CreditCard,
    PackageCheck
} from "lucide-react";
import api from "../utils/AxiosConfig";
import "../Styles/Buyers/BuyerViewDetails.css";

function BuyerViewDetails() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [activeTab, setActiveTab] = useState("details");
    const [cartLoading, setCartLoading] = useState(false);

    useEffect(() => {
        let getProductDetails = async () => {
            let token = localStorage.getItem("buyerToken");

            if (!token) {
                navigate("/buyerlogin", { replace: true });
                return;
            }

            try {
                setLoading(true);
                setError("");

                let response = await api.get(`/buyers/products/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    let productData = response.data.product;

                    let productImages = [];

                    if (Array.isArray(productData.images)) {
                        productImages = productData.images.map((image) => {
                            if (typeof image === "string") {
                                return image;
                            }

                            return image?.url || image?.secure_url || "";
                        }).filter(Boolean);
                    } else if (typeof productData.images === "string" && productData.images) {
                        productImages = [productData.images];
                    }

                    productData.images = productImages;

                    setProduct(productData);
                    setQuantity(Math.max(1, Number(productData.minOrder) || 1));
                    setSelectedImage(0);
                } else {
                    setError("Unable to load product details.");
                }

            } catch (e) {
                console.log(e);

                if (e.response?.status === 401 || e.response?.status === 403) {
                    localStorage.removeItem("buyerToken");
                    localStorage.removeItem("buyerData");
                    navigate("/buyerlogin", { replace: true });
                    return;
                }

                if (e.response?.status === 404) {
                    setError("This product could not be found.");
                } else {
                    setError("Something went wrong while loading product details.");
                }
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            getProductDetails();
        } else {
            setError("Product ID is missing.");
            setLoading(false);
        }
    }, [id, navigate]);

    const images = product?.images || [];

    const farmAddress =
        product?.farmAddress ||
        product?.farmLocation ||
        product?.location ||
        "Farm location not provided";

    const price = Number(product?.price) || 0;
    const minOrder = Number(product?.minOrder) || 1;
    const availableQuantity = Number(product?.quantity) || 0;
    const totalPrice = price * quantity;

    const fulfilment = Array.isArray(product?.fulfilment)
        ? product.fulfilment
        : product?.fulfilment
            ? [product.fulfilment]
            : [];

    const payment = Array.isArray(product?.payment)
        ? product.payment
        : product?.payment
            ? [product.payment]
            : [];

    const isAvailable = product?.availability === "Available";

    const decreaseQuantity = () => {
        setQuantity((prev) => Math.max(minOrder, prev - 1));
    };

    const increaseQuantity = () => {
        setQuantity((prev) =>
            Math.min(availableQuantity, prev + 1)
        );
    };

    const handleAddToCart = async (action) => {
        let token = localStorage.getItem("buyerToken");

        if (!token) {
            navigate("/buyerlogin", { replace: true });
            return;
        }

        try {
            setCartLoading(true);

            let response = await api.post(
                "/buyers/cart",
                {
                    productId: product._id,
                    quantity: quantity
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                navigate("/cart");
            }

        } catch (e) {
            console.log("Add to Cart Error:", e);

            if (e.response?.status === 401 || e.response?.status === 403) {
                localStorage.removeItem("buyerToken");
                localStorage.removeItem("buyerData");
                navigate("/buyerlogin", { replace: true });
                return;
            }

            alert(
                e.response?.data?.message ||
                "Unable to add product to cart."
            );

        } finally {
            setCartLoading(false);
        }
    };

    const handleBuyNow = () => {
        handleAddToCart("buy");
    };

    if (loading) {
        return (
            <main className="buyer-detail-page">
                <div className="buyer-detail-container">
                    <div className="buyer-detail-content-card">
                        <h3>Loading product details...</h3>
                        <p>Please wait while we fetch product information.</p>
                    </div>
                </div>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="buyer-detail-page">
                <div className="buyer-detail-container">
                    <div className="buyer-detail-content-card">
                        <h3>Product Details</h3>
                        <p>{error || "Product not found."}</p>
                        <Link to="/products">
                            <ArrowLeft size={16} /> Back to Products
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="buyer-detail-page">
            <div className="buyer-detail-container">

                <div className="buyer-detail-breadcrumb">
                    <Link to="/products">
                        <ArrowLeft size={16} />
                        Back to Products
                    </Link>
                    <span>/</span>
                    <span>{product.category || "Products"}</span>
                    <span>/</span>
                    <strong>{product.productItem || product.productName}</strong>
                </div>

                <section className="buyer-detail-main">

                    <div className="buyer-detail-gallery buyer-animate-slide-left">
                        <div className="buyer-detail-main-image">
                            {images.length > 0 && (
                                <img
                                    key={images[selectedImage]}
                                    src={images[selectedImage]}
                                    alt={product.productName}
                                />
                            )}

                            <span className={`buyer-detail-stock ${isAvailable ? "in-stock" : "out-stock"}`}>
                                <span></span>
                                {product.availability || "Available"}
                            </span>

                            <button
                                className={`buyer-detail-wishlist ${isWishlisted ? "wishlisted" : ""}`}
                                onClick={() => setIsWishlisted(!isWishlisted)}
                                aria-label="Add to wishlist"
                            >
                                <Heart size={19} fill={isWishlisted ? "currentColor" : "none"} />
                            </button>
                        </div>

                        <div className="buyer-detail-thumbnails">
                            {images.map((image, index) => (
                                <button
                                    key={index}
                                    className={`buyer-detail-thumb buyer-thumb-${index + 1} ${selectedImage === index ? "active" : ""}`}
                                    onClick={() => setSelectedImage(index)}
                                >
                                    <img src={image} alt={`${product.productName} ${index + 1}`} />
                                </button>
                            ))}
                        </div>

                        <div className="buyer-detail-farm-location buyer-animate-zoom">
                            <div className="buyer-detail-location-icon">
                                <MapPin size={21} />
                            </div>
                            <div>
                                <span>Farm Location</span>
                                <strong>{farmAddress}</strong>
                                <small>{product.farmName || "Local Farm"}</small>
                            </div>
                        </div>
                    </div>

                    <div className="buyer-detail-info buyer-animate-slide-right">
                        <div className="buyer-detail-category buyer-animate-rotate">
                            <span>{product.category || "Farm Produce"}</span>
                            <span className="buyer-detail-category-line"></span>
                        </div>

                        <h1 className="buyer-animate-blur">
                            {product.productName || product.productItem}
                        </h1>

                        <div className="buyer-detail-farm-byline buyer-animate-pop">
                            <Store size={16} />
                            <span>Sold by</span>
                            <strong>{product.farmName || "Local Farm"}</strong>
                        </div>

                        <p className="buyer-detail-description buyer-animate-fade">
                            {product.description || "Fresh produce directly sourced from a local farm."}
                        </p>

                        <div className="buyer-detail-price-panel buyer-animate-zoom">
                            <div>
                                <span className="buyer-detail-price-label">
                                    Price per {product.priceUnit || "unit"}
                                </span>
                                <div className="buyer-detail-price">
                                    <span>₹</span>{price}
                                    <small> / {product.priceUnit || "unit"}</small>
                                </div>
                            </div>

                            <div className="buyer-detail-price-side">
                                <span className="buyer-detail-price-dot"></span>
                                {isAvailable ? "Ready to order" : "Currently unavailable"}
                            </div>
                        </div>

                        <div className="buyer-detail-quantity-section buyer-animate-slide-right">
                            <div className="buyer-detail-quantity-heading">
                                <div>
                                    <strong>Select Quantity</strong>
                                    <span>
                                        Minimum order: {minOrder} {product.minOrderUnit || product.quantityUnit || "unit"}
                                    </span>
                                </div>
                                <span className="buyer-detail-available">
                                    {product.quantity || "—"} {product.quantityUnit || "available"}
                                </span>
                            </div>

                            <div className="buyer-detail-quantity-control">
                                <button onClick={decreaseQuantity} disabled={quantity <= minOrder}>
                                    <Minus size={16} />
                                </button>
                                <strong>{quantity}</strong>
                                <span>{product.quantityUnit || product.priceUnit || "unit"}</span>
                                <button
                                    onClick={increaseQuantity}
                                    disabled={availableQuantity <= 0 || quantity >= availableQuantity}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="buyer-detail-total buyer-animate-flip">
                            <span>Estimated product total</span>
                            <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
                        </div>

                        <div className="buyer-detail-actions buyer-animate-pop">
                            <button
                                className="buyer-detail-add-cart"
                                onClick={() => handleAddToCart("add")}
                                disabled={!isAvailable || availableQuantity < minOrder || cartLoading}
                            >
                                <ShoppingCart size={18} />
                                {cartLoading ? "Adding..." : "Add to Cart"}
                            </button>

                            <button
                                className="buyer-detail-buy-now"
                                onClick={handleBuyNow}
                                disabled={!isAvailable || availableQuantity < minOrder || cartLoading}
                            >
                                {cartLoading ? "Please wait..." : "Buy Now"}
                                <ArrowRight size={17} />
                            </button>
                        </div>

                        <div className="buyer-detail-payment-summary buyer-animate-fade">
                            <ShieldCheck size={17} />
                            <span>Secure order with farm-selected payment options</span>
                        </div>
                    </div>
                </section>

                <section className="buyer-detail-lower">

                    <div className="buyer-detail-content-card buyer-animate-flip">
                        <div className="buyer-detail-tabs">
                            <button
                                className={activeTab === "details" ? "active" : ""}
                                onClick={() => setActiveTab("details")}
                            >
                                Product Details
                            </button>
                            <button
                                className={activeTab === "farm" ? "active" : ""}
                                onClick={() => setActiveTab("farm")}
                            >
                                About the Farm
                            </button>
                        </div>

                        {activeTab === "details" ? (
                            <div className="buyer-detail-tab-content" key="details">
                                <h3>Product Information</h3>
                                <p>{product.description || "Fresh produce directly sourced from a local farm."}</p>

                                <div className="buyer-detail-spec-grid">
                                    <div className="buyer-stagger-1">
                                        <span>Category</span>
                                        <strong>{product.category || "Not specified"}</strong>
                                    </div>
                                    <div className="buyer-stagger-2">
                                        <span>Product</span>
                                        <strong>{product.productItem || product.productName}</strong>
                                    </div>
                                    <div className="buyer-stagger-3">
                                        <span>Minimum Order</span>
                                        <strong>{minOrder} {product.minOrderUnit || product.quantityUnit || "unit"}</strong>
                                    </div>
                                    <div className="buyer-stagger-4">
                                        <span>Availability</span>
                                        <strong>{product.availability || "Available"}</strong>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="buyer-detail-tab-content buyer-detail-farm-tab" key="farm">
                                <div className="buyer-detail-farm-avatar">
                                    <Store size={25} />
                                </div>
                                <div>
                                    <h3>{product.farmName || "Local Farm"}</h3>
                                    <p>
                                        {product.farmerName || "Farm Owner"} offers produce directly to buyers through CropCircle.
                                    </p>
                                    <span>
                                        <MapPin size={15} />
                                        {farmAddress}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    <aside className="buyer-detail-options-card buyer-animate-zoom">

                        <div className="buyer-detail-options-heading">
                            <div className="buyer-detail-options-heading-icon">
                                <PackageCheck size={21} />
                            </div>
                            <div>
                                <h3>Order & Payment Options</h3>
                                <p>Available options for this product</p>
                            </div>
                        </div>

                        <div className="buyer-detail-options-grid">

                            <div className="buyer-detail-option-section buyer-animate-slide-left">
                                <div className="buyer-detail-option-title">
                                    <Truck size={17} />
                                    <strong>Fulfilment Methods</strong>
                                </div>

                                <div className="buyer-detail-option-list">
                                    {fulfilment.includes("Delivery") && (
                                        <div className="buyer-detail-option-item buyer-stagger-1">
                                            <span className="buyer-detail-option-icon delivery">
                                                <Truck size={19} />
                                            </span>
                                            <div className="buyer-detail-option-text">
                                                <strong>Home Delivery</strong>
                                                <span>Get your order delivered to your address</span>
                                                <small>Delivery charge: ₹{product.deliveryCharge || "0"}</small>
                                            </div>
                                            <CheckCircle2 size={18} className="buyer-detail-option-check" />
                                        </div>
                                    )}

                                    {fulfilment.includes("Pickup") && (
                                        <div className="buyer-detail-option-item buyer-stagger-2">
                                            <span className="buyer-detail-option-icon pickup">
                                                <Store size={19} />
                                            </span>
                                            <div className="buyer-detail-option-text">
                                                <strong>Farm Pickup</strong>
                                                <span>Collect your order directly from the farm</span>
                                                <small>Pickup location shown below</small>
                                            </div>
                                            <CheckCircle2 size={18} className="buyer-detail-option-check" />
                                        </div>
                                    )}

                                    {fulfilment.length === 0 && (
                                        <p className="buyer-detail-no-options">
                                            Fulfilment options have not been provided by the farm.
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="buyer-detail-option-section buyer-animate-slide-right">
                                <div className="buyer-detail-option-title">
                                    <Wallet size={17} />
                                    <strong>Accepted Payment Methods</strong>
                                </div>

                                <div className="buyer-detail-payment-methods">
                                    {payment.includes("Cash") && (
                                        <div className="buyer-detail-payment-method buyer-stagger-1">
                                            <span className="cash-payment">
                                                <Wallet size={18} />
                                            </span>
                                            <div>
                                                <strong>Cash Payment</strong>
                                                <small>Pay in cash as per order arrangement</small>
                                            </div>
                                            <CheckCircle2 size={17} />
                                        </div>
                                    )}

                                    {payment.includes("Online") && (
                                        <div className="buyer-detail-payment-method buyer-stagger-2">
                                            <span className="online-payment">
                                                <CreditCard size={18} />
                                            </span>
                                            <div>
                                                <strong>Online Payment</strong>
                                                <small>Digital payment option</small>
                                            </div>
                                            <CheckCircle2 size={17} />
                                        </div>
                                    )}

                                    {payment.length === 0 && (
                                        <p className="buyer-detail-no-options">
                                            Payment methods have not been provided by the farm.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="buyer-detail-address-box buyer-animate-pop">
                            <div className="buyer-detail-address-icon">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <span>Farm Address / Location</span>
                                <strong>{farmAddress}</strong>
                                <small>{product.farmName || "Local Farm"}</small>
                            </div>
                        </div>
                    </aside>
                </section>

                <div className="buyer-detail-bottom-note buyer-animate-slide-left">
                    <div className="buyer-detail-bottom-icon">
                        <Heart size={20} />
                    </div>
                    <div>
                        <strong>Support local farmers with every order.</strong>
                        <p>Discover more fresh produce available on CropCircle.</p>
                    </div>
                    <Link to="/products">
                        Explore Products <ArrowRight size={16} />
                    </Link>
                </div>

            </div>
        </main>
    );
}

export default BuyerViewDetails;
