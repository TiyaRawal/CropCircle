
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    ShoppingBag,
    Trash2,
    Plus,
    Minus,
    MapPin,
    ShieldCheck,
    Truck,
    Store,
    Package,
    CreditCard,
    Wallet,
    CheckCircle2
} from "lucide-react";
import api from "../utils/AxiosConfig";
import "../Styles/Buyers/BuyerCart.css";

const normalizeOptions = (options, fallback) => {
    if (!Array.isArray(options) || options.length === 0) return fallback;

    return options.map((option) => {
        const value = String(option).toLowerCase();

        if (value.includes("deliver")) return "Delivery";

        if (
            value.includes("pickup") ||
            value.includes("pick up") ||
            value.includes("in-person") ||
            value.includes("in person")
        ) return "Pickup";

        if (value.includes("online")) return "Online";

        if (value.includes("cash") || value.includes("offline")) return "Cash";

        return option;
    }).filter((option, index, array) => array.indexOf(option) === index);
};

const normalizeCartItem = (item) => {
    const fulfillmentOptions = normalizeOptions(
        item.fulfilment || item.fulfillmentOptions,
        []
    ).filter((option) => ["Delivery", "Pickup"].includes(option));

    const paymentOptions = normalizeOptions(
        item.payment || item.paymentOptions,
        []
    ).filter((option) => ["Online", "Cash"].includes(option));

    return {
        id: item._id,
        name: item.productName || item.name || "Fresh Produce",
        category: item.category || "Farm Produce",
        price: Number(item.price) || 0,
        unit: item.priceUnit || item.unit || "kg",
        quantity: Number(item.quantity) || 1,
        farmName: item.farmName || "Local Farm",
        location: item.location || "Location not available",
        image: item.images?.[0] || item.image || "",
        fulfillmentOptions,
        paymentOptions,
        fulfillment: item.fulfillment || "",
        payment: item.payment || ""
    };
};

