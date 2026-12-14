
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    CheckCircle2,
    Clock3,
    Package,
    MapPin,
    Truck,
    Store,
    CreditCard,
    ShieldCheck,
    MessageCircle,
    ShoppingBag,
    XCircle,
    RefreshCw,
    CalendarDays,
    Leaf,
    AlertCircle,
    Wallet,
    ClipboardList,
    Hash,
    Copy,
    Clock,
    Phone,
    Navigation
} from "lucide-react";

import "../Styles/Buyers/BuyerOrderTimeline.css";

const STORAGE_KEY = "cropCircleBuyerOrders";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || "";

// Buyer All Orders route
const ALL_ORDERS_ROUTE = "/buyer/orderstatus";

const readOrders = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
};

const saveOrders = (orders) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};

const getOrderId = (order) =>
    String(order?.orderId || order?._id || order?.id || "");

const getStatus = (order) => {
    const raw = String(
        order?.orderStatus ||
        order?.status ||
        order?.farmerStatus ||
        "Placed"
    ).toLowerCase().replace(/[_-]/g, " ");

    if (raw.includes("reject")) return "rejected";
    if (raw.includes("cancel")) return "cancelled";

    if (raw.includes("out for delivery") || raw.includes("shipped")) {
        return "out-for-delivery";
    }

    if (raw.includes("pickup") || raw.includes("pick up") || raw.includes("ready")) {
        return "ready";
    }

    if (
        raw.includes("complete") ||
        raw.includes("delivered") ||
        raw.includes("picked up")
    ) {
        return "completed";
    }

    if (raw.includes("process")) return "processing";
    if (raw.includes("accept") || raw.includes("confirm")) return "confirmed";

    return "placed";
};

const getPaymentMethod = (order) =>
    String(order?.paymentMethod || order?.payment?.method || "Cash");

const isOnlinePayment = (method) =>
    /online|razorpay|upi|card|net.?banking/i.test(method);

const isPaid = (order) =>
    /paid|success|successful|completed/i.test(
        String(order?.paymentStatus || order?.payment?.status || "")
    );

