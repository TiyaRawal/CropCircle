
import { useEffect, useState } from "react";
import "../Styles/Buyers/Banner.css";

const slides = [
    {
        image: "https://images.unsplash.com/photo-1775343970149-c7108eccb8ce?auto=format&fit=crop&w=2200&q=90",
        position: "center 50%",
        tag: "FRESHNESS, STRAIGHT FROM THE SOURCE",
        title: "Nature's finest,",
        highlight: "all in one place.",
        description:
            "From vibrant farmers' markets to your everyday table, discover the beauty of fresh, locally grown produce."
    },
    {
        image: "https://images.unsplash.com/photo-1638871234704-dd043a6e0212?auto=format&fit=crop&w=2200&q=90",
        position: "center 50%",
        tag: "ROOTED IN NATURE",
        title: "Where every harvest",
        highlight: "begins with care.",
        description:
            "Celebrating green fields, thoughtful farming and the people behind the food that brings us together."
    },
    {
        image: "https://longwoodgardens.org/sites/default/files/styles/flex_landing_header_full/public/2026-03/814193_1906%20Summer%20_Duchala_%20Adelyn.jpg",
        position: "center 55%",
        tag: "A LITTLE MORE FRESHNESS",
        title: "Eat fresh. Live well.",
        highlight: "Feel the goodness.",
        description:
            "Fresh ingredients and beautifully prepared food to make every meal special."
    },
    {
        image: "https://images.unsplash.com/photo-1760445530338-d5cb6c5b2e74?auto=format&fit=crop&w=2200&q=90",
        position: "center 50%",
        tag: "GROWING TOGETHER",
        title: "Closer to farms,",
        highlight: "closer to freshness.",
        description:
            "Bringing fresh fruits, wholesome ingredients and local goodness to your table."
    }
];

function Banner() {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const slider = setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length);
        }, 5600);

        return () => clearInterval(slider);
    }, []);

    const slide = slides[activeSlide];

    return (
        <section className="hero-banner">
            <div className="hero-backgrounds">
                {slides.map((item, index) => (
                    <div
                        key={index}
                        className={`hero-background ${
                            activeSlide === index
                                ? "hero-background-active"
                                : ""
                        }`}
                        style={{
                            backgroundImage: `url("${item.image}")`,
                            backgroundPosition: item.position
                        }}
                    />
                ))}
            </div>

            <div className="hero-shade"></div>

            <div className="hero-center-content" key={activeSlide}>
                <div className="hero-label">
                    <span className="hero-label-line"></span>
                    <span>{slide.tag}</span>
                    <span className="hero-label-line"></span>
                </div>

                <h1>
                    {slide.title}
                    <span>{slide.highlight}</span>
                </h1>

                <p>{slide.description}</p>

                <div className="hero-bottom-decoration">
                    <span className="hero-bottom-line"></span>
                    <span>Grown with care. Shared with love.</span>
                    <span className="hero-bottom-line"></span>
                </div>
            </div>
        </section>
    );
}

export default Banner;
