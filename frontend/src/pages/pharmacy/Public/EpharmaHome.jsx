
import { useEffect, useRef, useState } from "react";
import { useOutletContext, Link } from "react-router-dom";
import {
  HeartPulse, Stethoscope, Activity, Baby, Sparkles, Droplets,
  Search, ShieldCheck, Truck, Clock3, Headset, Upload, Star,
  Plus, Pill, FileText, ArrowRight, ArrowUpRight, Check
} from "lucide-react";

import ShoppingImg from "../../../assets/hero-images/amsPHarma Medical Shopping Image.png";
import PharmaImg1 from "../../../assets/Pharmacy/01-vitamin-c.png";
import PharmaImg2 from "../../../assets/Pharmacy/02-blood-pressure-monitor.png";
import PharmaImg3 from "../../../assets/Pharmacy/03-multivitamin.png";
import PharmaImg4 from "../../../assets/Pharmacy/04-paracetamol.png";
import PharmaImg5 from "../../../assets/Pharmacy/05-skin-lotion.png";
import PharmaImg6 from "../../../assets/Pharmacy/06-digital-thermometer.png";
import PharmaImg7 from "../../../assets/Pharmacy/07-baby-care-kit.png";
import PharmaImg8 from "../../../assets/Pharmacy/08-prescription-antibiotic.png";

import "../../../styles/Pharmacy/Public/Pharma-Pub_Home.css";
import PharmaMedCard from "../../../layouts/Pharmacy_Layout/PharmaMedCard";

export const PHARMACY_CATEGORIES = [
  { id: "all", name: "All Products", icon: Pill },
  { id: "medicines", name: "Medicines", icon: Pill },
  { id: "wellness", name: "Vitamins & Wellness", icon: HeartPulse },
  { id: "devices", name: "Medical Devices", icon: Activity },
  { id: "personal-care", name: "Personal Care", icon: Sparkles },
  { id: "baby-care", name: "Baby Care", icon: Baby },
  { id: "healthcare", name: "Healthcare", icon: Stethoscope },
];

export const PHARMACY_PRODUCTS = [
  {
    id: 1,
    name: "Vitamin C Tablets",
    brand: "HealthPlus",
    category: "wellness",
    price: 299,
    mrp: 399,
    discount: 25,
    rating: 4.8,
    reviews: 124,
    image: PharmaImg1,
    prescription: false,
    description: "Vitamin C supplement in a convenient tablet format for everyday wellness.",
    strength: "1000 mg",
    packSize: "30 Tablets",
    stock: 45,
  },
  {
    id: 2,
    name: "Digital Blood Pressure Monitor",
    brand: "MedCare",
    category: "devices",
    price: 1499,
    mrp: 1899,
    discount: 21,
    rating: 4.7,
    reviews: 86,
    image: PharmaImg2,
    prescription: false,
    description: "Digital blood pressure monitoring device with an easy-to-read display.",
    strength: "Digital Device",
    packSize: "1 Unit",
    stock: 0,
  },
  {
    id: 3,
    name: "Multivitamin Tablets",
    brand: "NutriLife",
    category: "wellness",
    price: 449,
    mrp: 549,
    discount: 18,
    rating: 4.6,
    reviews: 98,
    image: PharmaImg3,
    prescription: false,
    description: "Multivitamin tablet formulation designed for convenient daily nutrition.",
    strength: "Multivitamin",
    packSize: "60 Tablets",
    stock: 32,
  },
  {
    id: 4,
    name: "Paracetamol Tablets",
    brand: "MediCare",
    category: "medicines",
    price: 35,
    mrp: 40,
    discount: 12,
    rating: 4.9,
    reviews: 210,
    image: PharmaImg4,
    prescription: false,
    description: "Paracetamol tablets supplied in a convenient pack of 10 tablets.",
    strength: "500 mg",
    packSize: "10 Tablets",
    stock: 120,
  },
  {
    id: 5,
    name: "Moisturizing Skin Lotion",
    brand: "DermaCare",
    category: "personal-care",
    price: 349,
    mrp: 429,
    discount: 19,
    rating: 4.5,
    reviews: 72,
    image: PharmaImg5,
    prescription: false,
    description: "Moisturizing lotion in a convenient 200 ml bottle for personal care.",
    strength: "Moisturizing",
    packSize: "200 ml",
    stock: 28,
  },
  {
    id: 6,
    name: "Digital Thermometer",
    brand: "HealthSense",
    category: "devices",
    price: 199,
    mrp: 299,
    discount: 33,
    rating: 4.8,
    reviews: 156,
    image: PharmaImg6,
    prescription: false,
    description: "Digital thermometer featuring a simple display and easy operation.",
    strength: "Digital Device",
    packSize: "1 Unit",
    stock: 65,
  },
  {
    id: 7,
    name: "Baby Gentle Care Kit",
    brand: "BabySoft",
    category: "baby-care",
    price: 599,
    mrp: 749,
    discount: 20,
    rating: 4.7,
    reviews: 64,
    image: PharmaImg7,
    prescription: false,
    description: "A baby care essentials kit with products for everyday baby care.",
    strength: "Baby Care",
    packSize: "Complete Kit",
    stock: 22,
  },
  {
    id: 8,
    name: "Prescription Antibiotic",
    brand: "MediCare",
    category: "medicines",
    price: 180,
    mrp: 120,
    discount: 0,
    rating: 4.6,
    reviews: 42,
    image: PharmaImg8,
    prescription: true,
    description: "Prescription-only medicine. Valid prescription verification is required.",
    strength: "See Product Label",
    packSize: "1 Pack",
    stock: 15,
  },
];

