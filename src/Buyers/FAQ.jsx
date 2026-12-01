import React, { useMemo, useState } from "react";
import {
  Search, ChevronDown, Sprout, Store, ShoppingBasket, Truck,
  CreditCard, MapPin, MessageCircle, ShieldCheck, PackageCheck,
  Leaf, HelpCircle, X,
} from "lucide-react";
import "../Styles/Buyers/FAQ.css";

const faqData = [
  { id: 1, role: "Farmer", category: "Getting Started", question: "How do I join CropCircle as a farmer?", answer: "Choose Farmer during sign up and create your account. After logging in, complete your farm profile with your farm name, location and contact details. Once your profile is complete, you can start listing your produce.", icon: Sprout },
  { id: 2, role: "Farmer", category: "Products & Listings", question: "How can I add my produce to CropCircle?", answer: "Open Add Produce from your farmer dashboard. Add the product name, category, photos, description, price, unit and available quantity. You can edit a listing, update its stock or mark it unavailable whenever needed.", icon: Leaf },
  { id: 3, role: "Farmer", category: "Orders & Reservations", question: "How will I receive orders from buyers?", answer: "When a buyer places an order for your produce, it appears in your Manage Orders section. Review the requested items and quantities, then accept or reject the order. The buyer can see the updated order status.", icon: PackageCheck },
  { id: 4, role: "Farmer", category: "Pickup & Delivery", question: "Can I offer both pickup and delivery?", answer: "You can select the fulfilment options available for your produce. For in-person pickup, provide a pickup location and suitable time slots. If you offer delivery, add the delivery availability and any applicable delivery information.", icon: Truck },
  { id: 5, role: "Farmer", category: "Payments", question: "Which payment methods can I accept?", answer: "You can specify the payment methods you accept, such as online payment or cash, according to the options enabled on your listing. Check the order details before confirming an order so the buyer knows the available payment method.", icon: CreditCard },
  { id: 6, role: "Farmer", category: "Orders & Reservations", question: "Can I update an order after accepting it?", answer: "Yes. Use Manage Orders to update the order through the available stages, such as Processing, Ready for Pickup or Out for Delivery, and Completed. Keep the buyer informed if anything changes.", icon: PackageCheck },
  { id: 7, role: "Buyer", category: "Getting Started", question: "How do I buy produce on CropCircle?", answer: "Create a Buyer account and complete your buyer profile. Browse available produce, use location and other filters to find suitable listings, open product details, choose your quantity and add the items to your cart to continue with the order.", icon: ShoppingBasket },
  { id: 8, role: "Buyer", category: "Products & Listings", question: "Can I see farmers near my location?", answer: "Yes. Use the location filter on the products page to discover produce listed by farms in your preferred area. Public listings show general location information; private farm contact and exact pickup details are shared only when relevant to an order.", icon: MapPin },
  { id: 9, role: "Buyer", category: "Orders & Reservations", question: "Can I order different products from different farmers together?", answer: "You can add available products to your cart. If the cart contains products from multiple farmers, the order process may handle them as separate farmer orders so each farmer can confirm and manage their own items.", icon: ShoppingBasket },
  { id: 10, role: "Buyer", category: "Pickup & Delivery", question: "How do I choose between pickup and delivery?", answer: "The product details show the fulfilment options offered by that farmer. Select an available option while placing your order. For pickup, follow the confirmed location and timing; for delivery, track the order using its latest status.", icon: Truck },
  { id: 11, role: "Buyer", category: "Payments", question: "When do I need to pay for my order?", answer: "Available payment options are shown during the order process. If you choose online payment, complete the payment flow before the order is confirmed. If cash is offered and selected, payment is settled at the agreed pickup or delivery point.", icon: CreditCard },
  { id: 12, role: "Buyer", category: "Orders & Reservations", question: "Where can I track my order?", answer: "Open My Orders or Order Tracking from your buyer account. You can check whether the farmer has accepted the order and follow the latest status, including preparation, ready for pickup, out for delivery and completion where applicable.", icon: PackageCheck },
  { id: 13, role: "Buyer", category: "Communication", question: "Can I contact the farmer about my order?", answer: "Yes. Use the chat option associated with your order to discuss product availability, pickup timing or delivery-related details with the farmer. Keep order-related communication within CropCircle where possible.", icon: MessageCircle },
  { id: 14, role: "Common", category: "Account & Safety", question: "Do I need to complete my profile before using CropCircle?", answer: "You can explore public pages without an account. To use role-specific features, sign up and log in. Farmers need to complete their farm profile before listing produce, and buyers need to complete their buyer profile before placing orders.", icon: ShieldCheck },
  { id: 15, role: "Common", category: "Account & Safety", question: "Is my personal information visible to everyone?", answer: "No. Public visitors can browse basic product information and general farm location. Private information such as personal contact details and exact pickup information should not be displayed publicly and is shared only when needed for an order.", icon: ShieldCheck },
  { id: 16, role: "Common", category: "Website & General", question: "What if I have a question that is not listed here?", answer: "For an existing order, use the order chat to discuss details directly with the other party. You can also review the relevant FAQ topics for guidance.", icon: MessageCircle },
  { id: 17, role: "Common", category: "Website & General", question: "Can I browse CropCircle without creating an account?", answer: "Yes. Anyone can explore the Home, About, Services, FAQ, Categories and public Products pages. You will need to sign up and log in to view complete product details, place orders or use chat.", icon: HelpCircle },
  { id: 18, role: "Common", category: "Website & General", question: "Why do I need to log in to view complete product details?", answer: "Login helps CropCircle provide a safer experience for farmers and buyers. Public visitors can see basic listing information, while complete details and order-related actions are available to registered users.", icon: ShieldCheck },
  { id: 20, role: "Common", category: "Website & General", question: "Is CropCircle available for both farmers and restaurants?", answer: "Yes. CropCircle connects local farmers who list fresh produce with restaurants and buyers who discover and order produce directly from nearby farms.", icon: Store },
];

