
import {
    LayoutDashboard,
    UserRound,
    Package,
    Plus,
    ShoppingBag,
    MessageCircle,
    CheckCircle2,
    Settings,
    LogOut,
    Bell,
    MapPin,
    ArrowUpRight,
    ArrowRight,
    TrendingUp,
    Clock3,
    Truck,
    Leaf,
    Sprout,
    CalendarDays,
    MoreHorizontal,
    CircleCheck,
    Wheat,
    Carrot,
    Apple,
    Menu
} from "lucide-react";
import "../Styles/Farmers/FarmerDashboard.css";

const stats = [
    {
        title: "Total Products",
        value: "24",
        note: "Products listed",
        icon: Package,
        color: "green"
    },
    {
        title: "New Orders",
        value: "08",
        note: "Awaiting response",
        icon: ShoppingBag,
        color: "yellow"
    },
    {
        title: "Active Orders",
        value: "12",
        note: "Currently processing",
        icon: Truck,
        color: "red"
    },
    {
        title: "Completed Orders",
        value: "36",
        note: "Successfully delivered",
        icon: CheckCircle2,
        color: "blue"
    }
];

const orders = [
    {
        id: "#CC1024",
        buyer: "Green Bowl Restaurant",
        product: "Fresh Tomatoes",
        quantity: "25 kg",
        date: "02 Dec 2026",
        status: "New",
        statusClass: "new"
    },
    {
        id: "#CC1023",
        buyer: "The Organic Kitchen",
        product: "Spinach",
        quantity: "10 kg",
        date: "01 Dec 2026",
        status: "Preparing",
        statusClass: "preparing"
    },
    {
        id: "#CC1022",
        buyer: "Harvest Cafe",
        product: "Potatoes",
        quantity: "40 kg",
        date: "01 Dec 2026",
        status: "Out for Delivery",
        statusClass: "delivery"
    }
];

const products = [
    {
        name: "Fresh Tomatoes",
        category: "Vegetables",
        quantity: "120 kg available",
        price: "₹30/kg",
        icon: Carrot,
        color: "tomato"
    },
    {
        name: "Organic Spinach",
        category: "Leafy Greens",
        quantity: "45 kg available",
        price: "₹25/kg",
        icon: Leaf,
        color: "spinach"
    },
    {
        name: "Fresh Apples",
        category: "Fruits",
        quantity: "80 kg available",
        price: "₹90/kg",
        icon: Apple,
        color: "apple"
    }
];

function DashboardStats() {
    return (
        <div className="fd-stats-grid">
            {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <div className="fd-stat-card" key={item.title}>
                        <div className={`fd-stat-icon ${item.color}`}>
                            <Icon size={21} />
                        </div>
                        <div className="fd-stat-info">
                            <p>{item.title}</p>
                            <h3>{item.value}</h3>
                            <span>{item.note}</span>
                        </div>
                        <ArrowUpRight className="fd-stat-arrow" size={18} />
                    </div>
                );
            })}
        </div>
    );
}

