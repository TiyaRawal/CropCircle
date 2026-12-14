
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    ArrowLeft, ArrowRight, ShoppingBag, MapPin, Truck, Store,
    CreditCard, Wallet, CheckCircle2, Package, ShieldCheck, Clock,
    Phone, User, Home, Plus, X, CalendarDays, Leaf, ClipboardCheck,
    Navigation, Tag, CircleCheck, Info
} from "lucide-react";
import "../Styles/Buyers/BuyerCheckout.css";

const readStoredProfile = () => {
    const keys = ["buyerProfile", "buyer", "currentUser", "user"];

    for (const key of keys) {
        try {
            const stored = localStorage.getItem(key);
            if (!stored) continue;

            const parsed = JSON.parse(stored);
            const profile = parsed?.buyer || parsed?.user || parsed;

            if (profile && typeof profile === "object") return profile;
        } catch {
            continue;
        }
    }

    return {};
};

const getBuyerName = (profile) => {
    if (profile.name) return profile.name;

    return [
        profile.firstName,
        profile.middleName,
        profile.lastName
    ].filter(Boolean).join(" ") || "Buyer";
};

const getBuyerPhone = (profile) =>
    profile.phone || profile.mobile || profile.mobileNumber || profile.contactNumber || "";

const formatAddress = (address) => {
    if (!address) return "";

    return [
        address.addressLine,
        address.area,
        address.landmark,
        address.city,
        address.state,
        address.pincode,
        address.country
    ].filter(Boolean).join(", ");
};

const getInitialAddresses = (profile) => {
    if (Array.isArray(profile.addresses)) {
        return profile.addresses.map((address, index) => ({
            ...address,
            id: address.id || address._id || `address-${index}`,
            label: address.label || address.type || `Address ${index + 1}`
        }));
    }

    if (profile.address && typeof profile.address === "object") {
        return [{
            ...profile.address,
            id: profile.address.id || "primary-address",
            label: profile.address.label || "Home"
        }];
    }

    if (profile.addressLine) {
        return [{
            id: "primary-address",
            label: "Home",
            addressLine: profile.addressLine,
            area: profile.area,
            city: profile.city,
            state: profile.state,
            pincode: profile.pincode,
            country: profile.country || "India"
        }];
    }

    return [];
};

const getFulfillment = (item) =>
    item.fulfillment || item.fulfillmentOption || item.selectedFulfillment || "Delivery";

const getPayment = (item) =>
    item.payment || item.paymentOption || item.selectedPayment || "Cash";

const getItemWeight = (item) => {
    const quantity = Number(item.quantity) || 0;
    const unit = String(item.unit || "kg").toLowerCase();

    if (["g", "gram", "grams"].includes(unit)) return quantity / 1000;
    if (["kg", "kgs", "kilogram", "kilograms"].includes(unit)) return quantity;

    return 0;
};

const getDeliveryCharge = (weight) => {
    if (weight <= 0) return 0;
    if (weight < 5) return 20;
    if (weight <= 10) return 10;
    return 0;
};

