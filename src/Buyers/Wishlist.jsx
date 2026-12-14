
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    Heart,
    ArrowRight,
    PackageOpen,
    MapPin,
    LoaderCircle
} from "lucide-react";

import api from "../utils/AxiosConfig";
import "../Styles/Buyers/Wishlist.css";

function Wishlist() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        GetWishlist();
    }, []);

    const GetWishlist = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/buyers/wishlist");

            setProducts(response.data.products || []);
        }
        catch (error) {
            setError(
                error.response?.data?.message || "Unable to load wishlist"
            );
        }
        finally {
            setLoading(false);
        }
    };

    const RemoveWishlist = async (productId) => {
        try {
            await api.delete(`/buyers/wishlist/${productId}`);

            setProducts((prev) =>
                prev.filter((product) =>
                    String(product._id) !== String(productId)
                )
            );
        }
        catch (error) {
            alert(
                error.response?.data?.message || "Unable to remove product"
            );
        }
    };

    const GetImage = (product) => {
        const image = product.images?.[0] || product.image;

        if (typeof image === "string") {
            return image;
        }

        return image?.url || image?.secure_url || "";
    };

    const GetName = (product) => {
        return product.productName || product.productItem || "Farm Product";
    };

    const ViewDetails = (product) => {
        navigate(`/buyer/viewdetails/${product._id}`, {
            state: { product }
        });
    };

    return (
        <section className="wishlist-page">
            <div className="wishlist-container">

                <div className="wishlist-heading">
                    <div>
                        <span className="wishlist-eyebrow">
                            YOUR COLLECTION
                        </span>

                        <h1>
                            My Wishlist
                            <Heart size={25} fill="currentColor" />
                        </h1>

                        <p>
                            Your favourite farm-fresh products, all in one place.
                        </p>
                    </div>

                    {!loading && (
                        <span className="wishlist-count">
                            {products.length} {products.length === 1 ? "Product" : "Products"}
                        </span>
                    )}
                </div>

                {loading ? (
                    <div className="wishlist-loading">
                        <LoaderCircle size={35} className="wishlist-loader" />
                        <p>Loading your wishlist...</p>
                    </div>
                ) : error ? (
                    <div className="wishlist-empty">
                        <PackageOpen size={45} />
                        <h2>Something went wrong</h2>
                        <p>{error}</p>

                        <button
                            className="wishlist-shop-btn"
                            onClick={GetWishlist}
                        >
                            Try Again <ArrowRight size={17} />
                        </button>
                    </div>
                ) : products.length === 0 ? (
                    <div className="wishlist-empty">
                        <div className="wishlist-empty-icon">
                            <Heart size={42} />
                        </div>

                        <h2>Your wishlist is empty</h2>

                        <p>
                            You haven't liked any products yet.
                            Explore fresh products from local farmers.
                        </p>

                        <Link to="/products" className="wishlist-shop-btn">
                            Explore Products <ArrowRight size={17} />
                        </Link>
                    </div>
                ) : (
                    <div className="wishlist-grid">
                        {products.map((product) => {
                            const image = GetImage(product);

                            return (
                                <article
                                    className="wishlist-card"
                                    key={product._id}
                                >
                                    <div
                                        className="wishlist-card-image"
                                        onClick={() => ViewDetails(product)}
                                    >
                                        {image ? (
                                            <img
                                                src={image}
                                                alt={GetName(product)}
                                            />
                                        ) : (
                                            <div className="wishlist-no-image">
                                                <PackageOpen size={35} />
                                            </div>
                                        )}

                                        <button
                                            className="wishlist-remove-btn"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                RemoveWishlist(product._id);
                                            }}
                                            aria-label="Remove from wishlist"
                                        >
                                            <Heart
                                                size={19}
                                                fill="currentColor"
                                            />
                                        </button>
                                    </div>

                                    <div className="wishlist-card-content">
                                        <span className="wishlist-category">
                                            {product.category || "Farm Fresh"}
                                        </span>

                                        <h3>{GetName(product)}</h3>

                                        <p className="wishlist-farmer">
                                            {product.farmerName || "Local Farmer"}
                                        </p>

                                        {product.farmLocation && (
                                            <p className="wishlist-location">
                                                <MapPin size={13} />
                                                {product.farmLocation}
                                            </p>
                                        )}

                                        <div className="wishlist-card-bottom">
                                            <div className="wishlist-price">
                                                <strong>
                                                    ₹{product.price}
                                                </strong>
                                                <span>
                                                    / {product.priceUnit || "unit"}
                                                </span>
                                            </div>

                                            <button
                                                className="wishlist-view-btn"
                                                onClick={() => ViewDetails(product)}
                                            >
                                                View Details
                                                <ArrowRight size={15} />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

            </div>
        </section>
    );
}

export default Wishlist;
