
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/AxiosConfig";
import "../Styles/Farmers/AddProducts.css";

const initialForm = {
    category: "",
    productItem: "",
    productName: "",
    description: "",
    quality: "Fresh",
    organic: "No",
    price: "",
    priceUnit: "",
    quantity: "",
    quantityUnit: "",
    minOrder: "1",
    minOrderUnit: "",
    fulfilment: ["Pickup"],
    deliveryCharge: "0",
    payment: ["Cash"],
    availability: "Available"
};

const formatUnits = (categoryUnits) => {
    if (!Array.isArray(categoryUnits)) {
        return [];
    }

    return categoryUnits
        .map((unit) => {
            if (typeof unit === "string") {
                return {
                    value: unit,
                    label: unit
                };
            }

            if (unit && typeof unit === "object") {
                const value = unit.value || unit.name || unit.unit;

                if (!value) {
                    return null;
                }

                return {
                    value,
                    label: unit.label || unit.name || unit.unit || value
                };
            }

            return null;
        })
        .filter(Boolean);
};

function AddProducts() {
    const navigate = useNavigate();

    const [form, setForm] = useState(initialForm);

    const [categories, setCategories] = useState([]);
    const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
    const [categoryError, setCategoryError] = useState("");

    const [images, setImages] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fileRef = useRef(null);
    const imagesRef = useRef([]);

    const selectedCategory = categories.find(
        (category) => category.name === form.category
    );

    const units = formatUnits(selectedCategory?.units);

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

    const fetchCategories = async () => {
        try {
            setIsCategoriesLoading(true);
            setCategoryError("");

            const response = await api.get("/categories");

            const categoryData =
                response.data.categories ||
                response.data.data ||
                [];

            if (!Array.isArray(categoryData)) {
                throw new Error("Invalid categories response.");
            }

            const activeCategories = categoryData.filter(
                (category) => category.isActive === true
            );

            setCategories(activeCategories);

        } catch (error) {
            console.log(
                "Category Error:",
                error.response?.data || error.message
            );

            setCategoryError(
                error.response?.data?.message ||
                "Failed to load categories."
            );

        } finally {
            setIsCategoriesLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        imagesRef.current = images;
    }, [images]);

    useEffect(() => {
        return () => {
            imagesRef.current.forEach((image) => {
                URL.revokeObjectURL(image.preview);
            });
        };
    }, []);

    const updateField = (name, value) => {
        setForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const toggleOption = (field, value) => {
        setForm((prev) => ({
            ...prev,
            [field]: prev[field].includes(value)
                ? prev[field].filter((item) => item !== value)
                : [...prev[field], value]
        }));
    };

    const handleCategory = (value) => {
        const category = categories.find(
            (item) => item.name === value
        );

        const categoryUnits = formatUnits(category?.units);
        const firstUnit = categoryUnits[0]?.value || "";

        setForm((prev) => ({
            ...prev,
            category: value,
            productItem: "",
            priceUnit: firstUnit,
            quantityUnit: firstUnit,
            minOrderUnit: firstUnit
        }));
    };

    const handleImages = (event) => {
        const selected = Array.from(event.target.files || []);
        const remaining = 5 - images.length;

        if (remaining <= 0) {
            alert("You can upload a maximum of 5 images.");
            event.target.value = "";
            return;
        }

        const validFiles = selected.filter((file) =>
            ["image/jpeg", "image/png", "image/webp"].includes(file.type)
        );

        if (validFiles.length !== selected.length) {
            alert("Only JPG, PNG and WEBP images are allowed.");
        }

        const newImages = validFiles
            .slice(0, remaining)
            .map((file) => ({
                file,
                preview: URL.createObjectURL(file)
            }));

        if (validFiles.length > remaining) {
            alert("You can upload a maximum of 5 images.");
        }

        setImages((prev) => [...prev, ...newImages]);

        event.target.value = "";
    };

    const removeImage = (index) => {
        setImages((prev) => {
            const imageToRemove = prev[index];

            if (imageToRemove) {
                URL.revokeObjectURL(imageToRemove.preview);
            }

            return prev.filter((_, i) => i !== index);
        });
    };

    const handleReset = () => {
        images.forEach((image) => {
            URL.revokeObjectURL(image.preview);
        });

        setImages([]);
        setForm(initialForm);

        if (fileRef.current) {
            fileRef.current.value = "";
        }
    };

    const handleSubmit = async () => {
        const token = localStorage.getItem("farmerToken");

        if (!token) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        if (!form.category) {
            alert("Please select a category.");
            return;
        }

        if (!selectedCategory?._id) {
            alert("Selected category is invalid. Please select again.");
            return;
        }

        if (!form.productItem.trim()) {
            alert("Please enter product item.");
            return;
        }

        if (
            !form.productName.trim() ||
            !form.description.trim() ||
            form.price === "" ||
            form.quantity === "" ||
            form.minOrder === ""
        ) {
            alert("Please fill all required fields.");
            return;
        }

        if (
            !form.priceUnit ||
            !form.quantityUnit ||
            !form.minOrderUnit
        ) {
            alert("Please select all product units.");
            return;
        }

        if (
            !units.some((unit) => unit.value === form.priceUnit) ||
            !units.some((unit) => unit.value === form.quantityUnit) ||
            !units.some((unit) => unit.value === form.minOrderUnit)
        ) {
            alert("Please select valid units for the selected category.");
            return;
        }

        const price = Number(form.price);
        const quantity = Number(form.quantity);
        const minOrder = Number(form.minOrder);
        const deliveryCharge = Number(form.deliveryCharge);

        if (
            !Number.isFinite(price) ||
            !Number.isFinite(quantity) ||
            !Number.isFinite(minOrder) ||
            price <= 0 ||
            quantity <= 0 ||
            minOrder <= 0
        ) {
            alert("Price, quantity and minimum order must be greater than zero.");
            return;
        }

        if (minOrder > quantity) {
            alert("Minimum order cannot exceed available quantity.");
            return;
        }

        if (form.fulfilment.length === 0) {
            alert("Please select at least one fulfilment option.");
            return;
        }

        if (form.payment.length === 0) {
            alert("Please select at least one payment method.");
            return;
        }

        if (
            !Number.isFinite(deliveryCharge) ||
            deliveryCharge < 0
        ) {
            alert("Please enter a valid delivery charge.");
            return;
        }

        try {
            setIsSubmitting(true);

            const productData = {
                categoryId: selectedCategory._id,
                category: selectedCategory.name,

                productItem: form.productItem.trim(),
                productName: form.productName.trim(),
                description: form.description.trim(),

                quality: form.quality,
                organic: form.organic,

                price,
                priceUnit: form.priceUnit,

                quantity,
                quantityUnit: form.quantityUnit,

                minOrder,
                minOrderUnit: form.minOrderUnit,

                fulfilment: form.fulfilment,
                deliveryCharge,

                payment: form.payment,
                availability: form.availability
            };

            const response = await api.post(
                "/farmers/products",
                productData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (response.data.success) {
                alert(
                    response.data.message ||
                    "Product added successfully!"
                );

                handleReset();
                navigate("/farmer/products");

            } else {
                alert(
                    response.data.message ||
                    "Failed to add product."
                );
            }

        } catch (error) {
            console.log(
                "Add Product Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Failed to add product."
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="add-product-page">
            <div className="add-product-container">

                <div className="add-product-heading" data-aos="fade-down">
                    <div>
                        <h2>Add New <span>Product</span></h2>
                        <p>List your fresh produce and connect with nearby buyers.</p>
                    </div>

                    <button
                        type="button"
                        className="back-products-btn"
                        onClick={() => navigate("/farmer/products")}
                    >
                        <i className="bi bi-arrow-left"></i>
                        Back to Products
                    </button>
                </div>

                <div className="add-product-form">

                    <section className="product-form-card" data-aos="zoom-in-up">

                        <div className="product-section-heading" data-aos="fade-right">
                            <div className="section-icon section-icon-green">
                                <i className="bi bi-box-seam"></i>
                            </div>

                            <div>
                                <h4>Product Information</h4>
                                <p>Tell buyers about the produce you're offering.</p>
                            </div>
                        </div>

                        <div className="product-form-grid">

                            <div className="product-field" data-aos="fade-up" data-aos-delay="50">
                                <label>Category <span>*</span></label>

                                <select
                                    value={form.category}
                                    onChange={(e) => handleCategory(e.target.value)}
                                    required
                                    disabled={isCategoriesLoading}
                                >
                                    <option value="">
                                        {isCategoriesLoading
                                            ? "Loading categories..."
                                            : "Select category"}
                                    </option>

                                    {categories.map((category) => (
                                        <option
                                            key={category._id}
                                            value={category.name}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                {categoryError && (
                                    <small className="text-danger">
                                        {categoryError}

                                        <button
                                            type="button"
                                            className="btn btn-link btn-sm"
                                            onClick={fetchCategories}
                                        >
                                            Retry
                                        </button>
                                    </small>
                                )}

                                {!isCategoriesLoading &&
                                    !categoryError &&
                                    categories.length === 0 && (
                                        <small className="text-danger">
                                            No categories available.
                                        </small>
                                    )}
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Product Item <span>*</span></label>

                                <input
                                    type="text"
                                    value={form.productItem}
                                    onChange={(e) => updateField("productItem", e.target.value)}
                                    placeholder={
                                        form.category
                                            ? "Enter product item (e.g. Tomato)"
                                            : "Select category first"
                                    }
                                    disabled={!form.category}
                                    required
                                />
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Display Name <span>*</span></label>

                                <input
                                    type="text"
                                    value={form.productName}
                                    onChange={(e) => updateField("productName", e.target.value)}
                                    placeholder="e.g. Fresh Organic Tomatoes"
                                />
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="150">
                                <label>Product Quality</label>

                                <select
                                    value={form.quality}
                                    onChange={(e) => updateField("quality", e.target.value)}
                                >
                                    <option>Fresh</option>
                                    <option>Premium</option>
                                    <option>Standard</option>
                                </select>
                            </div>

                            <div className="product-field full-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Description <span>*</span></label>

                                <textarea
                                    rows="3"
                                    value={form.description}
                                    onChange={(e) => updateField("description", e.target.value)}
                                    placeholder="Describe your product, freshness, growing method and other details..."
                                />
                            </div>

                            <div className="product-field" data-aos="fade-left">
                                <label>Organic Produce</label>

                                <select
                                    value={form.organic}
                                    onChange={(e) => updateField("organic", e.target.value)}
                                >
                                    <option value="No">No</option>
                                    <option value="Yes">Yes</option>
                                </select>
                            </div>

                        </div>

                        <div className="product-photo-area" data-aos="zoom-in">

                            <div className="photo-area-heading">
                                <div>
                                    <h5>
                                        <i className="bi bi-images"></i>
                                        Product Photos <span>*</span>
                                    </h5>

                                    <p>Upload clear photos of your actual produce.</p>
                                </div>

                                <span className="image-count">
                                    {images.length}/5
                                </span>
                            </div>

                            <div className="product-image-content">

                                <div
                                    className="product-upload-box"
                                    onClick={() => images.length < 5 && fileRef.current?.click()}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();

                                            if (images.length < 5) {
                                                fileRef.current?.click();
                                            }
                                        }
                                    }}
                                >
                                    <div className="upload-icon">
                                        <i className="bi bi-cloud-arrow-up"></i>
                                    </div>

                                    <h5>
                                        Drop your images here or <span>Browse</span>
                                    </h5>

                                    <p>JPG, PNG or WEBP · Maximum 5 images</p>

                                    <input
                                        ref={fileRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        multiple
                                        onChange={handleImages}
                                        hidden
                                    />
                                </div>

                                {images.length > 0 && (
                                    <div className="product-image-preview">
                                        {images.map((image, index) => (
                                            <div
                                                className="preview-image-card"
                                                key={image.preview}
                                                data-aos="flip-left"
                                                data-aos-delay={index * 70}
                                            >
                                                <img
                                                    src={image.preview}
                                                    alt={`Product ${index + 1}`}
                                                />

                                                {index === 0 && (
                                                    <span className="main-image-label">
                                                        Main
                                                    </span>
                                                )}

                                                <button
                                                    type="button"
                                                    className="remove-image-btn"
                                                    onClick={() => removeImage(index)}
                                                    aria-label="Remove image"
                                                >
                                                    <i className="bi bi-x-lg"></i>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </div>
                        </div>

                    </section>

                    <section className="product-form-card" data-aos="fade-left">

                        <div className="product-section-heading" data-aos="fade-right">
                            <div className="section-icon section-icon-yellow">
                                <i className="bi bi-currency-rupee"></i>
                            </div>

                            <div>
                                <h4>Pricing & Quantity</h4>
                                <p>Set your selling price and available stock.</p>
                            </div>
                        </div>

                        <div className="product-form-grid">

                            <div className="product-field" data-aos="fade-up">
                                <label>Price (₹) <span>*</span></label>

                                <div className="input-with-prefix">
                                    <span>₹</span>

                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={form.price}
                                        onChange={(e) => updateField("price", e.target.value)}
                                        placeholder="Enter price"
                                    />
                                </div>
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="70">
                                <label>Price Per <span>*</span></label>

                                <select
                                    value={form.priceUnit}
                                    onChange={(e) => updateField("priceUnit", e.target.value)}
                                    disabled={!units.length}
                                >
                                    <option value="">Select unit</option>

                                    {units.map((unit) => (
                                        <option key={unit.value} value={unit.value}>
                                            {unit.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Available Quantity <span>*</span></label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={form.quantity}
                                    onChange={(e) => updateField("quantity", e.target.value)}
                                    placeholder="Enter available quantity"
                                />
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="150">
                                <label>Quantity Unit <span>*</span></label>

                                <select
                                    value={form.quantityUnit}
                                    onChange={(e) => updateField("quantityUnit", e.target.value)}
                                    disabled={!units.length}
                                >
                                    <option value="">Select unit</option>

                                    {units.map((unit) => (
                                        <option key={unit.value} value={unit.value}>
                                            {unit.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Minimum Order Quantity <span>*</span></label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={form.minOrder}
                                    onChange={(e) => updateField("minOrder", e.target.value)}
                                    placeholder="Minimum order"
                                />
                            </div>

                            <div className="product-field" data-aos="fade-up" data-aos-delay="150">
                                <label>Minimum Order Unit</label>

                                <select
                                    value={form.minOrderUnit}
                                    onChange={(e) => updateField("minOrderUnit", e.target.value)}
                                    disabled={!units.length}
                                >
                                    <option value="">Select unit</option>

                                    {units.map((unit) => (
                                        <option key={unit.value} value={unit.value}>
                                            {unit.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>
                    </section>

                    <section className="product-form-card" data-aos="fade-right">

                        <div className="product-section-heading" data-aos="fade-right">
                            <div className="section-icon section-icon-blue">
                                <i className="bi bi-truck"></i>
                            </div>

                            <div>
                                <h4>Fulfilment & Payment</h4>
                                <p>Choose how buyers can receive and pay for your products.</p>
                            </div>
                        </div>

                        <div className="choice-group" data-aos="fade-up">

                            <label className="choice-label">
                                Fulfilment Options <span>*</span>
                            </label>

                            <div className="choice-options">

                                <label className={`choice-card ${form.fulfilment.includes("Pickup") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.fulfilment.includes("Pickup")}
                                        onChange={() => toggleOption("fulfilment", "Pickup")}
                                    />

                                    <i className="bi bi-shop"></i>

                                    <span>
                                        <strong>In-person Pickup</strong>
                                        <small>Buyer collects from your farm</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill choice-check"></i>
                                </label>

                                <label className={`choice-card ${form.fulfilment.includes("Delivery") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.fulfilment.includes("Delivery")}
                                        onChange={() => toggleOption("fulfilment", "Delivery")}
                                    />

                                    <i className="bi bi-truck"></i>

                                    <span>
                                        <strong>Delivery</strong>
                                        <small>Deliver products to buyers</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill choice-check"></i>
                                </label>

                            </div>
                        </div>

                        {form.fulfilment.includes("Delivery") && (
                            <div className="conditional-product-panel delivery-panel" data-aos="zoom-in">

                                <div className="conditional-heading">
                                    <i className="bi bi-box-seam"></i>

                                    <div>
                                        <strong>Delivery Details</strong>
                                        <small>Set the delivery charge for this product.</small>
                                    </div>
                                </div>

                                <div className="product-form-grid">
                                    <div className="product-field">
                                        <label>Delivery Charge (₹)</label>

                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={form.deliveryCharge}
                                            onChange={(e) => updateField("deliveryCharge", e.target.value)}
                                            placeholder="0 for free delivery"
                                        />

                                        <small>Enter 0 if delivery is free.</small>
                                    </div>
                                </div>

                            </div>
                        )}

                        <div className="choice-group payment-choice-group" data-aos="fade-up">

                            <label className="choice-label">
                                Accepted Payment Methods <span>*</span>
                            </label>

                            <div className="choice-options">

                                <label className={`choice-card payment-card ${form.payment.includes("Cash") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.payment.includes("Cash")}
                                        onChange={() => toggleOption("payment", "Cash")}
                                    />

                                    <i className="bi bi-cash-coin"></i>

                                    <span>
                                        <strong>Cash</strong>
                                        <small>Pay in person / on delivery</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill choice-check"></i>
                                </label>

                                <label className={`choice-card payment-card ${form.payment.includes("Online") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.payment.includes("Online")}
                                        onChange={() => toggleOption("payment", "Online")}
                                    />

                                    <i className="bi bi-credit-card"></i>

                                    <span>
                                        <strong>Online Payment</strong>
                                        <small>Digital payment option</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill choice-check"></i>
                                </label>

                            </div>
                        </div>

                    </section>

                    <section className="product-bottom-card" data-aos="zoom-in">

                        <div className="availability-content" data-aos="fade-right">
                            <div className="availability-icon">
                                <i className="bi bi-broadcast"></i>
                            </div>

                            <div>
                                <h4>Product Availability</h4>
                                <p>Choose whether buyers can currently order this product.</p>
                            </div>
                        </div>

                        <div className="availability-options" data-aos="fade-left">

                            <label className={`availability-option ${form.availability === "Available" ? "active" : ""}`}>
                                <input
                                    type="radio"
                                    name="availability"
                                    value="Available"
                                    checked={form.availability === "Available"}
                                    onChange={(e) => updateField("availability", e.target.value)}
                                />

                                <i className="bi bi-check-circle-fill"></i>
                                Available
                            </label>

                            <label className={`availability-option unavailable ${form.availability === "Out of Stock" ? "active" : ""}`}>
                                <input
                                    type="radio"
                                    name="availability"
                                    value="Out of Stock"
                                    checked={form.availability === "Out of Stock"}
                                    onChange={(e) => updateField("availability", e.target.value)}
                                />

                                <i className="bi bi-x-circle-fill"></i>
                                Out of Stock
                            </label>

                        </div>

                        <div className="product-submit-area" data-aos="fade-up">

                            <div className="product-submit-actions">

                                <button
                                    type="button"
                                    className="product-reset-btn"
                                    onClick={handleReset}
                                    disabled={isSubmitting}
                                >
                                    <i className="bi bi-arrow-counterclockwise"></i>
                                    Reset Form
                                </button>

                                <button
                                    type="button"
                                    className="product-submit-btn"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting || isCategoriesLoading}
                                >
                                    <i className="bi bi-plus-lg"></i>
                                    {isSubmitting ? "Adding..." : "Add Product"}
                                </button>

                            </div>

                            <p className="submit-footnote">
                                <i className="bi bi-shield-check"></i>
                                Make sure your product information is accurate.
                            </p>

                        </div>

                    </section>

                </div>
            </div>
        </div>
    );
}

export default AddProducts;
