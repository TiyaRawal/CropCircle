
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    X,
    Search,
    Send,
    Paperclip,
    MoreVertical,
    ArrowLeft,
    MessageCircle,
    CheckCheck,
    Leaf,
    Phone,
    Info,
    Smile,
    ShoppingBasket,
} from "lucide-react";
import "../Styles/Buyers/BuyerChat.css";

const initialChats = [
    {
        id: 1,
        farmerName: "Green Valley Farm",
        ownerName: "Rahul Patel",
        initials: "GV",
        product: "Fresh Tomatoes",
        orderId: "CC-2026-1042",
        lastMessage: "Your order is being prepared.",
        time: "10:42 AM",
        unread: 2,
        online: true,
        messages: [
            {
                id: 1,
                text: "Hello! I have placed an order for fresh tomatoes.",
                sender: "buyer",
                time: "10:30 AM",
            },
            {
                id: 2,
                text: "Hello! Thank you for ordering from Green Valley Farm.",
                sender: "farmer",
                time: "10:35 AM",
            },
            {
                id: 3,
                text: "Could you please confirm the available quantity?",
                sender: "buyer",
                time: "10:38 AM",
            },
            {
                id: 4,
                text: "Yes, the quantity is available. Your order is being prepared.",
                sender: "farmer",
                time: "10:42 AM",
            },
        ],
    },
    {
        id: 2,
        farmerName: "Sunrise Organic Farm",
        ownerName: "Amit Shah",
        initials: "SO",
        product: "Organic Spinach",
        orderId: "CC-2026-1038",
        lastMessage: "Thank you!",
        time: "Yesterday",
        unread: 0,
        online: false,
        messages: [
            {
                id: 1,
                text: "Hi, is the spinach freshly harvested?",
                sender: "buyer",
                time: "04:20 PM",
            },
            {
                id: 2,
                text: "Yes! It is fresh and ready for pickup.",
                sender: "farmer",
                time: "04:25 PM",
            },
            {
                id: 3,
                text: "Thank you!",
                sender: "buyer",
                time: "04:30 PM",
            },
        ],
    },
    {
        id: 3,
        farmerName: "Nature's Basket Farm",
        ownerName: "Karan Desai",
        initials: "NB",
        product: "Fresh Carrots",
        orderId: "CC-2026-1029",
        lastMessage: "Pickup is available tomorrow.",
        time: "Mon",
        unread: 0,
        online: true,
        messages: [
            {
                id: 1,
                text: "Can I collect my order tomorrow?",
                sender: "buyer",
                time: "11:10 AM",
            },
            {
                id: 2,
                text: "Yes, pickup is available tomorrow.",
                sender: "farmer",
                time: "11:15 AM",
            },
        ],
    },
];