const money = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    })}`;

const getItems = (order) =>
    Array.isArray(order?.items)
        ? order.items
        : Array.isArray(order?.products)
            ? order.products
            : [];

const getTotal = (order) => {
    const directTotal =
        order?.totalAmount ??
        order?.orderTotal ??
        order?.grandTotal ??
        order?.total;

    if (directTotal !== undefined && directTotal !== null) {
        return Number(directTotal) || 0;
    }

    return getItems(order).reduce((sum, item) => {
        const price = Number(item.price || item.unitPrice || 0);
        const quantity = Number(item.quantity || item.qty || 1);
        return sum + price * quantity;
    }, 0);
};

const getFulfillment = (order) => {
    const value = String(
        order?.fulfillment ||
        order?.fulfilment ||
        order?.fulfillmentOption ||
        order?.selectedFulfillment ||
        order?.deliveryType ||
        "Delivery"
    ).toLowerCase();

    return value.includes("pickup") || value.includes("pick up")
        ? "pickup"
        : "delivery";
};

const formatOrderAddress = (address) => {
    if (!address) return "Address not available";
    if (typeof address === "string") return address;
    if (typeof address !== "object") return "Address not available";

    if (address.fullAddress) return address.fullAddress;
    if (address.address) return address.address;

    return [
        address.addressLine,
        address.area,
        address.landmark,
        address.city,
        address.state,
        address.pincode,
        address.country
    ].filter(Boolean).join(", ") || "Address not available";
};

const loadRazorpayScript = () =>
    new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });

function BuyerOrderTimeline() {
    const navigate = useNavigate();
    const location = useLocation();
    const { orderId: routeOrderId } = useParams();

    const [order, setOrder] = useState(location.state?.order || null);
    const [loading, setLoading] = useState(!location.state?.order);
    const [paying, setPaying] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const currentId = String(
        routeOrderId ||
        location.state?.orderId ||
        getOrderId(location.state?.order) ||
        ""
    );

    const refreshOrder = useCallback(() => {
        const found = readOrders().find(
            (item) => getOrderId(item) === currentId
        );

        if (found) {
            setOrder(found);
        } else if (location.state?.order) {
            setOrder(location.state.order);
        }

        setLoading(false);
    }, [currentId, location.state?.order]);

    useEffect(() => {
        refreshOrder();

        const handleStorage = () => refreshOrder();
        window.addEventListener("storage", handleStorage);

        const interval = window.setInterval(refreshOrder, 2500);

        return () => {
            window.removeEventListener("storage", handleStorage);
            window.clearInterval(interval);
        };
    }, [refreshOrder]);

    const status = useMemo(() => getStatus(order), [order]);
    const paymentMethod = useMemo(() => getPaymentMethod(order), [order]);
    const onlinePayment = isOnlinePayment(paymentMethod);
    const paymentDone = isPaid(order);
    const fulfillment = getFulfillment(order);
    const items = getItems(order);
    const total = getTotal(order);

    const farmerAccepted = [
        "confirmed",
        "processing",
        "ready",
        "out-for-delivery",
        "completed"
    ].includes(status);

    const rejected = ["rejected", "cancelled"].includes(status);
    const paymentRequired = onlinePayment && farmerAccepted && !paymentDone;
    const canContinue = !onlinePayment || paymentDone;

    const updateLocalOrder = (updatedOrder) => {
        const orders = readOrders();

        const index = orders.findIndex(
            (item) => getOrderId(item) === currentId
        );

        if (index >= 0) {
            orders[index] = updatedOrder;
        } else {
            orders.push(updatedOrder);
        }

        saveOrders(orders);
        setOrder(updatedOrder);
    };

    const handleCopyOrderId = async () => {
        try {
            await navigator.clipboard.writeText(currentId);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    const handlePayNow = async () => {
        if (
            !order ||
            paying ||
            !farmerAccepted ||
            !onlinePayment ||
            paymentDone ||
            rejected
        ) {
            return;
        }

        setError("");
        setMessage("");
        setPaying(true);

        try {
            if (!API_BASE_URL || !RAZORPAY_KEY_ID) {
                throw new Error(
                    "Razorpay backend is not connected yet. Configure VITE_API_BASE_URL and VITE_RAZORPAY_KEY_ID first."
                );
            }

            const scriptLoaded = await loadRazorpayScript();

            if (!scriptLoaded) {
                throw new Error(
                    "Unable to load Razorpay Checkout. Please try again."
                );
            }

            const createResponse = await fetch(
                `${API_BASE_URL}/api/payment/create-order`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({ orderId: currentId })
                }
            );

            const razorpayOrder = await createResponse.json();

            const razorpayOrderId =
                razorpayOrder?.razorpayOrderId || razorpayOrder?.orderId;

            if (!createResponse.ok || !razorpayOrderId) {
                throw new Error(
                    razorpayOrder?.message || "Unable to create payment order."
                );
            }

            const checkout = new window.Razorpay({
                key: razorpayOrder.key || RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency || "INR",
                name: "CropCircle",
                description: `Payment for order ${currentId}`,
                order_id: razorpayOrderId,

                prefill: {
                    name: order?.buyerName || order?.buyerDetails?.name || "",
                    contact:
                        order?.buyerPhone ||
                        order?.mobileNumber ||
                        order?.buyerDetails?.phone ||
                        ""
                },

                theme: {
                    color: "#C83D4D"
                },

                handler: async (response) => {
                    try {
                        const verifyResponse = await fetch(
                            `${API_BASE_URL}/api/payment/verify`,
                            {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                credentials: "include",
                                body: JSON.stringify({
                                    orderId: currentId,
                                    razorpay_order_id: response.razorpay_order_id,
                                    razorpay_payment_id: response.razorpay_payment_id,
                                    razorpay_signature: response.razorpay_signature
                                })
                            }
                        );

                        const verification = await verifyResponse.json();

                        if (
                            !verifyResponse.ok ||
                            verification?.verified !== true
                        ) {
                            throw new Error(
                                verification?.message ||
                                "Payment verification failed."
                            );
                        }

                        const updatedOrder = {
                            ...order,
                            paymentStatus: "Paid",
                            paymentId: response.razorpay_payment_id,
                            razorpayOrderId: response.razorpay_order_id
                        };

                        updateLocalOrder(updatedOrder);

                        setMessage(
                            "Payment successful! Your payment has been verified."
                        );

                        setError("");
                    } catch (verifyError) {
                        setError(
                            verifyError.message ||
                            "Payment could not be verified. Please contact support."
                        );
                    } finally {
                        setPaying(false);
                    }
                },

                modal: {
                    ondismiss: () => setPaying(false)
                }
            });

            checkout.on("payment.failed", (response) => {
                setError(
                    response?.error?.description ||
                    "Payment failed. Please try again."
                );

                setPaying(false);
            });

            checkout.open();
        } catch (paymentError) {
            setError(
                paymentError.message || "Something went wrong. Please try again."
            );

            setPaying(false);
        }
    };

    const timelineSteps = [
        {
            key: "placed",
            title: "Order Placed",
            description: "Your order request has been submitted successfully.",
            icon: ClipboardList,
            done: true
        },
        {
            key: "approval",
            title: "Farmer Confirmed",
            description: rejected
                ? "The farmer has rejected this order."
                : farmerAccepted
                    ? "The farmer has accepted your order."
                    : "Waiting for the farmer to review your order.",
            icon: Store,
            done: farmerAccepted,
            rejected: status === "rejected"
        },
        ...(onlinePayment
            ? [{
                key: "payment",
                title: "Online Payment",
                description: paymentDone
                    ? "Your payment has been successfully verified."
                    : farmerAccepted
                        ? "Complete your payment to continue with your order."
                        : "Payment will be available after farmer approval.",
                icon: CreditCard,
                done: paymentDone,
                active: paymentRequired
            }]
            : []),
        {
            key: "processing",
            title: "Processing",
            description: "The farmer is preparing your fresh produce.",
            icon: Package,
            done: canContinue && [
                "processing",
                "ready",
                "out-for-delivery",
                "completed"
            ].includes(status)
        },
        {
            key: "fulfillment",
            title: fulfillment === "pickup" ? "Ready for Pickup" : "Out for Delivery",
            description: fulfillment === "pickup"
                ? "Your order will be ready for collection from the farm."
                : "Your order is on its way to your delivery address.",
            icon: fulfillment === "pickup" ? Store : Truck,
            done: canContinue && (
                fulfillment === "pickup"
                    ? ["ready", "completed"].includes(status)
                    : ["out-for-delivery", "completed"].includes(status)
            )
        },
        {
            key: "completed",
            title: "Completed",
            description: "Your order has been completed. Thank you for choosing CropCircle!",
            icon: CheckCircle2,
            done: canContinue && status === "completed"
        }
    ];

    const completedSteps = timelineSteps.filter((step) => step.done).length;
    const progressCount = `${completedSteps}/${timelineSteps.length}`;

    const createdAt =
        order?.createdAt ||
        order?.orderDate ||
        new Date().toISOString();

    const dateText = new Date(createdAt).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    const deliveryAddress = formatOrderAddress(
        order?.deliveryAddress || order?.address
    );

    const pickupAddress = formatOrderAddress(
        order?.pickupAddress || order?.farmAddress
    );

    if (loading) {
        return (
            <div className="buyer-timeline-loading">
                <RefreshCw className="spin" size={25} />
                <p>Loading your order...</p>
            </div>
        );
    }

    if (!order) {
        return (
            <main className="buyer-timeline-page">
                <div className="buyer-timeline-empty">
                    <ShoppingBag size={44} />
                    <h2>Order not found</h2>
                    <p>
                        We couldn't find this order. Please check your order history.
                    </p>

                    <button onClick={() => navigate(ALL_ORDERS_ROUTE)}>
                        View My Orders <ArrowRight size={17} />
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="buyer-timeline-page">
            <div className="buyer-timeline-container">

                {/* BACK TO ALL ORDERS */}
                <button
                    className="buyer-timeline-back"
                    onClick={() => navigate(ALL_ORDERS_ROUTE)}
                >
                    <ArrowLeft size={17} />
                    Back to My Orders
                </button>

                <section className="buyer-timeline-heading">
                    <div className="buyer-timeline-eyebrow">
                        <Leaf size={14} />
                        ORDER TRACKING
                    </div>

                    <h1>Track Your Order</h1>
                    <p>
                        Stay updated with every step of your fresh farm order.
                    </p>
                </section>

                {message && (
                    <div className="buyer-timeline-alert success">
                        <CheckCircle2 size={19} />
                        <span>{message}</span>
                    </div>
                )}

                {error && (
                    <div className="buyer-timeline-alert error">
                        <AlertCircle size={19} />
                        <span>{error}</span>
                    </div>
                )}

                {/* ORDER REFERENCE */}
                <section className="buyer-timeline-reference-card">
                    <div className="buyer-timeline-reference-icon">
                        <Package size={22} />
                    </div>

                    <div className="buyer-timeline-reference-content">
                        <span>ORDER REFERENCE</span>

                        <div className="buyer-timeline-reference-id">
                            <h3>#{currentId || "—"}</h3>

                            <button
                                type="button"
                                onClick={handleCopyOrderId}
                                title="Copy order ID"
                            >
                                {copied ? <Check size={14} /> : <Copy size={14} />}
                                {copied ? "Copied" : "Copy"}
                            </button>
                        </div>

                        <p>
                            <CalendarDays size={13} />
                            Placed on {dateText}
                        </p>
                    </div>

                    <span className={`buyer-timeline-status-pill ${
                        rejected
                            ? "rejected"
                            : status === "completed"
                                ? "accepted"
                                : "pending"
                    }`}>
                        {rejected
                            ? status === "rejected" ? "Rejected" : "Cancelled"
                            : status === "completed"
                                ? "Completed"
                                : farmerAccepted
                                    ? paymentRequired ? "Payment Pending" : "Confirmed"
                                    : "Pending"
                        }
                    </span>
                </section>

                {/* ORDER PROGRESS */}
                <section className="buyer-timeline-card buyer-timeline-progress-card">
                    <div className="buyer-timeline-card-heading">
                        <div className="buyer-timeline-heading-icon">
                            <RefreshCw size={18} />
                        </div>

                        <div className="buyer-timeline-progress-heading-copy">
                            <h3>Order Progress</h3>
                            <p>Follow your order from placement to completion</p>
                        </div>

                        <span className="buyer-timeline-progress-count">
                            {progressCount}
                        </span>
                    </div>

                    <div className="buyer-timeline-steps">
                        {timelineSteps.map((step, index) => {
                            const StepIcon = step.icon;

                            return (
                                <div
                                    className={[
                                        "buyer-timeline-step",
                                        step.done ? "completed" : "",
                                        step.active ? "active" : "",
                                        step.rejected ? "rejected" : ""
                                    ].filter(Boolean).join(" ")}
                                    key={step.key}
                                    style={{ "--step-index": index }}
                                >
                                    <div className="buyer-timeline-step-rail">
                                        <div className="buyer-timeline-step-icon">
                                            {step.done && !step.rejected
                                                ? <Check size={16} />
                                                : step.rejected
                                                    ? <XCircle size={17} />
                                                    : <StepIcon size={16} />
                                            }
                                        </div>

                                        {index !== timelineSteps.length - 1 && (
                                            <span className="buyer-timeline-step-line" />
                                        )}
                                    </div>

                                    <div className="buyer-timeline-step-content">
                                        <div className="buyer-timeline-step-title-row">
                                            <h4>{step.title}</h4>

                                            {step.rejected && (
                                                <span className="step-tag rejected">
                                                    Rejected
                                                </span>
                                            )}

                                            {step.done && !step.rejected && (
                                                <span className="step-tag done">
                                                    Completed
                                                </span>
                                            )}

                                            {step.active && !step.done && !rejected && (
                                                <span className="step-tag waiting">
                                                    Action Required
                                                </span>
                                            )}

                                            {!step.done &&
                                                !step.active &&
                                                !step.rejected &&
                                                !rejected && (
                                                    <span className="step-tag waiting">
                                                        Pending
                                                    </span>
                                                )}
                                        </div>

                                        <p>{step.description}</p>

                                        {step.key === "payment" &&
                                            paymentRequired &&
                                            !rejected && (
                                                <div className="buyer-timeline-step-action">
                                                    <div className="buyer-timeline-payment-reminder">
                                                        <ShieldCheck size={15} />
                                                        Secure payment through Razorpay
                                                    </div>

                                                    <button
                                                        className="buyer-timeline-pay-button"
                                                        onClick={handlePayNow}
                                                        disabled={paying}
                                                    >
                                                        <CreditCard size={16} />
                                                        {paying
                                                            ? "Opening Razorpay..."
                                                            : "Pay Now"}
                                                        <ArrowRight size={15} />
                                                    </button>
                                                </div>
                                            )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {rejected && (
                        <div className="buyer-timeline-rejected-note">
                            <XCircle size={17} />
                            <span>
                                This order will not proceed. No online payment has been collected.
                            </span>
                        </div>
                    )}
                </section>

                {/* DELIVERY / PICKUP + PAYMENT */}
                <div className="buyer-timeline-info-grid">

                    <section className="buyer-timeline-card buyer-timeline-info-card">
                        <div className="buyer-timeline-card-heading">
                            <div className="buyer-timeline-heading-icon">
                                {fulfillment === "pickup"
                                    ? <Store size={18} />
                                    : <Truck size={18} />
                                }
                            </div>

                            <div>
                                <h3>
                                    {fulfillment === "pickup"
                                        ? "Pickup Details"
                                        : "Delivery Details"
                                    }
                                </h3>

                                <p>
                                    {fulfillment === "pickup"
                                        ? "Collect your order from the farm"
                                        : "Your selected delivery address"
                                    }
                                </p>
                            </div>
                        </div>

                        <div className="buyer-timeline-address">
                            <div className="buyer-timeline-address-icon">
                                {fulfillment === "pickup"
                                    ? <Store size={17} />
                                    : <MapPin size={17} />
                                }
                            </div>

                            <div className="buyer-timeline-address-copy">
                                <strong>
                                    {fulfillment === "pickup"
                                        ? "Farm Pickup Location"
                                        : order?.deliveryAddress?.label ||
                                            order?.address?.label ||
                                            order?.addressLabel ||
                                            "Delivery Address"
                                    }
                                </strong>

                                <p>
                                    {fulfillment === "pickup"
                                        ? pickupAddress !== "Address not available"
                                            ? pickupAddress
                                            : "Pickup details will be shared by the farmer."
                                        : deliveryAddress
                                    }
                                </p>
                            </div>
                        </div>

                        {fulfillment === "pickup" ? (
                            <div className="buyer-timeline-extra-details">
                                {order?.pickupDate && (
                                    <div>
                                        <CalendarDays size={14} />
                                        <span>{order.pickupDate}</span>
                                    </div>
                                )}

                                {order?.pickupTime && (
                                    <div>
                                        <Clock size={14} />
                                        <span>{order.pickupTime}</span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            order?.deliveryDate && (
                                <div className="buyer-timeline-extra-details">
                                    <div>
                                        <CalendarDays size={14} />
                                        <span>Expected: {order.deliveryDate}</span>
                                    </div>
                                </div>
                            )
                        )}
                    </section>

                    <section className="buyer-timeline-card buyer-timeline-info-card buyer-timeline-payment-card">
                        <div className="buyer-timeline-card-heading">
                            <div className="buyer-timeline-heading-icon payment">
                                <Wallet size={18} />
                            </div>

                            <div>
                                <h3>Payment Information</h3>
                                <p>Your payment details and order total</p>
                            </div>
                        </div>

                        <div className="buyer-timeline-payment-details">
                            <div className="payment-detail-item">
                                <span>Payment Method</span>
                                <strong>{paymentMethod}</strong>
                            </div>

                            <div className="payment-detail-item">
                                <span>Payment Status</span>

                                <strong className={paymentDone ? "paid" : "unpaid"}>
                                    {paymentDone
                                        ? "Paid"
                                        : rejected
                                            ? "Not Required"
                                            : onlinePayment
                                                ? "Payment Pending"
                                                : "Pay on Collection / Delivery"
                                    }
                                </strong>
                            </div>

                            <div className="payment-detail-item total">
                                <span>Order Total</span>
                                <strong>{money(total)}</strong>
                            </div>
                        </div>

                        {onlinePayment && paymentDone && (
                            <div className="buyer-timeline-paid-note">
                                <CheckCircle2 size={16} />
                                Payment verified successfully.
                            </div>
                        )}

                        {onlinePayment &&
                            !paymentDone &&
                            !farmerAccepted &&
                            !rejected && (
                                <div className="buyer-timeline-payment-note">
                                    <ShieldCheck size={16} />
                                    Online payment will be available after the farmer accepts your order.
                                </div>
                            )}

                        {!onlinePayment && !rejected && (
                            <div className="buyer-timeline-payment-note cash">
                                <Wallet size={16} />
                                Pay directly to the farmer during pickup or delivery.
                            </div>
                        )}

                        {paymentRequired && (
                            <div className="buyer-timeline-payment-card-action">
                                <button
                                    className="buyer-timeline-pay-button"
                                    onClick={handlePayNow}
                                    disabled={paying}
                                >
                                    <CreditCard size={16} />
                                    {paying
                                        ? "Opening Razorpay..."
                                        : "Pay Now"}
                                    <ArrowRight size={15} />
                                </button>
                            </div>
                        )}
                    </section>
                </div>

                {/* ORDER ITEMS */}
                <section className="buyer-timeline-card buyer-timeline-items-card">
                    <div className="buyer-timeline-card-heading">
                        <div className="buyer-timeline-heading-icon">
                            <ShoppingBag size={18} />
                        </div>

                        <div>
                            <h3>Items in This Order</h3>
                            <p>
                                {items.length} {items.length === 1 ? "product" : "products"} included
                            </p>
                        </div>
                    </div>

                    <div className="buyer-timeline-items-list">
                        {items.length > 0 ? (
                            items.map((item, index) => {
                                const quantity = Number(item.quantity || item.qty || 1);
                                const price = Number(item.price || item.unitPrice || 0);

                                return (
                                    <div
                                        className="buyer-timeline-product"
                                        key={item._id || item.id || index}
                                        style={{ "--item-index": index }}
                                    >
                                        <div className="buyer-timeline-product-image">
                                            {item.image || item.imageUrl ? (
                                                <img
                                                    src={item.image || item.imageUrl}
                                                    alt={item.name || item.productName || "Product"}
                                                />
                                            ) : (
                                                <ShoppingBag size={20} />
                                            )}
                                        </div>

                                        <div className="buyer-timeline-product-info">
                                            <strong>
                                                {item.name ||
                                                    item.productName ||
                                                    item.title ||
                                                    "Fresh Produce"}
                                            </strong>

                                            <span>
                                                {quantity} {item.unit || "unit"}
                                                {item.farmName
                                                    ? ` · ${item.farmName}`
                                                    : ""}
                                            </span>
                                        </div>

                                        <strong className="buyer-timeline-product-price">
                                            {money(price * quantity)}
                                        </strong>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="buyer-timeline-no-items">
                                Order items will appear here.
                            </p>
                        )}
                    </div>

                    <div className="buyer-timeline-items-total">
                        <span>Order Total</span>
                        <strong>{money(total)}</strong>
                    </div>
                </section>

                {/* CHAT WITH FARMER */}
                <section className="buyer-timeline-help-card">
                    <div className="buyer-timeline-help-icon">
                        <MessageCircle size={20} />
                    </div>

                    <div className="buyer-timeline-help-copy">
                        <h4>Need to talk to the farmer?</h4>
                        <p>
                            Have questions about your order? Connect directly with the farmer
                            for updates, pickup details or delivery queries.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/buyer/chat", {
                            state: {
                                order,
                                orderId: currentId,
                                farmerId: order?.farmerId
                            }
                        })}
                    >
                        Chat with Farmer
                        <ArrowRight size={15} />
                    </button>
                </section>

                {/* VIEW ALL ORDERS */}
                <button
                    className="buyer-timeline-orders-button"
                    onClick={() => navigate(ALL_ORDERS_ROUTE)}
                >
                    <ShoppingBag size={16} />
                    View All Orders
                    <ArrowRight size={15} />
                </button>

                <div className="buyer-timeline-footer-note">
                    <ShieldCheck size={14} />
                    Your order details are safely tracked with CropCircle.
                </div>
            </div>
        </main>
    );
}

export default BuyerOrderTimeline;
