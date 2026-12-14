
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../utils/AxiosConfig";
import "../Styles/Farmers/ViewProductDetails.css";

const displayValue = (value, fallback = "Not provided") =>
    value === undefined || value === null || value === ""
        ? fallback
        : value;

function ViewProductDetails() {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [activeImage, setActiveImage] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (window.AOS) {
            window.AOS.init({
                duration: 800,
                once: true,
                offset: 45,
                easing: "ease-out-cubic"
            });

            window.AOS.refreshHard();
        }
    }, []);

    useEffect(() => {
        const GetProductDetails = async () => {
            try {
                setLoading(true);
                setError("");

                if (!id) {
                    setError("Product ID is missing.");
                    return;
                }

                const response = await api.get("/farmers/products");

                const products =
                    response.data.products ||
                    response.data.data ||
                    [];

                const selectedProduct = products.find(
                    (item) => String(item._id || item.id) === String(id)
                );

                if (!selectedProduct) {
                    setError("Product not found.");
                    return;
                }

                setProduct(selectedProduct);
                setActiveImage(0);

            } catch (e) {
                console.log(e);

                setError(
                    e.response?.data?.message ||
                    "Unable to fetch product details."
                );
            } finally {
                setLoading(false);
            }
        };

        GetProductDetails();
    }, [id]);

    const productImages = Array.isArray(product?.images)
        ? product.images
            .map((image) =>
                typeof image === "string"
                    ? image
                    : image?.url || image?.preview
            )
            .filter(Boolean)
        : [];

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

    const farmName =
        product?.farmName ||
        product?.farmer?.farmName ||
        product?.farmerProfile?.farmName;

    const farmLocation =
        product?.farmLocation ||
        product?.farmer?.location ||
        product?.farmerProfile?.location ||
        product?.location;

    const farmerName =
        product?.farmerName ||
        product?.farmer?.name ||
        product?.farmerProfile?.name;

    const handleEdit = () => {
        if (!product) return;

        navigate(`/farmer/updateproduct/${id}`, {
            state: { product }
        });
    };

    if (loading) {
        return (
            <div className="view-product-page">
                <div className="view-product-container">
                    <p>Loading product details...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="view-product-page">
                <div className="view-product-container">
                    <p>{error || "Product details not available."}</p>

                    <button
                        type="button"
                        className="view-back-btn"
                        onClick={() => navigate("/farmer/products")}
                    >
                        <i className="bi bi-arrow-left"></i>
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="view-product-page">
            <div className="view-product-container">

                <div className="view-product-topbar" data-aos="fade-down">
                    <div>
                        <span className="view-product-eyebrow">
                            PRODUCT OVERVIEW
                        </span>

                        <h2>
                            Product <span>Details</span>
                        </h2>

                        <p>
                            View all information about your listed produce.
                        </p>
                    </div>

                    <div className="view-top-actions">
                        <button
                            type="button"
                            className="view-back-btn"
                            onClick={() => navigate("/farmer/products")}
                        >
                            <i className="bi bi-arrow-left"></i>
                            Back to Products
                        </button>

                        <button
                            type="button"
                            className="view-edit-btn"
                            onClick={handleEdit}
                        >
                            <i className="bi bi-pencil-square"></i>
                            Edit Product
                        </button>
                    </div>
                </div>

                <section className="view-overview-card" data-aos="zoom-in-up">

                    <div className="view-gallery">
                        <div className="view-main-image">

                            {productImages.length > 0 ? (
                                <img
                                    key={productImages[activeImage]}
                                    src={productImages[activeImage]}
                                    alt={product.productName || "Product"}
                                />
                            ) : (
                                <div className="view-muted-text">
                                    No product image available.
                                </div>
                            )}

                            <span
                                className={`view-image-status ${
                                    isAvailable
                                        ? "status-available"
                                        : "status-unavailable"
                                }`}
                            >
                                <i
                                    className={`bi ${
                                        isAvailable
                                            ? "bi-check-circle-fill"
                                            : "bi-x-circle-fill"
                                    }`}
                                ></i>

                                {displayValue(product.availability)}
                            </span>
                        </div>

                        {productImages.length > 0 && (
                            <div className="view-thumbnail-list">
                                {productImages.map((image, index) => (
                                    <button
                                        type="button"
                                        key={`${image}-${index}`}
                                        className={`view-thumbnail ${
                                            activeImage === index ? "active" : ""
                                        }`}
                                        onClick={() => setActiveImage(index)}
                                        data-aos="flip-left"
                                        data-aos-delay={index * 70}
                                    >
                                        <img
                                            src={image}
                                            alt={`Product view ${index + 1}`}
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="view-product-summary" data-aos="fade-left">

                        <div className="view-category-label">
                            <i className="bi bi-grid"></i>
                            {displayValue(product.category)}
                            <span>/</span>
                            {displayValue(product.productItem)}
                        </div>

                        <h1>{displayValue(product.productName)}</h1>

                        <p className="view-summary-description">
                            {displayValue(
                                product.description,
                                "No product description added."
                            )}
                        </p>

                        <div className="view-price-panel">
                            <div>
                                <small>Selling Price</small>

                                <div className="view-price">
                                    <span>
                                        ₹{displayValue(product.price, "0")}
                                    </span>

                                    <small>
                                        / {displayValue(product.priceUnit, "unit")}
                                    </small>
                                </div>
                            </div>

                            <div className="view-price-divider"></div>

                            <div>
                                <small>Available Stock</small>

                                <strong className="view-stock-value">
                                    {displayValue(product.quantity, "0")}{" "}
                                    {displayValue(product.quantityUnit, "")}
                                </strong>
                            </div>
                        </div>

                        <div className="view-summary-farm">
                            <div className="view-farm-icon">
                                <i className="bi bi-house-heart"></i>
                            </div>

                            <div>
                                <small>Listed by</small>

                                <strong>
                                    {displayValue(
                                        farmName,
                                        "Farm details not added"
                                    )}
                                </strong>

                                <span>
                                    <i className="bi bi-geo-alt"></i>
                                    {displayValue(
                                        farmLocation,
                                        "Location not provided"
                                    )}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="view-detail-card" data-aos="fade-right">

                    <div className="view-section-title">
                        <div className="view-detail-icon price-icon">
                            <i className="bi bi-currency-rupee"></i>
                        </div>

                        <div>
                            <h3>Pricing & Quantity</h3>
                            <p>
                                Product price, stock and order requirements.
                            </p>
                        </div>
                    </div>

                    <div className="view-info-grid">

                        <div className="view-info-item">
                            <span>Selling Price</span>
                            <strong>
                                ₹{displayValue(product.price)} /{" "}
                                {displayValue(product.priceUnit)}
                            </strong>
                        </div>

                        <div className="view-info-item">
                            <span>Available Quantity</span>
                            <strong>
                                {displayValue(product.quantity)}{" "}
                                {displayValue(product.quantityUnit)}
                            </strong>
                        </div>

                        <div className="view-info-item">
                            <span>Minimum Order</span>
                            <strong>
                                {displayValue(product.minOrder)}{" "}
                                {displayValue(product.minOrderUnit)}
                            </strong>
                        </div>

                        <div className="view-info-item">
                            <span>Product Name</span>
                            <strong>
                                {displayValue(product.productName)}
                            </strong>
                        </div>

                    </div>
                </section>

                <section className="view-detail-card" data-aos="fade-left">

                    <div className="view-section-title">
                        <div className="view-detail-icon delivery-icon">
                            <i className="bi bi-truck"></i>
                        </div>

                        <div>
                            <h3>Pickup & Delivery</h3>
                            <p>
                                Available ways for buyers to receive this product.
                            </p>
                        </div>
                    </div>

                    <div className="view-fulfilment-tags">
                        {fulfilment.length ? (
                            fulfilment.map((option, index) => (
                                <span
                                    key={option}
                                    className={`view-fulfilment-tag ${
                                        option === "Pickup"
                                            ? "pickup-tag"
                                            : "delivery-tag"
                                    }`}
                                    data-aos="flip-up"
                                    data-aos-delay={index * 100}
                                >
                                    <i
                                        className={`bi ${
                                            option === "Pickup"
                                                ? "bi-shop"
                                                : "bi-truck"
                                        }`}
                                    ></i>

                                    {option === "Pickup"
                                        ? "In-person Pickup"
                                        : option}
                                </span>
                            ))
                        ) : (
                            <span className="view-muted-text">
                                No fulfilment option provided.
                            </span>
                        )}
                    </div>

                    {fulfilment.includes("Pickup") && (
                        <div
                            className="view-fulfilment-panel pickup-panel"
                            data-aos="fade-up"
                        >
                            <div className="view-panel-heading">
                                <i className="bi bi-shop"></i>

                                <div>
                                    <strong>In-person Pickup</strong>
                                    <small>
                                        Buyers can collect their order from the farm.
                                    </small>
                                </div>
                            </div>

                            <div className="view-info-grid">
                                <div className="view-info-item">
                                    <span>Farm Location</span>
                                    <strong>{displayValue(farmLocation)}</strong>
                                </div>
                            </div>

                            <div className="view-location-note">
                                <i className="bi bi-info-circle-fill"></i>

                                <span>
                                    Pickup date and time can be coordinated
                                    after an order is placed.
                                </span>
                            </div>
                        </div>
                    )}

                    {fulfilment.includes("Delivery") && (
                        <div
                            className="view-fulfilment-panel delivery-panel"
                            data-aos="fade-up"
                        >
                            <div className="view-panel-heading">
                                <i className="bi bi-box-seam"></i>

                                <div>
                                    <strong>Delivery Details</strong>
                                    <small>
                                        Delivery charge applicable to this product.
                                    </small>
                                </div>
                            </div>

                            <div className="view-info-grid">
                                <div className="view-info-item">
                                    <span>Delivery Charge</span>

                                    <strong>
                                        {Number(product.deliveryCharge) === 0
                                            ? "Free Delivery"
                                            : `₹${displayValue(
                                                product.deliveryCharge
                                            )}`}
                                    </strong>
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                <section className="view-detail-card" data-aos="fade-right">

                    <div className="view-section-title">
                        <div className="view-detail-icon payment-icon">
                            <i className="bi bi-wallet2"></i>
                        </div>

                        <div>
                            <h3>Accepted Payment Methods</h3>
                            <p>
                                Payment options enabled for this product.
                            </p>
                        </div>
                    </div>

                    <div className="view-payment-list">
                        {payment.length ? (
                            payment.map((method, index) => (
                                <div
                                    className="view-payment-item"
                                    key={method}
                                    data-aos="flip-left"
                                    data-aos-delay={index * 100}
                                >
                                    <div className="view-payment-item-icon">
                                        <i
                                            className={`bi ${
                                                method === "Cash"
                                                    ? "bi-cash-coin"
                                                    : "bi-credit-card"
                                            }`}
                                        ></i>
                                    </div>

                                    <div>
                                        <strong>
                                            {method === "Online"
                                                ? "Online Payment"
                                                : "Cash Payment"}
                                        </strong>

                                        <small>
                                            {method === "Online"
                                                ? "Digital payment accepted"
                                                : "Cash accepted"}
                                        </small>
                                    </div>

                                    <i className="bi bi-check-circle-fill view-payment-check"></i>
                                </div>
                            ))
                        ) : (
                            <span className="view-muted-text">
                                No payment method provided.
                            </span>
                        )}
                    </div>
                </section>

                <section className="view-farm-detail-card" data-aos="zoom-in">

                    <div className="view-farm-detail-left">
                        <div className="view-farm-large-icon">
                            <i className="bi bi-house-heart-fill"></i>
                        </div>

                        <div>
                            <span>FARM INFORMATION</span>

                            <h3>
                                {displayValue(
                                    farmName,
                                    "Farm name not provided"
                                )}
                            </h3>

                            <p>
                                <i className="bi bi-geo-alt-fill"></i>
                                {displayValue(
                                    farmLocation,
                                    "Farm location not provided"
                                )}
                            </p>

                            {farmerName && (
                                <small>
                                    <i className="bi bi-person"></i>
                                    {farmerName}
                                </small>
                            )}
                        </div>
                    </div>

                    <div className="view-farm-note">
                        <i className="bi bi-info-circle"></i>

                        <span>
                            Farm details are taken from the Farmer profile.
                        </span>
                    </div>
                </section>

                <div className="view-bottom-actions" data-aos="fade-up">

                    <button
                        type="button"
                        className="view-bottom-back"
                        onClick={() => navigate("/farmer/products")}
                    >
                        <i className="bi bi-arrow-left"></i>
                        Back to Products
                    </button>

                    <button
                        type="button"
                        className="view-bottom-edit"
                        onClick={handleEdit}
                    >
                        <i className="bi bi-pencil-square"></i>
                        Edit Product
                    </button>
                </div>

            </div>
        </div>
    );
}

export default ViewProductDetails;