function BuyerChat() {
    const location = useLocation();
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const incomingOrder = location.state?.order;
    const incomingFarmerName =
        location.state?.farmerName ||
        incomingOrder?.farmerName ||
        incomingOrder?.farmName ||
        "";

    const incomingOrderId =
        location.state?.orderId ||
        incomingOrder?._id ||
        incomingOrder?.orderId ||
        "";

    const [chats, setChats] = useState(initialChats);
    const [selectedChatId, setSelectedChatId] = useState(1);
    const [message, setMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [showMobileChat, setShowMobileChat] = useState(false);
    const [showOptions, setShowOptions] = useState(false);

    useEffect(() => {
        if (!incomingFarmerName) return;

        const matchedChat = chats.find((chat) =>
            chat.farmerName.toLowerCase().includes(
                incomingFarmerName.toLowerCase()
            ) ||
            incomingFarmerName.toLowerCase().includes(
                chat.farmerName.toLowerCase()
            )
        );

        if (matchedChat) {
            setSelectedChatId(matchedChat.id);
            setShowMobileChat(true);
            return;
        }

        const newChat = {
            id: Date.now(),
            farmerName: incomingFarmerName,
            ownerName: incomingOrder?.farmerName || "Farm Owner",
            initials: incomingFarmerName
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
            product:
                incomingOrder?.productName ||
                incomingOrder?.items?.[0]?.productName ||
                "Your Order",
            orderId: incomingOrderId || "Order Details",
            lastMessage: "Start a conversation",
            time: "Now",
            unread: 0,
            online: false,
            messages: [],
        };

        setChats((prev) => [newChat, ...prev]);
        setSelectedChatId(newChat.id);
        setShowMobileChat(true);
    }, [incomingFarmerName]);

    const selectedChat = chats.find(
        (chat) => chat.id === selectedChatId
    );

    const filteredChats = chats.filter((chat) =>
        chat.farmerName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [selectedChat?.messages]);

    const selectChat = (chat) => {
        setSelectedChatId(chat.id);
        setShowMobileChat(true);

        setChats((prev) =>
            prev.map((item) =>
                item.id === chat.id ? { ...item, unread: 0 } : item
            )
        );
    };

    const sendMessage = (e) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage || !selectedChat) return;

        const now = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        const newMessage = {
            id: Date.now(),
            text: trimmedMessage,
            sender: "buyer",
            time: now,
        };

        setChats((prev) =>
            prev.map((chat) =>
                chat.id === selectedChatId
                    ? {
                        ...chat,
                        messages: [...chat.messages, newMessage],
                        lastMessage: trimmedMessage,
                        time: now,
                    }
                    : chat
            )
        );

        setMessage("");
        inputRef.current?.focus();
    };

    const closeChat = () => {
        navigate(-1);
    };

    return (
        <div className="buyer-chat-overlay" onClick={closeChat}>
            <aside
                className="buyer-chat-drawer"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Drawer Header */}
                <div className="buyer-chat-topbar">
                    <div className="buyer-chat-brand">
                        <div className="buyer-chat-brand-icon">
                            <Leaf size={20} />
                        </div>

                        <div>
                            <h2>CropCircle Chat</h2>
                            <span>Connect with local farmers</span>
                        </div>
                    </div>

                    <button
                        className="buyer-chat-close"
                        onClick={closeChat}
                        aria-label="Close chat"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Main Chat Layout */}
                <div className="buyer-chat-layout">

                    {/* Conversation Sidebar */}
                    <section
                        className={`buyer-chat-sidebar ${
                            showMobileChat ? "mobile-hidden" : ""
                        }`}
                    >
                        <div className="buyer-chat-sidebar-heading">
                            <div>
                                <h3>Messages</h3>
                                <p>Your farmer conversations</p>
                            </div>

                            <span className="buyer-chat-total">
                                {chats.length}
                            </span>
                        </div>

                        <div className="buyer-chat-search">
                            <Search size={17} />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />
                        </div>

                        <div className="buyer-chat-list">
                            {filteredChats.length > 0 ? (
                                filteredChats.map((chat) => (
                                    <button
                                        key={chat.id}
                                        className={`buyer-chat-list-item ${
                                            selectedChatId === chat.id
                                                ? "active"
                                                : ""
                                        }`}
                                        onClick={() => selectChat(chat)}
                                    >
                                        <div className="buyer-chat-avatar-wrap">
                                            <div className="buyer-chat-avatar">
                                                {chat.initials}
                                            </div>

                                            {chat.online && (
                                                <span className="buyer-chat-online-dot" />
                                            )}
                                        </div>

                                        <div className="buyer-chat-list-content">
                                            <div className="buyer-chat-list-top">
                                                <h4>{chat.farmerName}</h4>
                                                <span>{chat.time}</span>
                                            </div>

                                            <div className="buyer-chat-list-bottom">
                                                <p>{chat.lastMessage}</p>

                                                {chat.unread > 0 && (
                                                    <span className="buyer-chat-unread">
                                                        {chat.unread}
                                                    </span>
                                                )}
                                            </div>

                                            <span className="buyer-chat-product-label">
                                                {chat.product}
                                            </span>
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="buyer-chat-no-results">
                                    <Search size={25} />
                                    <p>No conversations found</p>
                                </div>
                            )}
                        </div>

                        <div className="buyer-chat-sidebar-footer">
                            <Leaf size={15} />
                            <span>Supporting local farmers, together.</span>
                        </div>
                    </section>

                    {/* Conversation Panel */}
                    <section
                        className={`buyer-chat-conversation ${
                            showMobileChat ? "mobile-visible" : ""
                        }`}
                    >
                        {selectedChat ? (
                            <>
                                {/* Conversation Header */}
                                <div className="buyer-chat-conversation-header">
                                    <button
                                        className="buyer-chat-back"
                                        onClick={() =>
                                            setShowMobileChat(false)
                                        }
                                    >
                                        <ArrowLeft size={19} />
                                    </button>

                                    <div className="buyer-chat-avatar large">
                                        {selectedChat.initials}
                                    </div>

                                    <div className="buyer-chat-person-info">
                                        <h3>{selectedChat.farmerName}</h3>
                                        <p>
                                            <span
                                                className={
                                                    selectedChat.online
                                                        ? "online-text"
                                                        : ""
                                                }
                                            >
                                                {selectedChat.online
                                                    ? "● Online"
                                                    : "Farmer"}
                                            </span>
                                            <span className="buyer-chat-dot-separator">
                                                •
                                            </span>
                                            {selectedChat.ownerName}
                                        </p>
                                    </div>

                                    <div className="buyer-chat-header-actions">
                                        <button
                                            title="Farmer information"
                                            onClick={() =>
                                                setShowOptions(!showOptions)
                                            }
                                        >
                                            <Info size={19} />
                                        </button>

                                        <button
                                            title="More options"
                                            onClick={() =>
                                                setShowOptions(!showOptions)
                                            }
                                        >
                                            <MoreVertical size={20} />
                                        </button>

                                        {showOptions && (
                                            <div className="buyer-chat-options">
                                                <div>
                                                    <strong>Order details</strong>
                                                    <span>
                                                        {selectedChat.orderId}
                                                    </span>
                                                </div>
                                                <div>
                                                    <strong>Product</strong>
                                                    <span>
                                                        {selectedChat.product}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Order Information */}
                                <div className="buyer-chat-order-strip">
                                    <div className="buyer-chat-order-icon">
                                        <ShoppingBasket size={19} />
                                    </div>

                                    <div className="buyer-chat-order-info">
                                        <span>ORDER CONVERSATION</span>
                                        <strong>{selectedChat.product}</strong>
                                    </div>

                                    <div className="buyer-chat-order-id">
                                        {selectedChat.orderId}
                                    </div>
                                </div>

                                {/* Messages */}
                                <div className="buyer-chat-messages">
                                    <div className="buyer-chat-date">
                                        <span>Today</span>
                                    </div>

                                    {selectedChat.messages.length > 0 ? (
                                        selectedChat.messages.map((msg) => (
                                            <div
                                                key={msg.id}
                                                className={`buyer-chat-message-row ${
                                                    msg.sender === "buyer"
                                                        ? "sent"
                                                        : "received"
                                                }`}
                                            >
                                                {msg.sender === "farmer" && (
                                                    <div className="buyer-chat-mini-avatar">
                                                        {selectedChat.initials}
                                                    </div>
                                                )}

                                                <div className="buyer-chat-message-content">
                                                    <div className="buyer-chat-bubble">
                                                        {msg.text}
                                                    </div>

                                                    <div className="buyer-chat-message-time">
                                                        {msg.time}

                                                        {msg.sender === "buyer" && (
                                                            <CheckCheck
                                                                size={14}
                                                                className="buyer-chat-read-icon"
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="buyer-chat-empty">
                                            <div className="buyer-chat-empty-icon">
                                                <MessageCircle size={28} />
                                            </div>
                                            <h3>Start a conversation</h3>
                                            <p>
                                                Send a message to{" "}
                                                {selectedChat.farmerName} about
                                                your order.
                                            </p>
                                        </div>
                                    )}

                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Message Input */}
                                <form
                                    className="buyer-chat-input-area"
                                    onSubmit={sendMessage}
                                >
                                    <div className="buyer-chat-input-box">
                                        <button
                                            type="button"
                                            className="buyer-chat-attachment"
                                            title="Attachment (UI only)"
                                        >
                                            <Paperclip size={19} />
                                        </button>

                                        <input
                                            ref={inputRef}
                                            type="text"
                                            placeholder="Write a message..."
                                            value={message}
                                            onChange={(e) =>
                                                setMessage(e.target.value)
                                            }
                                        />

                                        <button
                                            type="button"
                                            className="buyer-chat-emoji"
                                            title="Emoji (UI only)"
                                        >
                                            <Smile size={19} />
                                        </button>
                                    </div>

                                    <button
                                        type="submit"
                                        className="buyer-chat-send"
                                        disabled={!message.trim()}
                                        aria-label="Send message"
                                    >
                                        <Send size={18} />
                                    </button>
                                </form>

                                <div className="buyer-chat-bottom-note">
                                    <Leaf size={13} />
                                    <span>
                                        Keep your conversations friendly and
                                        respectful.
                                    </span>
                                </div>
                            </>
                        ) : (
                            <div className="buyer-chat-select-empty">
                                <MessageCircle size={42} />
                                <h3>Select a conversation</h3>
                                <p>
                                    Choose a farmer from the list to start
                                    chatting.
                                </p>
                            </div>
                        )}
                    </section>
                </div>
            </aside>
        </div>
    );
}

export default BuyerChat;
