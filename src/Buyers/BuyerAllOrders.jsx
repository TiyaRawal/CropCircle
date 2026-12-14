
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    CreditCard,
    MapPin,
    Package,
    Search,
    ShoppingBag,
    SlidersHorizontal,
    Store,
    Truck,
    Wallet,
    XCircle,
    RefreshCw,
    Leaf,
    ChevronDown,
    MessageCircle
} from "lucide-react";

import "../Styles/Buyers/BuyerAllOrders.css";

const STORAGE_KEY = "cropCircleBuyerOrders";

const readOrders = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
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
    if (raw.includes("out for delivery") || raw.includes("shipped")) return "out-for-delivery";
    if (raw.includes("ready")) return "ready";
    if (raw.includes("complete") || raw.includes("delivered") || raw.includes("picked up")) return "completed";
    if (raw.includes("process")) return "processing";
    if (raw.includes("accept") || raw.includes("confirm")) return "confirmed";

    return "placed";
};

const getStatusLabel = (status) => {
    const labels = {
        placed: "Awaiting Approval",
        confirmed: "Confirmed",
        processing: "Processing",
        ready: "Ready for Pickup",
        "out-for-delivery": "Out for Delivery",
        completed: "Completed",
        rejected: "Rejected",
        cancelled: "Cancelled"
    };

    return labels[status] || "Order Placed";
};

const getPaymentMethod = (order) =>
    String(order?.paymentMethod || order?.payment?.method || "Cash");

const isOnlinePayment = (method) =>
    /online|razorpay|upi|card|net.?banking/i.test(method);

const isPaid = (order) =>
    /paid|success|successful|completed/i.test(
        String(order?.paymentStatus || order?.payment?.status || "")
    );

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

