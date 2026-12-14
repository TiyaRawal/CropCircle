
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import api from "../utils/AxiosConfig";
import "../Styles/Farmers/UpdateProduct.css";

const initialForm = {
    category: "",
    categoryId: "",
    productItem: "",
    productName: "",
    description: "",
    quality: "",
    organic: "",
    price: "",
    priceUnit: "",
    quantity: "",
    quantityUnit: "",
    minOrder: "",
    minOrderUnit: "",
    fulfilment: [],
    deliveryCharge: "",
    payment: [],
    availability: ""
};

const normalizeUnits = (category) => {
    if (!Array.isArray(category?.units)) {
        return [];
    }

    return category.units.map((unit) => {
        if (typeof unit === "string") {
            return {
                value: unit,
                label: unit
            };
        }

        return {
            value: unit.value || unit.name || "",
            label: unit.label || unit.name || unit.value || ""
        };
    }).filter((unit) => unit.value);
};

function UpdateProduct() {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();

    const fileRef = useRef(null);
    const imageUrlsRef = useRef([]);

    const [form, setForm] = useState(initialForm);
    const [categories, setCategories] = useState([]);
    const [images, setImages] = useState([]);

    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [isLoadingProduct, setIsLoadingProduct] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [categoryError, setCategoryError] = useState("");
    const [productError, setProductError] = useState("");

    const selectedCategory = categories.find(
        (category) =>
            String(category._id) === String(form.categoryId) ||
            category.name === form.category
    );

    const units = normalizeUnits(selectedCategory);

    const addExistingUnit = (unitValue) => {
        if (
            unitValue &&
            !units.some((unit) => unit.value === unitValue)
        ) {
            units.push({
                value: unitValue,
                label: unitValue
            });
        }

        return units;
    };

    addExistingUnit(form.priceUnit);
    addExistingUnit(form.quantityUnit);
    addExistingUnit(form.minOrderUnit);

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
        imageUrlsRef.current = images
            .filter((image) => image.file)
            .map((image) => image.preview);
    }, [images]);

    useEffect(() => {
        return () => {
            imageUrlsRef.current.forEach((url) => {
                URL.revokeObjectURL(url);
            });
        };
    }, []);

    const fetchCategories = async () => {
        try {
            setIsLoadingCategories(true);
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
                (category) => category.isActive !== false
            );

            setCategories(activeCategories);

        } catch (error) {
            console.error(
                "Category Error:",
                error.response?.data || error.message
            );

            setCategoryError(
                error.response?.data?.message ||
                "Unable to load categories."
            );

        } finally {
            setIsLoadingCategories(false);
        }
    };

    const setProductData = (product) => {
        const productImages = Array.isArray(product.images)
            ? product.images
                .map((image) => {
                    if (typeof image === "string") {
                        return {
                            preview: image,
                            file: null
                        };
                    }

                    const imageUrl = image?.url || image?.preview;

                    if (!imageUrl) {
                        return null;
                    }

                    return {
                        preview: imageUrl,
                        file: null
                    };
                })
                .filter(Boolean)
            : [];

        setForm({
            category: product.category || "",
            categoryId: product.categoryId
                ? String(product.categoryId)
                : "",
            productItem: product.productItem || "",
            productName: product.productName || "",
            description: product.description || "",
            quality: product.quality || "",
            organic: product.organic || "",
            price: product.price ?? "",
            priceUnit: product.priceUnit || "",
            quantity: product.quantity ?? "",
            quantityUnit: product.quantityUnit || "",
            minOrder: product.minOrder ?? "",
            minOrderUnit: product.minOrderUnit || "",
            fulfilment: Array.isArray(product.fulfilment)
                ? product.fulfilment
                : [],
            deliveryCharge: product.deliveryCharge ?? "",
            payment: Array.isArray(product.payment)
                ? product.payment
                : [],
            availability: product.availability || ""
        });

        setImages(productImages);
    };

    const fetchProduct = async () => {
        try {
            setIsLoadingProduct(true);
            setProductError("");

            if (!id) {
                throw new Error("Product ID is missing.");
            }

            const response = await api.get("/farmers/products");

            const productList =
                response.data.products ||
                response.data.data ||
                [];

            if (!Array.isArray(productList)) {
                throw new Error("Invalid products response.");
            }

            const product = productList.find(
                (item) => String(item._id) === String(id)
            );

            if (!product) {
                throw new Error("Product not found.");
            }

            setProductData(product);

        } catch (error) {
            console.error(
                "Product Fetch Error:",
                error.response?.data || error.message
            );

            setProductError(
                error.response?.data?.message ||
                error.message ||
                "Unable to load product."
            );

        } finally {
            setIsLoadingProduct(false);
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchProduct();
    }, [id]);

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

        setForm((prev) => ({
            ...prev,
            category: value,
            categoryId: category?._id
                ? String(category._id)
                : "",
            priceUnit: "",
            quantityUnit: "",
            minOrderUnit: ""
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
            const removed = prev[index];

            if (removed?.file) {
                URL.revokeObjectURL(removed.preview);
            }

            return prev.filter((_, i) => i !== index);
        });
    };

    const handleReset = () => {
        fetchProduct();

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

        if (!id) {
            alert("Product ID is missing.");
            return;
        }

        if (!form.category || !form.categoryId) {
            alert("Please select a valid category.");
            return;
        }

        if (!form.productItem.trim()) {
            alert("Please enter product item.");
            return;
        }

        if (
            !form.productName.trim() ||
            !form.description.trim() ||
            form.quality === "" ||
            form.organic === "" ||
            form.price === "" ||
            form.quantity === "" ||
            form.minOrder === "" ||
            !form.priceUnit ||
            !form.quantityUnit ||
            !form.minOrderUnit ||
            !form.availability
        ) {
            alert("Please fill all required fields.");
            return;
        }

        if (images.length === 0) {
            alert("Please keep at least one product image.");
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

        if (images.some((image) => image.file)) {
            alert(
                "New images are only previewed right now. The image upload API is not connected yet. Remove newly selected images before updating."
            );
            return;
        }

        try {
            setIsSubmitting(true);

            const productData = {
                categoryId: form.categoryId,
                category: form.category,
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
                availability: form.availability,
                images: images.map((image) => image.preview)
            };

            const response = await api.put(
                `/farmers/products/${id}`,
                productData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                alert(
                    response.data.message ||
                    "Product updated successfully!"
                );

                navigate("/farmer/products");
            } else {
                alert(
                    response.data.message ||
                    "Unable to update product."
                );
            }

        } catch (error) {
            console.error(
                "Update Product Error:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to update product. Please try again."
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoadingProduct) {
        return (
            <div className="update-product-page">
                <div className="update-product-container">
                    <div className="text-center py-5">
                        <div className="spinner-border text-success"></div>
                        <p className="mt-3">Loading product details...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (productError) {
        return (
            <div className="update-product-page">
                <div className="update-product-container">
                    <div className="alert alert-danger">
                        {productError}
                    </div>

                    <button
                        type="button"
                        className="update-back-btn"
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
        <div className="update-product-page">
            <div className="update-product-container">

                <div className="update-product-heading" data-aos="fade-down">
                    <div>
                        <h2>Update <span>Product</span></h2>
                        <p>Edit your product details and keep your listing up to date.</p>
                    </div>

                    <button
                        type="button"
                        className="update-back-btn"
                        onClick={() => navigate("/farmer/products")}
                    >
                        <i className="bi bi-arrow-left"></i>
                        Back to Products
                    </button>
                </div>

                <div className="update-product-form">

                    <section className="update-form-card" data-aos="zoom-in-up">

                        <div className="update-section-heading" data-aos="fade-right">
                            <div className="update-section-icon icon-green">
                                <i className="bi bi-box-seam"></i>
                            </div>
                            <div>
                                <h4>Product Information</h4>
                                <p>Update the basic information of your produce.</p>
                            </div>
                        </div>

                        <div className="update-form-grid">

                            <div className="update-field" data-aos="fade-up">
                                <label>Category <span>*</span></label>

                                <select
                                    value={form.category}
                                    onChange={(e) => handleCategory(e.target.value)}
                                    disabled={isLoadingCategories}
                                >
                                    <option value="">
                                        {isLoadingCategories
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
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="70">
                                <label>Product Item <span>*</span></label>

                                <input
                                    type="text"
                                    value={form.productItem}
                                    onChange={(e) =>
                                        updateField("productItem", e.target.value)
                                    }
                                    placeholder="Enter product item"
                                    disabled={!form.category}
                                />
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Display Name <span>*</span></label>

                                <input
                                    value={form.productName}
                                    onChange={(e) =>
                                        updateField("productName", e.target.value)
                                    }
                                    placeholder="Enter product name"
                                />
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="150">
                                <label>Product Quality</label>

                                <select
                                    value={form.quality}
                                    onChange={(e) =>
                                        updateField("quality", e.target.value)
                                    }
                                >
                                    <option value="">Select quality</option>
                                    <option value="Fresh">Fresh</option>
                                    <option value="Premium">Premium</option>
                                    <option value="Standard">Standard</option>
                                </select>
                            </div>

                            <div className="update-field full-field" data-aos="fade-up">
                                <label>Description <span>*</span></label>

                                <textarea
                                    rows="3"
                                    value={form.description}
                                    onChange={(e) =>
                                        updateField("description", e.target.value)
                                    }
                                    placeholder="Describe your product..."
                                />
                            </div>

                            <div className="update-field" data-aos="fade-up">
                                <label>Organic Produce</label>

                                <select
                                    value={form.organic}
                                    onChange={(e) =>
                                        updateField("organic", e.target.value)
                                    }
                                >
                                    <option value="">Select option</option>
                                    <option value="No">No</option>
                                    <option value="Yes">Yes</option>
                                </select>
                            </div>

                        </div>

                        <div className="update-photo-area" data-aos="zoom-in">

                            <div className="update-photo-heading">
                                <div>
                                    <h5>
                                        <i className="bi bi-images"></i>
                                        Product Photos <span>*</span>
                                    </h5>
                                    <p>Update or add photos of your product.</p>
                                </div>

                                <span className="update-image-count">
                                    {images.length}/5
                                </span>
                            </div>

                            <div className="update-photo-content">

                                <div
                                    className="update-upload-box"
                                    role="button"
                                    tabIndex={0}
                                    onClick={() =>
                                        images.length < 5 && fileRef.current?.click()
                                    }
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();

                                            if (images.length < 5) {
                                                fileRef.current?.click();
                                            }
                                        }
                                    }}
                                >
                                    <div className="update-upload-icon">
                                        <i className="bi bi-cloud-arrow-up"></i>
                                    </div>

                                    <h5>
                                        Drop images here or <span>Browse</span>
                                    </h5>

                                    <p>JPG, PNG or WEBP · Maximum 5 images</p>

                                    <input
                                        ref={fileRef}
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        multiple
                                        hidden
                                        onChange={handleImages}
                                    />
                                </div>

                                <div className="update-image-preview">

                                    {images.map((image, index) => (
                                        <div
                                            className="update-preview-card"
                                            key={`${image.preview}-${index}`}
                                            data-aos="flip-left"
                                            data-aos-delay={index * 70}
                                        >
                                            <img
                                                src={image.preview}
                                                alt={`Product ${index + 1}`}
                                            />

                                            {index === 0 && (
                                                <span className="update-main-label">
                                                    Main
                                                </span>
                                            )}

                                            <button
                                                type="button"
                                                className="update-remove-image"
                                                onClick={() => removeImage(index)}
                                                aria-label="Remove image"
                                            >
                                                <i className="bi bi-x-lg"></i>
                                            </button>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>

                    </section>

                    <section className="update-form-card" data-aos="fade-left">

                        <div className="update-section-heading" data-aos="fade-right">
                            <div className="update-section-icon icon-yellow">
                                <i className="bi bi-currency-rupee"></i>
                            </div>
                            <div>
                                <h4>Pricing & Quantity</h4>
                                <p>Modify your selling price and available stock.</p>
                            </div>
                        </div>

                        <div className="update-form-grid">

                            <div className="update-field" data-aos="fade-up">
                                <label>Price (₹) <span>*</span></label>

                                <div className="update-price-input">
                                    <span>₹</span>
                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={form.price}
                                        onChange={(e) =>
                                            updateField("price", e.target.value)
                                        }
                                        placeholder="Enter price"
                                    />
                                </div>
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="70">
                                <label>Price Per <span>*</span></label>

                                <select
                                    value={form.priceUnit}
                                    onChange={(e) =>
                                        updateField("priceUnit", e.target.value)
                                    }
                                    disabled={!form.category}
                                >
                                    <option value="">Select unit</option>

                                    {units.map((unit) => (
                                        <option key={unit.value} value={unit.value}>
                                            {unit.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="100">
                                <label>Available Quantity <span>*</span></label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={form.quantity}
                                    onChange={(e) =>
                                        updateField("quantity", e.target.value)
                                    }
                                    placeholder="Enter available quantity"
                                />
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="150">
                                <label>Quantity Unit <span>*</span></label>

                                <select
                                    value={form.quantityUnit}
                                    onChange={(e) =>
                                        updateField("quantityUnit", e.target.value)
                                    }
                                    disabled={!form.category}
                                >
                                    <option value="">Select unit</option>

                                    {units.map((unit) => (
                                        <option key={unit.value} value={unit.value}>
                                            {unit.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="update-field" data-aos="fade-up">
                                <label>Minimum Order Quantity <span>*</span></label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={form.minOrder}
                                    onChange={(e) =>
                                        updateField("minOrder", e.target.value)
                                    }
                                    placeholder="Minimum order"
                                />
                            </div>

                            <div className="update-field" data-aos="fade-up" data-aos-delay="70">
                                <label>Minimum Order Unit <span>*</span></label>

                                <select
                                    value={form.minOrderUnit}
                                    onChange={(e) =>
                                        updateField("minOrderUnit", e.target.value)
                                    }
                                    disabled={!form.category}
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

                    <section className="update-form-card" data-aos="zoom-in-up">

                        <div className="update-section-heading" data-aos="fade-right">
                            <div className="update-section-icon icon-blue">
                                <i className="bi bi-truck"></i>
                            </div>
                            <div>
                                <h4>Fulfilment & Payment</h4>
                                <p>Change how buyers can receive and pay for your products.</p>
                            </div>
                        </div>

                        <div className="update-choice-group" data-aos="fade-up">

                            <label className="update-choice-label">
                                Fulfilment Options <span>*</span>
                            </label>

                            <div className="update-choice-options">

                                <label className={`update-choice-card ${form.fulfilment.includes("Pickup") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.fulfilment.includes("Pickup")}
                                        onChange={() =>
                                            toggleOption("fulfilment", "Pickup")
                                        }
                                    />

                                    <i className="bi bi-shop"></i>

                                    <span>
                                        <strong>In-person Pickup</strong>
                                        <small>Buyer collects from your farm</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill update-choice-check"></i>
                                </label>

                                <label className={`update-choice-card ${form.fulfilment.includes("Delivery") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.fulfilment.includes("Delivery")}
                                        onChange={() =>
                                            toggleOption("fulfilment", "Delivery")
                                        }
                                    />

                                    <i className="bi bi-truck"></i>

                                    <span>
                                        <strong>Delivery</strong>
                                        <small>Deliver products to buyers</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill update-choice-check"></i>
                                </label>

                            </div>
                        </div>

                        {form.fulfilment.includes("Delivery") && (
                            <div className="update-conditional-panel delivery-update-panel" data-aos="zoom-in">

                                <div className="update-conditional-heading">
                                    <i className="bi bi-box-seam"></i>

                                    <div>
                                        <strong>Delivery Details</strong>
                                        <small>Update the delivery charge for this product.</small>
                                    </div>
                                </div>

                                <div className="update-form-grid">
                                    <div className="update-field">
                                        <label>Delivery Charge (₹)</label>

                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={form.deliveryCharge}
                                            onChange={(e) =>
                                                updateField("deliveryCharge", e.target.value)
                                            }
                                            placeholder="0 for free delivery"
                                        />

                                        <small>Enter 0 if delivery is free.</small>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="update-choice-group update-payment-group" data-aos="fade-up">

                            <label className="update-choice-label">
                                Accepted Payment Methods <span>*</span>
                            </label>

                            <div className="update-choice-options">

                                <label className={`update-choice-card payment-update-card ${form.payment.includes("Cash") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.payment.includes("Cash")}
                                        onChange={() =>
                                            toggleOption("payment", "Cash")
                                        }
                                    />

                                    <i className="bi bi-cash-coin"></i>

                                    <span>
                                        <strong>Cash</strong>
                                        <small>Pay in person / on delivery</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill update-choice-check"></i>
                                </label>

                                <label className={`update-choice-card payment-update-card ${form.payment.includes("Online") ? "selected" : ""}`}>
                                    <input
                                        type="checkbox"
                                        checked={form.payment.includes("Online")}
                                        onChange={() =>
                                            toggleOption("payment", "Online")
                                        }
                                    />

                                    <i className="bi bi-credit-card"></i>

                                    <span>
                                        <strong>Online Payment</strong>
                                        <small>Digital payment option</small>
                                    </span>

                                    <i className="bi bi-check-circle-fill update-choice-check"></i>
                                </label>

                            </div>
                        </div>

                    </section>

                    <section className="update-bottom-card" data-aos="zoom-in">

                        <div className="update-availability-content" data-aos="fade-right">
                            <div className="update-availability-icon">
                                <i className="bi bi-broadcast"></i>
                            </div>

                            <div>
                                <h4>Product Availability</h4>
                                <p>Choose whether buyers can currently order this product.</p>
                            </div>
                        </div>

                        <div className="update-availability-options" data-aos="fade-left">

                            <label className={`update-availability-option ${form.availability === "Available" ? "active" : ""}`}>
                                <input
                                    type="radio"
                                    name="updateAvailability"
                                    value="Available"
                                    checked={form.availability === "Available"}
                                    onChange={(e) =>
                                        updateField("availability", e.target.value)
                                    }
                                />

                                <i className="bi bi-check-circle-fill"></i>
                                Available
                            </label>

                            <label className={`update-availability-option unavailable ${form.availability === "Out of Stock" ? "active" : ""}`}>
                                <input
                                    type="radio"
                                    name="updateAvailability"
                                    value="Out of Stock"
                                    checked={form.availability === "Out of Stock"}
                                    onChange={(e) =>
                                        updateField("availability", e.target.value)
                                    }
                                />

                                <i className="bi bi-x-circle-fill"></i>
                                Out of Stock
                            </label>

                        </div>

                        <div className="update-submit-area" data-aos="fade-up">

                            <div className="update-submit-actions">

                                <button
                                    type="button"
                                    className="update-reset-btn"
                                    onClick={handleReset}
                                    disabled={isSubmitting}
                                >
                                    <i className="bi bi-arrow-counterclockwise"></i>
                                    Reset Changes
                                </button>

                                <button
                                    type="button"
                                    className="update-submit-btn"
                                    onClick={handleSubmit}
                                    disabled={
                                        isSubmitting ||
                                        isLoadingCategories
                                    }
                                >
                                    <i className="bi bi-check2-circle"></i>
                                    {isSubmitting
                                        ? "Updating..."
                                        : "Update Product"}
                                </button>

                            </div>

                            <p className="update-submit-note">
                                <i className="bi bi-shield-check"></i>
                                Review your changes before updating your listing.
                            </p>

                        </div>

                    </section>

                </div>
            </div>
        </div>
    );
}

export default UpdateProduct;