const SERVICE_STRIP = [
  { icon: Truck, title: "Fast Delivery", subtitle: "To your doorstep" },
  { icon: ShieldCheck, title: "100% Genuine", subtitle: "Quality assured" },
  { icon: Clock3, title: "Easy Ordering", subtitle: "Anytime, anywhere" },
  { icon: Headset, title: "Expert Support", subtitle: "Here to help you" },
];

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "categories", label: "Categories" },
  { id: "products", label: "Medicines" },
  { id: "healthcare", label: "Healthcare" },
  { id: "offers", label: "Offers" },
  { id: "footer", label: "Contact" },
];

const PHARMACY_BENEFITS = [
  {
    id: 1,
    title: "100% Genuine Products",
    description: "Quality-assured products from trusted sources.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Fast Home Delivery",
    description: "Medicines delivered to your doorstep.",
    icon: Droplets,
  },
  {
    id: 3,
    title: "Pharmacist Support",
    description: "Get assistance from qualified professionals.",
    icon: Stethoscope,
  },
  {
    id: 4,
    title: "Secure Payments",
    description: "Safe and convenient payment experience.",
    icon: HeartPulse,
  },
];

export default function EpharmaHome() {
  const {
    search,
    cart,
    wishlist,
    cartFeedback,
    addToCart,
    toggleWishlist,
  } = useOutletContext();

  const [activeCategory, setActiveCategory] = useState("all");
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const heroVisualRef = useRef(null);

  useEffect(() => {
    const updateNavigation = () => {
      const header = document.querySelector(".epharma-header");
      const stickyNav = document.querySelector(".epharma-sticky-nav");
      const store = document.querySelector(".epharma-store");

      const headerBottom = header
        ? header.getBoundingClientRect().bottom
        : 0;

      const navHeight = stickyNav
        ? stickyNav.getBoundingClientRect().height
        : 0;

      store?.style.setProperty(
        "--epharma-sticky-nav-top",
        `${headerBottom}px`
      );

      const heroTop = heroVisualRef.current?.getBoundingClientRect().top;
      const shouldShowNav =
        heroTop !== undefined && heroTop <= headerBottom;

      setShowStickyNav(shouldShowNav);

      const activeLine =
        headerBottom + (shouldShowNav ? navHeight : 0) + 24;

      let current = "home";

      NAV_LINKS.forEach(({ id }) => {
        const element = document.getElementById(id);

        if (
          element &&
          element.getBoundingClientRect().top <= activeLine
        ) {
          current = id;
        }
      });

      setActiveNav(current);
    };

    updateNavigation();

    window.addEventListener("scroll", updateNavigation, {
      passive: true,
    });

    window.addEventListener("resize", updateNavigation);

    return () => {
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", updateNavigation);
    };
  }, []);

  const scrollToSection = (event, sectionId) => {
    event?.preventDefault();

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const query = search.trim().toLowerCase();

  const filteredProducts = PHARMACY_PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "all" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setActiveCategory("all");
  };

  return (
    <>
      {/* HOMEPAGE NAVIGATION */}
      <nav
        className={`epharma-nav epharma-sticky-nav ${
          showStickyNav ? "is-visible" : ""
        }`}
        aria-label="Quick navigation"
        aria-hidden={!showStickyNav}
      >
        <div className="epharma-container epharma-nav-inner">
          <div className="epharma-nav-links">
            {NAV_LINKS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeNav === id ? "active" : ""}
                tabIndex={showStickyNav ? 0 : -1}
                onClick={(event) => scrollToSection(event, id)}
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="#prescription"
            className="epharma-rx-link"
            tabIndex={showStickyNav ? 0 : -1}
            onClick={(event) =>
              scrollToSection(event, "prescription")
            }
          >
            <FileText size={17} />
            Upload Prescription
            <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="epharma-hero" id="home">
          <div className="epharma-container">
            <div className="epharma-hero-content">
              <div className="epharma-hero-copy">
                <div className="epharma-eyebrow">
                  <span />
                  YOUR TRUSTED HEALTHCARE PARTNER
                </div>

                <h1>
                  Better Health,
                  <br />
                  <span>Delivered to</span>
                  <br />
                  Your Doorstep.
                </h1>

                <p>
                  Shop genuine medicines, wellness essentials and
                  healthcare products with convenience and confidence.
                </p>

                <div className="epharma-hero-buttons">
                  <Link to="/pharmacy/medicines" className="epharma-btn-primary">
                    Shop Medicines
                    <ArrowRight size={18} />
                  </Link>

                  <a href="#prescription" className="epharma-btn-outline">
                    <Upload size={17} />
                    Upload Prescription
                  </a>
                </div>

                <div className="epharma-hero-trust">
                  <div>
                    <ShieldCheck size={18} />
                    <span>Genuine Products</span>
                  </div>
                  <div>
                    <Truck size={18} />
                    <span>Fast Delivery</span>
                  </div>
                </div>
              </div>

              <div
                className="epharma-hero-visual"
                ref={heroVisualRef}
              >
                <div className="epharma-hero-image">
                  <img src={ShoppingImg} alt="Healthcare professional" />
                </div>

                <div className="epharma-hero-floating-card">
                  <div className="epharma-floating-icon">
                    <ShieldCheck size={23} />
                  </div>
                  <div>
                    <strong>Trusted Healthcare</strong>
                    <span>Quality you can rely on</span>
                  </div>
                </div>

                <div className="epharma-hero-badge">
                  <Pill size={19} />
                  <span>Healthcare made simple</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE STRIP */}
        <section className="epharma-service-strip">
          <div className="epharma-container epharma-service-grid">
            {SERVICE_STRIP.map(({ icon: Icon, title, subtitle }) => (
              <div key={title}>
                <Icon />
                <span>
                  <strong>{title}</strong>
                  <small>{subtitle}</small>
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="epharma-section" id="categories">
          <div className="epharma-container">
            <div className="epharma-section-heading">
              <div>
                <h2>Shop by Category</h2>
                <p>
                  Everything you need for your everyday healthcare.
                </p>
              </div>

              <Link to="/pharmacy/medicines" className="epharma-text-link">
                View All <ArrowRight size={17} />
              </Link>
            </div>

            <div className="epharma-category-grid">
              {PHARMACY_CATEGORIES.filter(
                (category) => category.id !== "all"
              ).map(({ id, name, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  className={`epharma-category-card ${
                    activeCategory === id ? "selected" : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(id);
                    scrollToSection(null, "products");
                  }}
                >
                  <div className="epharma-category-icon">
                    <Icon size={27} />
                  </div>
                  <strong>{name}</strong>
                  <ArrowUpRight
                    size={17}
                    className="epharma-category-arrow"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="epharma-products-section" id="products">
          <div className="epharma-container">
            <div className="epharma-section-heading">
              <div>
                <h2>Featured Products</h2>
                <p>
                  Discover healthcare essentials at great prices.
                </p>
              </div>

              <Link to="/pharmacy/medicines" className="epharma-text-link">
                Explore All <ArrowRight size={17} />
              </Link>
            </div>

            <div className="epharma-product-filters">
              {PHARMACY_CATEGORIES.map(({ id, name }) => (
                <button
                  key={id}
                  type="button"
                  className={activeCategory === id ? "active" : ""}
                  onClick={() => setActiveCategory(id)}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="epharma-product-grid">
              {filteredProducts.map((product) => {
                const category = PHARMACY_CATEGORIES.find(
                  (item) => item.id === product.category
                );

                return (
                  <PharmaMedCard
                    key={product.id}
                    product={product}
                    categoryLabel={category?.name}
                    isWishlisted={wishlist.includes(product.id)}
                    cartQuantity={cart[product.id] || 0}
                    isCartAnimating={Boolean(cartFeedback[product.id])}
                    onToggleWishlist={toggleWishlist}
                    onAddToCart={addToCart}
                  />
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="epharma-empty-state">
                <Search size={35} />
                <h3>No products found</h3>
                <p>Try another search term or category.</p>
                <button type="button" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* PRESCRIPTION BANNER */}
        <section
          className="epharma-prescription-section"
          id="prescription"
        >
          <div className="epharma-container">
            <div className="epharma-prescription-banner">
              <div className="epharma-prescription-copy">
                <span className="epharma-section-kicker">
                  SIMPLE & CONVENIENT
                </span>

                <h2>
                  Have a Prescription?
                  <br />
                  <span>We've Got You Covered.</span>
                </h2>

                <p>
                  Upload your doctor's prescription and let our
                  pharmacy team assist you with your order.
                </p>

                <button
                  type="button"
                  className="epharma-btn-primary"
                  onClick={() =>
                    alert("Connect your prescription upload workflow here.")
                  }
                >
                  <Upload size={18} />
                  Upload Prescription
                </button>
              </div>

              <div className="epharma-prescription-art">
                <div className="epharma-prescription-icon">
                  <FileText size={75} strokeWidth={1.3} />
                  <div><Plus size={24} /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section
          className="epharma-section epharma-benefits-section"
          id="healthcare"
        >
          <div className="epharma-container">
            <div className="epharma-section-heading centered">
              <div>
                <span className="epharma-section-kicker">
                  WHY CHOOSE US
                </span>
                <h2>Your Health Comes First</h2>
                <p>
                  Healthcare shopping designed around your needs.
                </p>
              </div>
            </div>

            <div className="epharma-benefits-grid">
              {PHARMACY_BENEFITS.map(
                ({ id, title, description, icon: Icon }) => (
                  <div className="epharma-benefit-card" key={id}>
                    <div className="epharma-benefit-icon">
                      <Icon size={27} />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* OFFERS */}
        <section className="epharma-section" id="offers">
          <div className="epharma-container">
            <div className="epharma-offer-banner">
              <div>
                <span>HEALTHCARE SAVINGS</span>
                <h2>Good Health. Better Deals.</h2>
                <p>
                  Explore offers on everyday healthcare essentials.
                </p>
                <Link to="/pharmacy/medicines">
                  Shop Offers <ArrowRight size={17} />
                </Link>
              </div>

              <div className="epharma-offer-symbol">
                <Pill size={85} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