const money = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    })}`;

const formatDate = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
};

const getOrderDate = (order) =>
    order?.createdAt || order?.orderDate || order?.date || null;

function BuyerAllOrders() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("newest");
    const [loading, setLoading] = useState(true);

    const refreshOrders = () => {
        const savedOrders = readOrders();

        const sortedOrders = [...savedOrders].sort((a, b) => {
            const dateA = new Date(getOrderDate(a) || 0).getTime();
            const dateB = new Date(getOrderDate(b) || 0).getTime();
            return dateB - dateA;
        });

        setOrders(sortedOrders);
        setLoading(false);
    };

    useEffect(() => {
        refreshOrders();

        const handleStorage = () => refreshOrders();

        window.addEventListener("storage", handleStorage);

        const interval = window.setInterval(refreshOrders, 2500);

        return () => {
            window.removeEventListener("storage", handleStorage);
            window.clearInterval(interval);
        };
    }, []);

    const counts = useMemo(() => {
        const result = {
            all: orders.length,
            pending: 0,
            active: 0,
            completed: 0,
            cancelled: 0
        };

        orders.forEach((order) => {
            const status = getStatus(order);

            if (status === "placed") {
                result.pending += 1;
            } else if (
                ["confirmed", "processing", "ready", "out-for-delivery"].includes(status)
            ) {
                result.active += 1;
            } else if (status === "completed") {
                result.completed += 1;
            } else if (["cancelled", "rejected"].includes(status)) {
                result.cancelled += 1;
            }
        });

        return result;
    }, [orders]);

    const filteredOrders = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        let result = orders.filter((order) => {
            const status = getStatus(order);

            const matchesFilter =
                activeFilter === "all" ||
                (activeFilter === "pending" && status === "placed") ||
                (
                    activeFilter === "active" &&
                    ["confirmed", "processing", "ready", "out-for-delivery"].includes(status)
                ) ||
                (activeFilter === "completed" && status === "completed") ||
                (activeFilter === "cancelled" && ["cancelled", "rejected"].includes(status));

            const orderId = getOrderId(order).toLowerCase();

            const itemNames = getItems(order)
                .map((item) =>
                    item.name || item.productName || item.title || ""
                )
                .join(" ")
                .toLowerCase();

            const farmerName = String(
                order?.farmerName ||
                order?.farmName ||
                order?.farmer?.name ||
                ""
            ).toLowerCase();

            const matchesSearch =
                !search ||
                orderId.includes(search) ||
                itemNames.includes(search) ||
                farmerName.includes(search);

            return matchesFilter && matchesSearch;
        });

        result = [...result].sort((a, b) => {
            const dateA = new Date(getOrderDate(a) || 0).getTime();
            const dateB = new Date(getOrderDate(b) || 0).getTime();

            return sortOrder === "oldest"
                ? dateA - dateB
                : dateB - dateA;
        });

        return result;
    }, [orders, activeFilter, searchTerm, sortOrder]);

    const openTimeline = (order) => {
        const id = getOrderId(order);
        if (!id) return;

        navigate(`/buyer/ordertimeline/${encodeURIComponent(id)}`, {
            state: { order, orderId: id }
        });
    };

    const openChat = (order) => {
        navigate("/buyer/chat", {
            state: {
                order,
                orderId: getOrderId(order),
                farmerName:
                    order?.farmerName ||
                    order?.farmName ||
                    order?.farmer?.name ||
                    "Local Farmer"
            }
        });
    };

    const filters = [
        { key: "all", label: "All Orders", count: counts.all },
        { key: "pending", label: "Pending", count: counts.pending },
        { key: "active", label: "In Progress", count: counts.active },
        { key: "completed", label: "Completed", count: counts.completed },
        { key: "cancelled", label: "Cancelled", count: counts.cancelled }
    ];

    if (loading) {
        return (
            <main className="buyer-all-orders-page">
                <div className="buyer-all-orders-loading">
                    <RefreshCw size={25} className="buyer-orders-spin" />
                    <p>Loading your orders...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="buyer-all-orders-page">
            <div className="buyer-all-orders-container">

                {/* ORDER HISTORY - PAGE STARTS HERE */}
                <section className="buyer-orders-list-section">
                    <div className="buyer-orders-list-heading">
                        <div>
                            <span className="buyer-orders-section-label">
                                <Leaf size={13} />
                                ORDER HISTORY
                            </span>
                            <h1>All your orders<span>.</span></h1>
                            <p>Find an order and check its latest status.</p>
                        </div>

                        <div className="buyer-orders-sort">
                            <SlidersHorizontal size={15} />
                            <select
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                aria-label="Sort orders"
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                            </select>
                            <ChevronDown size={14} />
                        </div>
                    </div>

                    {/* FILTERS + SEARCH */}
                    <div className="buyer-orders-toolbar">
                        <div className="buyer-orders-filters">
                            {filters.map((filter) => (
                                <button
                                    key={filter.key}
                                    className={`buyer-orders-filter ${activeFilter === filter.key ? "active" : ""}`}
                                    onClick={() => setActiveFilter(filter.key)}
                                >
                                    {filter.label}
                                    <span>{filter.count}</span>
                                </button>
                            ))}
                        </div>

                        <div className="buyer-orders-search">
                            <Search size={17} />
                            <input
                                type="text"
                                placeholder="Search order or product..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />

                            {searchTerm && (
                                <button
                                    type="button"
                                    aria-label="Clear search"
                                    onClick={() => setSearchTerm("")}
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="buyer-orders-results-heading">
                        <span>
                            Showing <strong>{filteredOrders.length}</strong>{" "}
                            {filteredOrders.length === 1 ? "order" : "orders"}
                        </span>
                    </div>

                    {/* ORDER CARDS */}
                    {filteredOrders.length > 0 ? (
                        <div className="buyer-orders-grid">
                            {filteredOrders.map((order, index) => {
                                const id = getOrderId(order);
                                const status = getStatus(order);
                                const items = getItems(order);
                                const total = getTotal(order);
                                const paymentMethod = getPaymentMethod(order);
                                const paymentDone = isPaid(order);
                                const fulfillment = getFulfillment(order);

                                const farmerName =
                                    order?.farmerName ||
                                    order?.farmName ||
                                    order?.farmer?.name ||
                                    "Local Farmer";

                                const firstItem = items[0];
                                const extraItems = Math.max(items.length - 1, 0);

                                const statusClass =
                                    ["cancelled", "rejected"].includes(status)
                                        ? "cancelled"
                                        : status === "completed"
                                            ? "completed"
                                            : ["confirmed", "processing", "ready", "out-for-delivery"].includes(status)
                                                ? "active"
                                                : "pending";

                                return (
                                    <article
                                        className="buyer-orders-card"
                                        key={id || index}
                                        style={{ "--order-index": index }}
                                    >
                                        <div className="buyer-orders-card-top">
                                            <div className="buyer-orders-card-id">
                                                <div className="buyer-orders-card-icon">
                                                    <ShoppingBag size={18} />
                                                </div>

                                                <div>
                                                    <span>ORDER ID</span>
                                                    <strong>#{id || "—"}</strong>
                                                </div>
                                            </div>

                                            <span className={`buyer-orders-status ${statusClass}`}>
                                                {statusClass === "cancelled"
                                                    ? <XCircle size={13} />
                                                    : statusClass === "completed"
                                                        ? <CheckCircle2 size={13} />
                                                        : statusClass === "active"
                                                            ? <RefreshCw size={13} />
                                                            : <Clock3 size={13} />
                                                }
                                                {getStatusLabel(status)}
                                            </span>
                                        </div>

                                        <div className="buyer-orders-card-date">
                                            <CalendarDays size={14} />
                                            Ordered on {formatDate(getOrderDate(order))}
                                        </div>

                                        <div className="buyer-orders-farmer">
                                            <div className="buyer-orders-farmer-icon">
                                                <Store size={16} />
                                            </div>
                                            <div>
                                                <span>ORDER FROM</span>
                                                <strong>{farmerName}</strong>
                                            </div>
                                        </div>

                                        <div className="buyer-orders-product-preview">
                                            <div className="buyer-orders-product-image">
                                                {firstItem?.image || firstItem?.imageUrl ? (
                                                    <img
                                                        src={firstItem.image || firstItem.imageUrl}
                                                        alt={firstItem.name || firstItem.productName || "Produce"}
                                                    />
                                                ) : (
                                                    <Package size={22} />
                                                )}
                                            </div>

                                            <div className="buyer-orders-product-copy">
                                                <strong>
                                                    {firstItem
                                                        ? firstItem.name || firstItem.productName || firstItem.title || "Fresh Produce"
                                                        : "Order items"}
                                                </strong>

                                                <span>
                                                    {firstItem
                                                        ? `${firstItem.quantity || firstItem.qty || 1} ${firstItem.unit || "unit"}`
                                                        : "Product details unavailable"}
                                                    {extraItems > 0 && ` + ${extraItems} more ${extraItems === 1 ? "item" : "items"}`}
                                                </span>
                                            </div>

                                            <div className="buyer-orders-item-count">
                                                {items.length} {items.length === 1 ? "Item" : "Items"}
                                            </div>
                                        </div>

                                        <div className="buyer-orders-card-details">
                                            <div className="buyer-orders-detail">
                                                <span>Fulfilment</span>
                                                <strong>
                                                    {fulfillment === "pickup"
                                                        ? <Store size={14} />
                                                        : <Truck size={14} />
                                                    }
                                                    {fulfillment === "pickup" ? "Farm Pickup" : "Delivery"}
                                                </strong>
                                            </div>

                                            <div className="buyer-orders-detail">
                                                <span>Payment</span>
                                                <strong>
                                                    {isOnlinePayment(paymentMethod)
                                                        ? <CreditCard size={14} />
                                                        : <Wallet size={14} />
                                                    }
                                                    {paymentDone
                                                        ? "Paid"
                                                        : isOnlinePayment(paymentMethod)
                                                            ? "Pending"
                                                            : "Cash"}
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="buyer-orders-card-bottom">
                                            <div className="buyer-orders-total">
                                                <span>Order Total</span>
                                                <strong>{money(total)}</strong>
                                            </div>

                                            <div className="buyer-orders-actions">
                                                {status === "placed" && (
                                                    <button
                                                        className="buyer-orders-chat-btn"
                                                        onClick={() => openChat(order)}
                                                    >
                                                        <MessageCircle size={15} />
                                                        Chat Farmer
                                                    </button>
                                                )}

                                                <button
                                                    className="buyer-orders-track-btn"
                                                    onClick={() => openTimeline(order)}
                                                    disabled={!id}
                                                >
                                                    Track Order
                                                    <ArrowRight size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="buyer-orders-empty">
                            <div className="buyer-orders-empty-art">
                                <ShoppingBag size={35} />
                                <Leaf size={18} />
                            </div>

                            <h3>
                                {searchTerm
                                    ? "No matching orders found"
                                    : activeFilter === "all"
                                        ? "No orders yet"
                                        : "No orders in this category"
                                }
                            </h3>

                            <p>
                                {searchTerm
                                    ? "Try searching with a different order ID, product or farmer name."
                                    : activeFilter === "all"
                                        ? "Your fresh produce journey starts here. Explore products from local farmers."
                                        : "Orders matching this filter will appear here."
                                }
                            </p>

                            {searchTerm ? (
                                <button
                                    className="buyer-orders-empty-btn"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setActiveFilter("all");
                                    }}
                                >
                                    Clear Search
                                    <ArrowRight size={16} />
                                </button>
                            ) : activeFilter !== "all" ? (
                                <button
                                    className="buyer-orders-empty-btn"
                                    onClick={() => setActiveFilter("all")}
                                >
                                    View All Orders
                                    <ArrowRight size={16} />
                                </button>
                            ) : (
                                <button
                                    className="buyer-orders-empty-btn"
                                    onClick={() => navigate("/buyer/products")}
                                >
                                    Explore Products
                                    <ArrowUpRight size={16} />
                                </button>
                            )}
                        </div>
                    )}
                </section>

                {/* BOTTOM NOTE */}
                {orders.length > 0 && (
                    <div className="buyer-orders-bottom-note">
                        <div className="buyer-orders-bottom-icon">
                            <MapPin size={18} />
                        </div>
                        <div>
                            <strong>From nearby farms to your table</strong>
                            <p>
                                Need an update? Open your order timeline to view
                                progress and connect with the farmer.
                            </p>
                        </div>
                        <Leaf size={22} className="buyer-orders-bottom-leaf" />
                    </div>
                )}
            </div>
        </main>
    );
}

export default BuyerAllOrders;