function BuyerCheckout() {
    const location = useLocation();
    const navigate = useNavigate();

    const cartItems = location.state?.cartItems || [];

    const profile = useMemo(() => readStoredProfile(), []);
    const buyerName = getBuyerName(profile);
    const buyerPhone = getBuyerPhone(profile);

    const [addresses, setAddresses] = useState(() => getInitialAddresses(profile));
    const [selectedAddressId, setSelectedAddressId] = useState(() => {
        const initial = getInitialAddresses(profile);
        return initial[0]?.id || "";
    });

    const [showAddressForm, setShowAddressForm] = useState(false);
    const [addressLabel, setAddressLabel] = useState("Home");
    const [newAddress, setNewAddress] = useState({
        addressLine: "",
        area: "",
        landmark: "",
        city: "",
        state: "Gujarat",
        pincode: "",
        country: "India"
    });

    const [pickupDate, setPickupDate] = useState("");
    const [pickupTime, setPickupTime] = useState("");
    const [orderNotes, setOrderNotes] = useState("");
    const [placingOrder, setPlacingOrder] = useState(false);

    useEffect(() => {
        if (!window.AOS) return;

        window.AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: true,
            offset: 55
        });

        const timer = setTimeout(() => window.AOS?.refreshHard(), 300);
        return () => clearTimeout(timer);
    }, []);

    const deliveryItems = useMemo(
        () => cartItems.filter((item) => getFulfillment(item) === "Delivery"),
        [cartItems]
    );

    const pickupItems = useMemo(
        () => cartItems.filter((item) => getFulfillment(item) === "Pickup"),
        [cartItems]
    );

    const deliveryWeight = useMemo(
        () => deliveryItems.reduce((total, item) => total + getItemWeight(item), 0),
        [deliveryItems]
    );

    const deliveryCharge = deliveryItems.length
        ? getDeliveryCharge(deliveryWeight)
        : 0;

    const subtotal = useMemo(
        () => cartItems.reduce(
            (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 1),
            0
        ),
        [cartItems]
    );

    const total = subtotal + deliveryCharge;

    const selectedAddress = addresses.find(
        (address) => address.id === selectedAddressId
    );

    const hasOnlinePayment = cartItems.some(
        (item) => getPayment(item) === "Online"
    );

    const hasCashPayment = cartItems.some(
        (item) => getPayment(item) === "Cash"
    );

    const updateAddressField = (field, value) => {
        setNewAddress((previous) => ({ ...previous, [field]: value }));
    };

    const handleAddAddress = (event) => {
        event.preventDefault();

        if (
            !newAddress.addressLine.trim() ||
            !newAddress.city.trim() ||
            !newAddress.state.trim() ||
            !/^\d{6}$/.test(newAddress.pincode)
        ) return;

        const address = {
            ...newAddress,
            id: `address-${Date.now()}`,
            label: addressLabel
        };

        const updatedAddresses = [...addresses, address];
        setAddresses(updatedAddresses);
        setSelectedAddressId(address.id);
        setShowAddressForm(false);

        try {
            const storedProfile = readStoredProfile();
            const updatedProfile = {
                ...storedProfile,
                addresses: updatedAddresses
            };
            localStorage.setItem("buyerProfile", JSON.stringify(updatedProfile));
        } catch {
            // The address remains available in the current checkout session.
        }

        setNewAddress({
            addressLine: "",
            area: "",
            landmark: "",
            city: "",
            state: "Gujarat",
            pincode: "",
            country: "India"
        });
        setAddressLabel("Home");
    };

    // PLACE ORDER AND OPEN TIMELINE DIRECTLY
    const handlePlaceOrder = () => {
        if (placingOrder) return;
        if (cartItems.length === 0) return;
        if (deliveryItems.length > 0 && !selectedAddress) return;
        if (pickupItems.length > 0 && (!pickupDate || !pickupTime)) return;

        setPlacingOrder(true);

        const generatedOrderId = `CC${Date.now().toString().slice(-8)}`;
        const orderDate = new Date().toISOString();

        const formattedItems = cartItems.map((item) => ({
            ...item,
            id: item.id || item._id || `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            productName: item.name || item.title || "Fresh Produce",
            quantity: Number(item.quantity) || 1,
            price: Number(item.price) || 0,
            totalPrice:
                (Number(item.price) || 0) *
                (Number(item.quantity) || 1),
            fulfillment: getFulfillment(item),
            payment: getPayment(item),
            paymentMethod: getPayment(item) === "Online"
                ? "Online Payment"
                : "Cash"
        }));

        const order = {
            orderId: generatedOrderId,
            id: generatedOrderId,

            // Order is placed, but NOT yet confirmed by the farmer.
            status: "Placed",
            orderStatus: "Placed",
            farmerStatus: "Pending",
            approvalStatus: "Pending",

            orderDate,
            createdAt: orderDate,

            buyerName,
            buyerPhone,

            items: formattedItems,

            subtotal,
            deliveryCharge,
            total,
            totalAmount: total,

            address: selectedAddress || null,
            deliveryAddress: selectedAddress || null,
            addressLabel: selectedAddress?.label || "",

            fulfilment: deliveryItems.length > 0
                ? (pickupItems.length > 0 ? "Delivery & Pickup" : "Delivery")
                : "Pickup",

            fulfillment: deliveryItems.length > 0
                ? (pickupItems.length > 0 ? "Delivery & Pickup" : "Delivery")
                : "Pickup",

            pickupDate: pickupItems.length > 0 ? pickupDate : "",
            pickupTime: pickupItems.length > 0 ? pickupTime : "",

            orderNotes,

            // Preserve payment choices made for each product.
            paymentMethod: hasOnlinePayment && hasCashPayment
                ? "Mixed Payment Methods"
                : hasOnlinePayment
                    ? "Online Payment"
                    : "Cash",

            paymentMethods: {
                online: hasOnlinePayment,
                cash: hasCashPayment
            },

            paymentStatus: "Pending",

            // Farmer must accept before any online payment is collected.
            paymentCollected: false,

            // Keep an order-level snapshot of the selected options.
            paymentBreakdown: {
                onlineItems: formattedItems
                    .filter((item) => item.payment === "Online")
                    .map((item) => ({
                        productName: item.productName,
                        quantity: item.quantity,
                        price: item.price,
                        totalPrice: item.totalPrice
                    })),
                cashItems: formattedItems
                    .filter((item) => item.payment === "Cash")
                    .map((item) => ({
                        productName: item.productName,
                        quantity: item.quantity,
                        price: item.price,
                        totalPrice: item.totalPrice
                    }))
            }
        };

        try {
            const savedOrders = JSON.parse(
                localStorage.getItem("cropCircleBuyerOrders") || "[]"
            );

            const orders = Array.isArray(savedOrders) ? savedOrders : [];

            const updatedOrders = [...orders, order];

            localStorage.setItem(
                "cropCircleBuyerOrders",
                JSON.stringify(updatedOrders)
            );

            // Direct navigation to Buyer Order Timeline.
            navigate(
                `/buyer/ordertimeline/${encodeURIComponent(generatedOrderId)}`,
                {
                    state: {
                        order,
                        orderId: generatedOrderId
                    }
                }
            );
        } catch (error) {
            console.error("Unable to save buyer order:", error);
            setPlacingOrder(false);
            alert("Your order could not be saved. Please try again.");
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="buyer-checkout-page">
                <div className="buyer-checkout-empty" data-aos="zoom-in">
                    <div className="buyer-checkout-empty-icon">
                        <ShoppingBag size={38} />
                    </div>
                    <h2>No items to checkout</h2>
                    <p>Your cart is empty. Add some fresh produce to continue.</p>
                    <button onClick={() => navigate("/products")}>
                        Explore Products <ArrowRight size={17} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="buyer-checkout-page">
            <div className="buyer-checkout-container">

                <button
                    className="buyer-checkout-back"
                    onClick={() => navigate("/buyer/cart")}
                    data-aos="fade-right"
                >
                    <ArrowLeft size={15} /> Back to Cart
                </button>

                <div className="buyer-checkout-heading" data-aos="fade-up">
                    <span className="buyer-checkout-eyebrow">
                        <Leaf size={14} /> FRESH FROM THE FARM
                    </span>
                    <h1>Complete Your Order</h1>
                    <p>Review your details and confirm your fresh produce order.</p>
                </div>

                <div className="buyer-checkout-layout">
                    <div className="buyer-checkout-main">

                        <section className="buyer-checkout-card" data-aos="fade-right">
                            <div className="buyer-checkout-card-heading">
                                <div className="buyer-checkout-card-icon green">
                                    <User size={19} />
                                </div>
                                <div>
                                    <h2>Buyer Details</h2>
                                    <p>Your information from your profile</p>
                                </div>
                            </div>

                            <div className="buyer-checkout-profile">
                                <div className="buyer-checkout-profile-detail">
                                    <span><User size={14} /> Buyer Name</span>
                                    <strong>{buyerName}</strong>
                                </div>
                                <div className="buyer-checkout-profile-detail">
                                    <span><Phone size={14} /> Mobile Number</span>
                                    <strong>{buyerPhone || "Not added in profile"}</strong>
                                </div>
                            </div>
                            <button
                                className="buyer-checkout-edit-profile"
                                onClick={() => navigate("/buyer/profile")}
                            >
                                View / Edit Profile <ArrowRight size={14} />
                            </button>
                        </section>

                        {deliveryItems.length > 0 && (
                            <section className="buyer-checkout-card" data-aos="fade-left">
                                <div className="buyer-checkout-card-heading buyer-checkout-address-heading">
                                    <div className="buyer-checkout-card-icon blue">
                                        <MapPin size={19} />
                                    </div>
                                    <div>
                                        <h2>Delivery Address</h2>
                                        <p>Choose where your order should be delivered</p>
                                    </div>
                                    <button
                                        className="buyer-checkout-add-address"
                                        onClick={() => setShowAddressForm(!showAddressForm)}
                                    >
                                        {showAddressForm ? <X size={15} /> : <Plus size={15} />}
                                        {showAddressForm ? "Close" : "Add Another Address"}
                                    </button>
                                </div>

                                {addresses.length > 0 ? (
                                    <div className="buyer-checkout-address-list">
                                        {addresses.map((address, index) => (
                                            <button
                                                type="button"
                                                key={address.id}
                                                className={`buyer-checkout-address-option ${selectedAddressId === address.id ? "selected" : ""}`}
                                                onClick={() => setSelectedAddressId(address.id)}
                                            >
                                                <span className="buyer-checkout-address-radio">
                                                    {selectedAddressId === address.id && <span />}
                                                </span>
                                                <span className="buyer-checkout-address-content">
                                                    <strong>
                                                        <Home size={14} />
                                                        {address.label || `Address ${index + 1}`}
                                                        {index === 0 && <small>Default</small>}
                                                    </strong>
                                                    <span>{formatAddress(address)}</span>
                                                </span>
                                                {selectedAddressId === address.id && (
                                                    <CheckCircle2 size={18} className="buyer-checkout-address-check" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="buyer-checkout-no-address">
                                        <MapPin size={20} />
                                        <div>
                                            <strong>No saved delivery address</strong>
                                            <p>Add a delivery address to continue with delivery.</p>
                                        </div>
                                    </div>
                                )}

                                {showAddressForm && (
                                    <form
                                        className="buyer-checkout-address-form"
                                        onSubmit={handleAddAddress}
                                    >
                                        <div className="buyer-checkout-form-title">
                                            <h3>Add a New Address</h3>
                                            <span>Save another delivery location</span>
                                        </div>

                                        <div className="buyer-checkout-form-grid">
                                            <label>
                                                Address Label
                                                <select
                                                    value={addressLabel}
                                                    onChange={(e) => setAddressLabel(e.target.value)}
                                                >
                                                    <option>Home</option>
                                                    <option>Office</option>
                                                    <option>Restaurant</option>
                                                    <option>Other</option>
                                                </select>
                                            </label>

                                            <label className="full">
                                                Flat / House No. and Street
                                                <input
                                                    required
                                                    value={newAddress.addressLine}
                                                    onChange={(e) => updateAddressField("addressLine", e.target.value)}
                                                    placeholder="House / Flat no., street name"
                                                />
                                            </label>

                                            <label>
                                                Area
                                                <input
                                                    value={newAddress.area}
                                                    onChange={(e) => updateAddressField("area", e.target.value)}
                                                    placeholder="Area / locality"
                                                />
                                            </label>

                                            <label>
                                                Landmark
                                                <input
                                                    value={newAddress.landmark}
                                                    onChange={(e) => updateAddressField("landmark", e.target.value)}
                                                    placeholder="Nearby landmark"
                                                />
                                            </label>

                                            <label>
                                                City
                                                <input
                                                    required
                                                    value={newAddress.city}
                                                    onChange={(e) => updateAddressField("city", e.target.value)}
                                                    placeholder="City"
                                                />
                                            </label>

                                            <label>
                                                State
                                                <input
                                                    required
                                                    value={newAddress.state}
                                                    onChange={(e) => updateAddressField("state", e.target.value)}
                                                    placeholder="State"
                                                />
                                            </label>

                                            <label>
                                                Pincode
                                                <input
                                                    required
                                                    inputMode="numeric"
                                                    maxLength={6}
                                                    pattern="[0-9]{6}"
                                                    value={newAddress.pincode}
                                                    onChange={(e) => updateAddressField("pincode", e.target.value.replace(/\D/g, ""))}
                                                    placeholder="6-digit pincode"
                                                />
                                            </label>
                                        </div>

                                        <button type="submit" className="buyer-checkout-save-address">
                                            Save and Select Address <CheckCircle2 size={16} />
                                        </button>
                                    </form>
                                )}
                            </section>
                        )}

                        {pickupItems.length > 0 && (
                            <section className="buyer-checkout-card" data-aos="fade-right">
                                <div className="buyer-checkout-card-heading">
                                    <div className="buyer-checkout-card-icon yellow">
                                        <Store size={19} />
                                    </div>
                                    <div>
                                        <h2>Farm Pickup Details</h2>
                                        <p>Choose when you would like to collect your products</p>
                                    </div>
                                </div>

                                <div className="buyer-checkout-pickup-list">
                                    {pickupItems.map((item) => (
                                        <div className="buyer-checkout-pickup-farm" key={item.id}>
                                            <div>
                                                <strong>{item.farmName || item.farmerName || "Local Farm"}</strong>
                                                <span><MapPin size={13} /> {item.location || item.farmLocation || "Farm location not available"}</span>
                                            </div>
                                            <span className="buyer-checkout-pickup-tag">
                                                <Store size={13} /> Pickup
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="buyer-checkout-form-grid buyer-checkout-pickup-fields">
                                    <label>
                                        Preferred Pickup Date
                                        <span className="buyer-checkout-input-icon">
                                            <CalendarDays size={15} />
                                            <input
                                                type="date"
                                                min={new Date().toLocaleDateString("en-CA")}
                                                value={pickupDate}
                                                onChange={(e) => setPickupDate(e.target.value)}
                                                required
                                            />
                                        </span>
                                    </label>
                                    <label>
                                        Preferred Pickup Time
                                        <span className="buyer-checkout-input-icon">
                                            <Clock size={15} />
                                            <input
                                                type="time"
                                                value={pickupTime}
                                                onChange={(e) => setPickupTime(e.target.value)}
                                                required
                                            />
                                        </span>
                                    </label>
                                </div>
                            </section>
                        )}

                        <section className="buyer-checkout-card" data-aos="fade-left">
                            <div className="buyer-checkout-card-heading">
                                <div className="buyer-checkout-card-icon cherry">
                                    <CreditCard size={19} />
                                </div>
                                <div>
                                    <h2>Payment & Fulfilment</h2>
                                    <p>Your selected options for each product</p>
                                </div>
                            </div>

                            <div className="buyer-checkout-method-list">
                                {cartItems.map((item) => (
                                    <div className="buyer-checkout-method-item" key={item.id}>
                                        <div className="buyer-checkout-method-product">
                                            <strong>{item.name || item.title}</strong>
                                            <span>{item.farmName || item.farmerName || "Local Farm"}</span>
                                        </div>
                                        <div className="buyer-checkout-method-tags">
                                            <span className={getFulfillment(item) === "Delivery" ? "delivery" : "pickup"}>
                                                {getFulfillment(item) === "Delivery" ? <Truck size={13} /> : <Store size={13} />}
                                                {getFulfillment(item)}
                                            </span>
                                            <span className={getPayment(item) === "Online" ? "online" : "cash"}>
                                                {getPayment(item) === "Online" ? <CreditCard size={13} /> : <Wallet size={13} />}
                                                {getPayment(item) === "Online" ? "Online Payment" : "Cash"}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {hasOnlinePayment && (
                                <div className="buyer-checkout-payment-note">
                                    <Info size={15} />
                                    Online payment is selected for one or more items. Payment will be available after the farmer accepts your order.
                                </div>
                            )}

                            {hasCashPayment && (
                                <div className="buyer-checkout-cash-note">
                                    <Wallet size={15} />
                                    Cash payment is selected for one or more items. Pay directly as per the selected fulfilment method.
                                </div>
                            )}
                        </section>

                        <section className="buyer-checkout-card" data-aos="fade-up">
                            <div className="buyer-checkout-card-heading">
                                <div className="buyer-checkout-card-icon green">
                                    <ClipboardCheck size={19} />
                                </div>
                                <div>
                                    <h2>Additional Instructions</h2>
                                    <p>Anything the farmer should know?</p>
                                </div>
                            </div>
                            <label className="buyer-checkout-notes-label">
                                Order Notes <span>(Optional)</span>
                                <textarea
                                    rows="3"
                                    value={orderNotes}
                                    onChange={(e) => setOrderNotes(e.target.value)}
                                    placeholder="Add any special instructions for your order..."
                                />
                            </label>
                        </section>
                    </div>

                    <aside className="buyer-checkout-sidebar" data-aos="fade-left">
                        <div className="buyer-checkout-summary-card">
                            <div className="buyer-checkout-summary-heading">
                                <div>
                                    <span>YOUR ORDER</span>
                                    <h2>Order Summary</h2>
                                </div>
                                <div className="buyer-checkout-summary-icon">
                                    <ShoppingBag size={18} />
                                </div>
                            </div>

                            <div className="buyer-checkout-summary-products">
                                {cartItems.map((item) => (
                                    <div className="buyer-checkout-summary-product" key={item.id}>
                                        <div className="buyer-checkout-summary-product-image">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} />
                                            ) : (
                                                <Package size={20} />
                                            )}
                                        </div>
                                        <div className="buyer-checkout-summary-product-info">
                                            <strong>{item.name || item.title}</strong>
                                            <span>{item.quantity} {item.unit || "kg"} × ₹{Number(item.price || 0).toLocaleString("en-IN")}</span>
                                        </div>
                                        <strong>₹{(Number(item.price || 0) * Number(item.quantity || 1)).toLocaleString("en-IN")}</strong>
                                    </div>
                                ))}
                            </div>

                            <div className="buyer-checkout-summary-lines">
                                <div>
                                    <span>Subtotal</span>
                                    <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                                </div>
                                {deliveryItems.length > 0 && (
                                    <div className="buyer-checkout-delivery-line">
                                        <span>
                                            Delivery charges
                                            <small>
                                                {deliveryWeight.toFixed(2)} kg delivery weight
                                            </small>
                                        </span>
                                        <strong>
                                            {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
                                        </strong>
                                    </div>
                                )}
                                {pickupItems.length > 0 && (
                                    <div>
                                        <span>Farm pickup</span>
                                        <strong className="buyer-checkout-free">Free</strong>
                                    </div>
                                )}
                            </div>

                            {deliveryItems.length > 0 && (
                                <div className="buyer-checkout-delivery-rule">
                                    <strong><Truck size={14} /> Delivery fee policy</strong>
                                    <span>Below 5 kg: ₹20</span>
                                    <span>5 kg – 10 kg: ₹10</span>
                                    <span>Above 10 kg: Free</span>
                                </div>
                            )}

                            <div className="buyer-checkout-grand-total">
                                <div>
                                    <strong>Order Total</strong>
                                    <span>Including applicable delivery charges</span>
                                </div>
                                <strong>₹{total.toLocaleString("en-IN")}</strong>
                            </div>

                            <button
                                className="buyer-checkout-place-order"
                                onClick={handlePlaceOrder}
                                disabled={
                                    placingOrder ||
                                    (deliveryItems.length > 0 && !selectedAddress) ||
                                    (pickupItems.length > 0 && (!pickupDate || !pickupTime))
                                }
                            >
                                {placingOrder ? (
                                    <>
                                        Placing Order...
                                        <Clock size={16} />
                                    </>
                                ) : (
                                    <>
                                        Place Order <ArrowRight size={17} />
                                    </>
                                )}
                            </button>

                            {deliveryItems.length > 0 && !selectedAddress && (
                                <p className="buyer-checkout-validation">
                                    Please add or select a delivery address.
                                </p>
                            )}

                            {pickupItems.length > 0 && (!pickupDate || !pickupTime) && (
                                <p className="buyer-checkout-validation">
                                    Please select pickup date and time.
                                </p>
                            )}

                            <div className="buyer-checkout-secure-note">
                                <ShieldCheck size={14} />
                                Your details stay secure with CropCircle
                            </div>

                            <div className="buyer-checkout-farm-note">
                                <Leaf size={15} />
                                Supporting local farmers, one order at a time.
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}

export default BuyerCheckout;