const categories = ["All Topics", "Getting Started", "Products & Listings", "Orders & Reservations", "Pickup & Delivery", "Payments", "Communication", "Account & Safety", "Website & General"];

export default function FAQ() {
  const [activeRole, setActiveRole] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All Topics");
  const [searchTerm, setSearchTerm] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const roleFaqs = useMemo(() => faqData.filter(faq => activeRole === "All" || faq.role === activeRole), [activeRole]);
  const filteredFaqs = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return roleFaqs.filter(faq => {
      const categoryMatch = activeCategory === "All Topics" || faq.category === activeCategory;
      const searchMatch = !search || faq.question.toLowerCase().includes(search) || faq.answer.toLowerCase().includes(search) || faq.category.toLowerCase().includes(search);
      return categoryMatch && searchMatch;
    });
  }, [roleFaqs, activeCategory, searchTerm]);

  const resetFilters = () => { setSearchTerm(""); setActiveCategory("All Topics"); setActiveRole("All"); setOpenFaq(null); };

  return (
    <main className="cc-faq-page">
      <section className="cc-faq-heading-section">
        <div className="container cc-faq-container">
          <div className="cc-faq-heading-copy">
            <span className="cc-faq-eyebrow"><span className="cc-faq-eyebrow-icon"><Sprout size={15} /></span> CROP CIRCLE · HERE TO HELP</span>
            <h1>Frequently Asked <em>Questions</em></h1>
            <span className="cc-faq-heading-rule" aria-hidden="true"><i /></span>
            <p>Helpful answers for farmers and buyers, all in one place.</p>
          </div>
        </div>
      </section>

      <section className="cc-faq-main container cc-faq-container">
        <div className="cc-faq-toolbar">
          <div className="cc-faq-role-switch" role="group" aria-label="Filter questions by role">
            <button type="button" className={activeRole === "All" ? "active" : ""} onClick={() => { setActiveRole("All"); setOpenFaq(null); }}><HelpCircle size={16} /> All Questions</button>
            <button type="button" className={activeRole === "Farmer" ? "active farmer-active" : ""} onClick={() => { setActiveRole("Farmer"); setOpenFaq(null); }}><Sprout size={16} /> Farmer</button>
            <button type="button" className={activeRole === "Buyer" ? "active buyer-active" : ""} onClick={() => { setActiveRole("Buyer"); setOpenFaq(null); }}><Store size={16} /> Buyer</button>
            <button type="button" className={activeRole === "Common" ? "active common-active" : ""} onClick={() => { setActiveRole("Common"); setOpenFaq(null); }}><HelpCircle size={16} /> Common &amp; Website</button>
          </div>
          <div className="cc-faq-search">
            <Search size={18} />
            <input value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setOpenFaq(null); }} placeholder="Search questions..." aria-label="Search frequently asked questions" />
            {searchTerm && <button type="button" className="cc-faq-search-clear" onClick={() => setSearchTerm("")} aria-label="Clear search"><X size={16} /></button>}
          </div>
        </div>

        <div className="cc-faq-content-grid">
          <aside className="cc-faq-sidebar">
            <div className="cc-faq-sidebar-heading"><span>EXPLORE TOPICS</span><small>{roleFaqs.length} answers</small></div>
            <div className="cc-faq-topic-list">
              {categories.map((category, topicIndex) => {
                const count = category === "All Topics" ? roleFaqs.length : roleFaqs.filter(faq => faq.category === category).length;
                return <button type="button" key={category} style={{ "--topic-index": topicIndex }} className={activeCategory === category ? "active" : ""} onClick={() => { setActiveCategory(category); setOpenFaq(null); }}><span>{category}</span><small>{count}</small></button>;
              })}
            </div>
          </aside>

          <div className="cc-faq-questions" aria-live="polite">
            <div className="cc-faq-results-line"><span>{activeCategory === "All Topics" ? "FREQUENTLY ASKED" : activeCategory.toUpperCase()}</span><small>{filteredFaqs.length} {filteredFaqs.length === 1 ? "question" : "questions"} found</small></div>
            {filteredFaqs.length ? (
              <div className="cc-faq-accordion">
                {filteredFaqs.map((faq, index) => {
                  const Icon = faq.icon;
                  const isOpen = openFaq === faq.id;
                  return (
                    <article className={`cc-faq-item ${isOpen ? "is-open" : ""}`} key={`${activeRole}-${activeCategory}-${searchTerm}-${faq.id}`} style={{ "--faq-delay": `${(index % 8) * 75}ms` }}>
                      <button type="button" className="cc-faq-question" onClick={() => setOpenFaq(isOpen ? null : faq.id)} aria-expanded={isOpen}>
                        <span className="cc-faq-question-icon"><Icon size={18} /></span>
                        <span className="cc-faq-question-copy">
                          <span className="cc-faq-question-meta"><small className={`cc-faq-role-tag ${faq.role.toLowerCase()}`}>{faq.role === "Common" ? "COMMON & WEBSITE" : faq.role.toUpperCase()}</small><small>{faq.category}</small></span>
                          <strong>{faq.question}</strong>
                        </span>
                        <span className="cc-faq-chevron"><ChevronDown size={19} /></span>
                      </button>
                      <div className={`cc-faq-answer-wrap ${isOpen ? "show" : ""}`} aria-hidden={!isOpen}>
                        <div className="cc-faq-answer-inner"><p>{faq.answer}</p></div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="cc-faq-empty"><span><Search size={25} /></span><h3>No matching questions</h3><p>Try another keyword or choose a different topic.</p><button type="button" onClick={resetFilters}>Clear all filters <X size={15} /></button></div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