function BuyerCart() {
    const location = useLocation();
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const addedProductRef = useRef(false);

    useEffect(() => {
        const fetchCart = async () => {
            try {
                if (location.state?.product && !addedProductRef.current) {
                    addedProductRef.current = true;

                    let product = location.state.product;

                    await api.post("/buyers/cart", {
                        productId: product._id || product.id,
                        quantity: Number(product.quantity) || 1
                    });
                }

                let response = await api.get("/buyers/cart");

                if (response.data.success) {
                    setCartItems(response.data.data.map(normalizeCartItem));
                }

            } catch (error) {
                console.log("Cart Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, [location.state]);

    useEffect(() => {
        if (!window.AOS) return;

        window.AOS.init({
            duration: 850,
            easing: "ease-out-cubic",
            once: false,
            mirror: true,
            offset: 65,
            anchorPlacement: "top-bottom"
        });

        const refreshTimer = setTimeout(() => {
            window.AOS?.refreshHard();
        }, 250);

        return () => clearTimeout(refreshTimer);
    }, []);

    useEffect(() => {
        window.AOS?.refreshHard();
    }, [cartItems.length]);

    const updateQuantity = async (id, change) => {
        let item = cartItems.find((item) => item.id === id);

        if (!item) return;

        let newQuantity = Math.max(1, item.quantity + change);

        if (newQuantity === item.quantity) return;

        try {
            let response = await api.put(`/buyers/cart/${id}`, {
                quantity: newQuantity
            });

            if (response.data.success) {
                setCartItems((items) =>
                    items.map((item) =>
                        item.id === id
                            ? { ...item, quantity: newQuantity }
                            : item
                    )
                );
            }

        } catch (error) {
            console.log("Quantity Update Error:", error);
            alert(error.response?.data?.message || "Unable to update quantity.");
        }
    };

    const removeItem = async (id) => {
        try {
            let response = await api.delete(`/buyers/cart/${id}`);

            if (response.data.success) {
                setCartItems((items) => items.filter((item) => item.id !== id));
            }

        } catch (error) {
            console.log("Remove Cart Error:", error);
            alert(error.response?.data?.message || "Unable to remove product.");
        }
    };

    const updateItemChoice = async (id, field, value) => {
        try {
            let response = await api.put(`/buyers/cart/${id}`, {
                [field]: value
            });

            if (response.data.success) {
                setCartItems((items) =>
                    items.map((item) =>
                        item.id === id
                            ? { ...item, [field]: value }
                            : item
                    )
                );
            }

        } catch (error) {
            console.log("Cart Choice Update Error:", error);
            alert(error.response?.data?.message || "Unable to update selection.");
        }
    };

    const subtotal = useMemo(
        () => cartItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        ),
        [cartItems]
    );

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const allChoicesSelected = cartItems.every(
        (item) => item.fulfillment && item.payment
    );

    const handleCheckout = () => {
        if (!allChoicesSelected) return;

        navigate("/buyer/checkout", {
            state: { cartItems, subtotal }
        });
    };

    if (loading) {
        return (
            <div className="buyer-cart-page">
                <div className="buyer-cart-container container-fluid">
                    <div className="buyer-cart-empty">
                        <ShoppingBag size={35} />
                        <h2>Loading your cart...</h2>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="buyer-cart-page">
            <div className="buyer-cart-container container-fluid">

                <div
                    className="buyer-cart-breadcrumb d-flex align-items-center"
                    data-aos="fade-right"
                    data-aos-duration="700"
                >
                    <button onClick={() => navigate("/products")}>
                        <ArrowLeft size={16} />
                        Continue Shopping
                    </button>
                    <span>/</span>
                    <span>Shopping Cart</span>
                </div>

                <div
                    className="buyer-cart-heading d-flex align-items-end justify-content-between"
                    data-aos="fade-up"
                    data-aos-delay="80"
                >
                    <div>
                        <span className="buyer-cart-eyebrow">
                            <ShoppingBag size={14} />
                            YOUR CART, YOUR CHOICE
                        </span>
                        <h1>Your Shopping Cart</h1>
                        <p>
                            Review your items and choose how you would like
                            to receive and pay for your order.
                        </p>
                    </div>

                    <div
                        className="buyer-cart-item-count"
                        data-aos="zoom-in"
                        data-aos-delay="250"
                    >
                        <ShoppingBag size={18} />
                        <span>
                            {totalItems} {totalItems === 1 ? "Item" : "Items"}
                        </span>
                    </div>
                </div>

                {cartItems.length > 0 ? (
                    <div className="buyer-cart-layout">

                        <section
                            className="buyer-cart-items-section"
                            data-aos="fade-right"
                            data-aos-delay="100"
                        >
                            <div className="buyer-cart-items-header d-flex align-items-center justify-content-between">
                                <div>
                                    <h2>Cart Items</h2>
                                    <p>Choose fulfilment and payment for each product</p>
                                </div>
                                <span>{cartItems.length} Products</span>
                            </div>

                            <div className="buyer-cart-items-list">
                                {cartItems.map((item, index) => (
                                    <article
                                        className="buyer-cart-item"
                                        key={item.id}
                                        data-aos="fade-up"
                                        data-aos-delay={index * 100}
                                        data-aos-duration="750"
                                    >
                                        <div className="buyer-cart-item-main">
                                            <div
                                                className="buyer-cart-product-image"
                                                data-aos="zoom-in"
                                                data-aos-delay={index * 100 + 100}
                                            >
                                                {item.image ? (
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = "none";
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="buyer-cart-image-placeholder">
                                                        <Package size={29} />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="buyer-cart-product-info">
                                                <span className="buyer-cart-category">
                                                    {item.category}
                                                </span>
                                                <h3>{item.name}</h3>

                                                <div className="buyer-cart-farm-info">
                                                    <Store size={13} />
                                                    <span>{item.farmName}</span>
                                                </div>

                                                <div className="buyer-cart-location">
                                                    <MapPin size={13} />
                                                    <span>{item.location}</span>
                                                </div>

                                                <div className="buyer-cart-mobile-price">
                                                    ₹{item.price} / {item.unit}
                                                </div>
                                            </div>

                                            <div
                                                className="buyer-cart-item-price"
                                                data-aos="flip-up"
                                                data-aos-delay={index * 100 + 150}
                                            >
                                                <span>Price</span>
                                                <strong>₹{item.price}</strong>
                                                <small>per {item.unit}</small>
                                            </div>

                                            <div className="buyer-cart-quantity">
                                                <span>Quantity</span>
                                                <div className="buyer-cart-quantity-control">
                                                    <button
                                                        aria-label="Decrease quantity"
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus size={13} />
                                                    </button>
                                                    <strong>{item.quantity}</strong>
                                                    <button
                                                        aria-label="Increase quantity"
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                    >
                                                        <Plus size={13} />
                                                    </button>
                                                </div>
                                                <small>{item.unit}</small>
                                            </div>

                                            <div
                                                className="buyer-cart-item-total"
                                                data-aos="flip-up"
                                                data-aos-delay={index * 100 + 200}
                                            >
                                                <span>Total</span>
                                                <strong>
                                                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                                </strong>
                                            </div>

                                            <button
                                                className="buyer-cart-remove"
                                                onClick={() => removeItem(item.id)}
                                                aria-label={`Remove ${item.name}`}
                                                title="Remove item"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div className="buyer-cart-item-choices">
                                            <div
                                                className="buyer-cart-choice-group"
                                                data-aos="fade-right"
                                                data-aos-delay="80"
                                            >
                                                <div className="buyer-cart-choice-heading">
                                                    <Truck size={16} />
                                                    <div>
                                                        <strong>Fulfilment Method</strong>
                                                        <span>How would you like to receive it?</span>
                                                    </div>
                                                </div>

                                                <div className="buyer-cart-choice-options">
                                                    {item.fulfillmentOptions.map((option) => (
                                                        <button
                                                            type="button"
                                                            key={option}
                                                            className={`buyer-cart-choice-option ${item.fulfillment === option ? "selected" : ""}`}
                                                            onClick={() =>
                                                                updateItemChoice(item.id, "fulfillment", option)
                                                            }
                                                        >
                                                            {option === "Delivery" ? (
                                                                <Truck size={16} />
                                                            ) : (
                                                                <Store size={16} />
                                                            )}
                                                            <span>{option}</span>
                                                            {item.fulfillment === option && (
                                                                <CheckCircle2
                                                                    size={15}
                                                                    className="buyer-cart-choice-check"
                                                                />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>

                                                {item.fulfillmentOptions.length === 0 && (
                                                    <span className="buyer-cart-no-option">
                                                        No fulfilment option available
                                                    </span>
                                                )}
                                            </div>

                                            <div
                                                className="buyer-cart-choice-group"
                                                data-aos="fade-left"
                                                data-aos-delay="120"
                                            >
                                                <div className="buyer-cart-choice-heading">
                                                    <CreditCard size={16} />
                                                    <div>
                                                        <strong>Payment Method</strong>
                                                        <span>Choose how you want to pay</span>
                                                    </div>
                                                </div>

                                                <div className="buyer-cart-choice-options">
                                                    {item.paymentOptions.map((option) => (
                                                        <button
                                                            type="button"
                                                            key={option}
                                                            className={`buyer-cart-choice-option ${item.payment === option ? "selected" : ""}`}
                                                            onClick={() =>
                                                                updateItemChoice(item.id, "payment", option)
                                                            }
                                                        >
                                                            {option === "Online" ? (
                                                                <CreditCard size={16} />
                                                            ) : (
                                                                <Wallet size={16} />
                                                            )}
                                                            <span>
                                                                {option === "Cash"
                                                                    ? "Cash on Pickup / Delivery"
                                                                    : "Online Payment"}
                                                            </span>
                                                            {item.payment === option && (
                                                                <CheckCircle2
                                                                    size={15}
                                                                    className="buyer-cart-choice-check"
                                                                />
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>

                                                {item.paymentOptions.length === 0 && (
                                                    <span className="buyer-cart-no-option">
                                                        No payment option available
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            <div
                                className="buyer-cart-bottom-note"
                                data-aos="flip-up"
                                data-aos-delay="150"
                            >
                                <div className="buyer-cart-note-icon">
                                    <ShoppingBag size={18} />
                                </div>
                                <div>
                                    <strong>Your order, your way.</strong>
                                    <p>
                                        Select the fulfilment and payment options offered
                                        by each farm before checkout.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <aside
                            className="buyer-cart-summary"
                            data-aos="fade-left"
                            data-aos-delay="180"
                        >
                            <div
                                className="buyer-cart-summary-heading"
                                data-aos="fade-down"
                            >
                                <h2>Order Summary</h2>
                                <span>{totalItems} items</span>
                            </div>

                            <div className="buyer-cart-summary-lines">
                                <div data-aos="fade-right" data-aos-delay="100">
                                    <span>Subtotal</span>
                                    <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                                </div>
                                <div data-aos="fade-left" data-aos-delay="180">
                                    <span>Delivery charges</span>
                                    <span className="buyer-cart-at-checkout">
                                        At checkout
                                    </span>
                                </div>
                            </div>

                            <div
                                className="buyer-cart-summary-total"
                                data-aos="zoom-in"
                                data-aos-delay="220"
                            >
                                <span>Estimated Total</span>
                                <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                            </div>

                            <p
                                className="buyer-cart-summary-caption"
                                data-aos="fade-up"
                                data-aos-delay="250"
                            >
                                Final delivery or pickup details and any applicable
                                charges will be shown during checkout.
                            </p>

                            {!allChoicesSelected && (
                                <div className="buyer-cart-selection-hint">
                                    <Package size={15} />
                                    Select fulfilment and payment for each item
                                </div>
                            )}

                            <button
                                className="buyer-cart-checkout-btn"
                                onClick={handleCheckout}
                                disabled={!allChoicesSelected}
                            >
                                Proceed to Checkout
                                <ArrowRight size={18} />
                            </button>

                            <button
                                className="buyer-cart-continue-btn"
                                onClick={() => navigate("/products")}
                            >
                                <ArrowLeft size={15} />
                                Continue Shopping
                            </button>

                            <div className="buyer-cart-trust-list">
                                <div data-aos="fade-right" data-aos-delay="100">
                                    <ShieldCheck size={17} />
                                    <span>Secure checkout</span>
                                </div>
                                <div data-aos="fade-right" data-aos-delay="180">
                                    <Truck size={17} />
                                    <span>Flexible delivery options</span>
                                </div>
                                <div data-aos="fade-right" data-aos-delay="260">
                                    <Store size={17} />
                                    <span>Farm pickup available</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                ) : (
                    <div className="buyer-cart-empty" data-aos="zoom-in">
                        <div className="buyer-cart-empty-icon">
                            <ShoppingBag size={40} />
                        </div>
                        <h2 data-aos="fade-up" data-aos-delay="100">
                            Your cart is empty
                        </h2>
                        <p data-aos="fade-up" data-aos-delay="180">
                            You haven't added any products yet. Explore fresh
                            produce from local farms and find your favourites.
                        </p>
                        <button onClick={() => navigate("/products")}>
                            Explore Products
                            <ArrowRight size={17} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BuyerCart;