function RecentOrders() {
    return (
        <div className="fd-panel fd-orders-panel">
            <div className="fd-panel-heading">
                <div>
                    <h3>Recent Orders</h3>
                    <p>Keep track of your latest reservations</p>
                </div>
                <button className="fd-text-button">View All <ArrowRight size={15} /></button>
            </div>

            <div className="fd-orders-list">
                {orders.map((order) => (
                    <div className="fd-order-row" key={order.id}>
                        <div className="fd-order-icon">
                            <ShoppingBag size={19} />
                        </div>
                        <div className="fd-order-main">
                            <strong>{order.buyer}</strong>
                            <span>{order.product} · {order.quantity}</span>
                            <small>{order.id} · {order.date}</small>
                        </div>
                        <span className={`fd-status ${order.statusClass}`}>
                            {order.status}
                        </span>
                        <button className="fd-more-button"><MoreHorizontal size={19} /></button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ProductOverview() {
    return (
        <div className="fd-panel fd-products-panel">
            <div className="fd-panel-heading">
                <div>
                    <h3>Your Products</h3>
                    <p>Manage your available farm produce</p>
                </div>
                <button className="fd-text-button">View All <ArrowRight size={15} /></button>
            </div>

            <div className="fd-product-list">
                {products.map((product) => {
                    const Icon = product.icon;

                    return (
                        <div className="fd-product-row" key={product.name}>
                            <div className={`fd-product-icon ${product.color}`}>
                                <Icon size={22} />
                            </div>
                            <div className="fd-product-info">
                                <strong>{product.name}</strong>
                                <span>{product.category}</span>
                                <small>{product.quantity}</small>
                            </div>
                            <strong className="fd-product-price">{product.price}</strong>
                            <button className="fd-more-button"><MoreHorizontal size={19} /></button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function MessagesPanel() {
    return (
        <div className="fd-panel fd-messages-panel">
            <div className="fd-panel-heading">
                <div>
                    <h3>Recent Messages</h3>
                    <p>Stay connected with your Buyers</p>
                </div>
                <button className="fd-text-button">View All <ArrowRight size={15} /></button>
            </div>

            <div className="fd-message-row">
                <div className="fd-message-avatar">GB</div>
                <div className="fd-message-info">
                    <strong>Green Bowl Restaurant</strong>
                    <span>Can you arrange another 10 kg?</span>
                </div>
                <small>10:42 AM</small>
            </div>
            <div className="fd-message-row">
                <div className="fd-message-avatar peach">OK</div>
                <div className="fd-message-info">
                    <strong>The Organic Kitchen</strong>
                    <span>Thank you for the fresh produce!</span>
                </div>
                <small>Yesterday</small>
            </div>
            <div className="fd-message-row">
                <div className="fd-message-avatar yellow">HC</div>
                <div className="fd-message-info">
                    <strong>Harvest Cafe</strong>
                    <span>What is the availability of apples?</span>
                </div>
                <small>Yesterday</small>
            </div>
        </div>
    );
}

function FarmAvailability() {
    return (
        <div className="fd-availability-card">
            <div className="fd-availability-top">
                <div className="fd-availability-icon"><Sprout size={22} /></div>
                <span className="fd-available-label"><span></span> Farm Active</span>
            </div>
            <h3>Your farm is looking good!</h3>
            <p>Your products are visible to nearby Buyers. Keep your availability updated to receive more reservations.</p>
            <div className="fd-availability-footer">
                <span><CircleCheck size={16} /> 24 products listed</span>
                <ArrowUpRight size={18} />
            </div>
        </div>
    );
}

function DashboardContent() {
    return (
        <>
            <div className="fd-welcome">
                <div>
                    <span className="fd-eyebrow"><Sprout size={15} /> FARMER OVERVIEW</span>
                    <h1>Good morning, Farmer! <span>🌿</span></h1>
                    <p>Here's what's happening with your farm today.</p>
                    <div className="fd-farm-location">
                        <MapPin size={15} /> Green Valley Farm, Ahmedabad
                    </div>
                </div>
                <button className="fd-add-product"><Plus size={18} /> Add New Product</button>
            </div>

            <DashboardStats />

            <div className="fd-main-grid">
                <RecentOrders />
                <FarmAvailability />
            </div>

            <div className="fd-bottom-grid">
                <ProductOverview />
                <MessagesPanel />
            </div>
        </>
    );
}

function DashboardHeader({ sidebar = false }) {
    return (
        <header className="fd-header">
            <div className="fd-brand">
                <div className="fd-brand-icon"><Sprout size={23} /></div>
                <div>
                    <strong>CropCircle</strong>
                    <span>Farmer Portal</span>
                </div>
            </div>

            {sidebar ? (
                <div className="fd-header-right">
                    <span className="fd-header-date"><CalendarDays size={15} /> 02 December 2026</span>
                    <button className="fd-notification"><Bell size={19} /><i></i></button>
                    <div className="fd-profile">
                        <div className="fd-profile-avatar">GV</div>
                        <div><strong>Green Valley</strong><span>Farmer</span></div>
                    </div>
                </div>
            ) : (
                <div className="fd-header-right">
                    <button className="fd-notification"><Bell size={19} /><i></i></button>
                    <div className="fd-profile">
                        <div className="fd-profile-avatar">GV</div>
                        <div><strong>Green Valley</strong><span>Farmer Account</span></div>
                    </div>
                </div>
            )}
        </header>
    );
}

function FarmerDashboardWithSidebar() {
    const menuItems = [
        { label: "Dashboard", icon: LayoutDashboard, active: true },
        { label: "My Profile", icon: UserRound },
        { label: "My Products", icon: Package },
        { label: "Add Product", icon: Plus },
        { label: "Orders", icon: ShoppingBag, count: "08" },
        { label: "Messages", icon: MessageCircle, count: "3" },
        { label: "Completed Orders", icon: CheckCircle2 }
    ];

    return (
        <div className="farmer-dashboard fd-sidebar-design">
            <DashboardHeader sidebar />

            <div className="fd-sidebar-layout">
                <aside className="fd-sidebar">
                    <div className="fd-sidebar-label">MAIN MENU</div>
                    <nav>
                        {menuItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <button className={`fd-sidebar-link ${item.active ? "active" : ""}`} key={item.label}>
                                    <Icon size={19} />
                                    <span>{item.label}</span>
                                    {item.count && <small>{item.count}</small>}
                                </button>
                            );
                        })}
                    </nav>

                    <div className="fd-sidebar-bottom">
                        <div className="fd-sidebar-label">PREFERENCES</div>
                        <button className="fd-sidebar-link"><Settings size={19} /><span>Settings</span></button>
                        <button className="fd-sidebar-link"><LogOut size={19} /><span>Logout</span></button>
                        <div className="fd-sidebar-help">
                            <div><Sprout size={20} /></div>
                            <strong>Need a hand?</strong>
                            <p>We're here to help you grow.</p>
                            <button>Get Support <ArrowUpRight size={14} /></button>
                        </div>
                    </div>
                </aside>

                <main className="fd-main-content">
                    <DashboardContent />
                    <footer className="fd-footer">© 2026 CropCircle. Growing together, naturally.</footer>
                </main>
            </div>
        </div>
    );
}

function FarmerDashboardWithoutSidebar() {
    const tabs = [
        { label: "Overview", icon: LayoutDashboard, active: true },
        { label: "My Products", icon: Package },
        { label: "Add Product", icon: Plus },
        { label: "Orders", icon: ShoppingBag, count: "08" },
        { label: "Messages", icon: MessageCircle },
        { label: "My Profile", icon: UserRound }
    ];

    return (
        <div className="farmer-dashboard fd-top-design">
            <DashboardHeader />

            <div className="fd-top-nav">
                <nav>
                    {tabs.map((tab) => {
                        const Icon = tab.icon;

                        return (
                            <button className={`fd-top-tab ${tab.active ? "active" : ""}`} key={tab.label}>
                                <Icon size={17} />
                                {tab.label}
                                {tab.count && <small>{tab.count}</small>}
                            </button>
                        );
                    })}
                </nav>
                <button className="fd-top-logout"><LogOut size={16} /> Logout</button>
            </div>

            <main className="fd-top-main">
                <DashboardContent />
                <footer className="fd-footer">© 2026 CropCircle. Growing together, naturally.</footer>
            </main>
        </div>
    );
}

export { FarmerDashboardWithSidebar, FarmerDashboardWithoutSidebar };
export default FarmerDashboardWithoutSidebar;
