
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    X,
    ArrowUpRight,
    Store,
    ShoppingBasket
} from "lucide-react";
import api from "../utils/AxiosConfig";
import "../Styles/Buyers/AllCategories.css";

const getImageUrl = (image) => {
    if (image?.startsWith("http")) {
        return image;
    }

    return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=1000&q=85`;
};

const getCardPosition = (index) => {
    const position = index % 8;

    if (position === 0 || position === 5) {
        return "allcat-card-wide";
    }

    if (position === 3 || position === 4) {
        return "allcat-card-tall";
    }

    return "";
};

const getAnimation = (index) => {
    const animations = [
        "fade-up",
        "zoom-in-up",
        "fade-right",
        "flip-up",
        "fade-left",
        "zoom-in"
    ];

    return animations[index % animations.length];
};

function CategoryCard({ category, index }) {
    return (
        <Link
            to={`/products?category=${encodeURIComponent(category.name)}`}
            className={`allcat-card ${getCardPosition(index)}`}
            data-aos={getAnimation(index)}
            data-aos-delay={(index % 4) * 65}
            data-aos-duration="750"
        >
            <img
                src={getImageUrl(category.image)}
                alt={category.name}
                className="allcat-card-image"
                loading="lazy"
            />

            <span className="allcat-card-overlay" />

            <span className="allcat-card-label">
                {category.label || "FRESH FROM FARM"}
            </span>

            <span className="allcat-card-content">
                <span className="allcat-card-copy">
                    <strong>{category.name}</strong>
                    <small>{category.subtitle}</small>
                </span>

                <span className="allcat-card-arrow">
                    <ArrowUpRight size={18} />
                </span>
            </span>
        </Link>
    );
}

function AllCategories() {
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function GetCategories() {
            try {
                let response = await api.get("/categories");
                setCategories(response.data.categories);
            } catch (error) {
                console.log("Error fetching categories:", error);
            }
        }

        GetCategories();
    }, []);

    const filteredCategories = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return categories;

        return categories.filter((category) =>
            `${category.name} ${category.subtitle} ${category.label || ""}`
                .toLowerCase()
                .includes(query)
        );
    }, [search, categories]);

    useEffect(() => {
        AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: true,
            offset: 60,
            mirror: false,
            anchorPlacement: "top-bottom"
        });

        return () => {
            AOS.refreshHard();
        };
    }, []);

    useEffect(() => {
        AOS.refreshHard();
        AOS.refresh();
    }, [filteredCategories]);

    return (
        <main className="allcat-page">

            <section className="allcat-intro">
                <div className="allcat-intro-photo" />
                <div className="allcat-intro-overlay" />

                <div className="allcat-intro-inner container">

                    <div className="allcat-breadcrumb" data-aos="fade-down">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <span>All Categories</span>
                    </div>

                    <div className="allcat-intro-main">

                        <div
                            className="allcat-intro-copy"
                            data-aos="fade-right"
                            data-aos-duration="950"
                        >
                            <span className="allcat-kicker">
                                <Store size={16} />
                                THE CROPCIRCLE MARKETPLACE
                            </span>

                            <h1>
                                Good food begins
                                <br />
                                <em>with good roots.</em>
                            </h1>

                            <p>
                                Explore the best of the harvest — fresh produce,
                                farm-grown favourites and everyday essentials,
                                brought closer to your home.
                            </p>

                            <div className="allcat-hero-note">
                                <span className="allcat-note-icon">
                                    <ShoppingBasket size={15} />
                                </span>
                                <span>
                                    From local farms, with love.
                                </span>
                            </div>
                        </div>

                    </div>

                    <div
                        className="allcat-search-wrap"
                        data-aos="fade-up"
                        data-aos-delay="250"
                    >
                        <div className="allcat-search">
                            <Search size={19} />

                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="What are you looking for?"
                                aria-label="Search categories"
                            />

                            {search && (
                                <button
                                    type="button"
                                    className="allcat-clear-search"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        <span className="allcat-search-note">
                            {search
                                ? `${filteredCategories.length} ${
                                    filteredCategories.length === 1
                                        ? "category"
                                        : "categories"
                                } found`
                                : "Find something fresh for every day."}
                        </span>
                    </div>

                </div>
            </section>

            <section className="allcat-collection container">

                <div
                    className="allcat-collection-heading"
                    data-aos="fade-up"
                >
                    <div>
                        <span className="allcat-overline">
                            A LITTLE SOMETHING FOR EVERY TABLE
                        </span>

                        <h2>
                            Explore the <em>goodness.</em>
                        </h2>
                    </div>

                    <div className="allcat-collection-count">
                        <span>Showing</span>
                        <strong>{filteredCategories.length}</strong>
                        <span>of {categories.length}</span>
                    </div>
                </div>

                {filteredCategories.length > 0 ? (
                    <div className="allcat-grid">
                        {filteredCategories.map((category, index) => (
                            <CategoryCard
                                key={category._id || category.name}
                                category={category}
                                index={index}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="allcat-no-results" data-aos="zoom-in">
                        <span className="allcat-no-results-icon">
                            <Search size={24} />
                        </span>

                        <h3>Nothing fresh found here</h3>

                        <p>
                            We couldn't find a matching category.
                            Try a different search.
                        </p>

                        <button
                            type="button"
                            onClick={() => setSearch("")}
                        >
                            Clear search <ArrowUpRight size={15} />
                        </button>
                    </div>
                )}

            </section>

            <section className="allcat-signoff" data-aos="fade-up">
                <span className="allcat-signoff-line" />
                <p>Grown with care. Shared with goodness.</p>
                <span className="allcat-signoff-line" />
            </section>

        </main>
    );
}

export default AllCategories;
