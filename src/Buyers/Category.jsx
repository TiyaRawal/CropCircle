
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Leaf
} from "lucide-react";
import "../Styles/Buyers/Category.css";

const categories = [
    {
        name: "Vegetables",
        subtitle: "Fresh from the soil",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Fruits",
        subtitle: "Nature's sweetest gifts",
        image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Grains & Pulses",
        subtitle: "Goodness in every grain",
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Leafy Greens",
        subtitle: "Fresh, green & wholesome",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Dairy Products",
        subtitle: "Naturally nourishing",
        image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Herbs & Spices",
        subtitle: "A touch of freshness",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Dry Fruits",
        subtitle: "Naturally rich goodness",
        image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    },
    {
        name: "Seeds",
        subtitle: "Small seeds, big goodness",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1100&q=90",
        position: "center"
    }
];

function Category() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const elements = section.querySelectorAll("[data-category-reveal]");

        if (!("IntersectionObserver" in window)) {
            elements.forEach((element) => {
                element.classList.add("category-visible");
            });
            return;
        }

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("category-visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -55px 0px"
            }
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="category-section" ref={sectionRef}>
            <div className="category-container">

                <div
                    className="category-heading"
                    data-category-reveal="heading"
                >
                    <div className="category-heading-tag">
                        <Leaf size={15} />
                        <span>EXPLORE OUR COLLECTION</span>
                    </div>

                    <h2>
                        Fresh picks, <em>just for you.</em>
                    </h2>

                    <p>
                        Discover nature's goodness across a variety of
                        fresh categories, brought to you by local farmers.
                    </p>
                </div>

                <div className="row category-grid">
                    {categories.map((category, index) => (
                        <div
                            className={`col-lg-3 col-md-6 col-6 category-column category-reveal-${index % 2 === 0 ? "left" : "right"}`}
                            key={category.name}
                            data-category-reveal="card"
                            style={{
                                "--category-delay": `${(index % 4) * 130 + (index >= 4 ? 160 : 0)}ms`
                            }}
                        >
                            <Link
                                to={`/products?category=${encodeURIComponent(category.name)}`}
                                className="category-card"
                                aria-label={`Explore ${category.name}`}
                            >
                                <div className="category-image-wrap">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="category-card-image"
                                        style={{
                                            objectPosition: category.position
                                        }}
                                        loading="lazy"
                                    />

                                    <div className="category-image-shade"></div>

                                    <span className="category-card-arrow">
                                        <ArrowRight size={20} />
                                    </span>
                                </div>

                                <div className="category-card-content">
                                    <h3>{category.name}</h3>
                                    <p>{category.subtitle}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                <div
                    className="category-view-all"
                    data-category-reveal="view-all"
                >
                    <Link
                        to="/allcategories"
                        className="category-view-all-link"
                    >
                        <span>View All Categories</span>
                        <ArrowRight size={17} />
                    </Link>
                </div>

                <div
                    className="category-footer"
                    data-category-reveal="footer"
                >
                    <span className="category-footer-line"></span>
                    <p>Good food begins with good roots.</p>
                    <span className="category-footer-line"></span>
                </div>

            </div>
        </section>
    );
}

export default Category;
