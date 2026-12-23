
import React, { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

import {
  Home,
  LayoutGrid,
  Tag,
  IndianRupee,
  Package,
  Percent,
  ChevronDown,
  RefreshCw,
  Trash2,
  Search,
} from "lucide-react";

import "../../../styles/Pharmacy/Public/Pharma-Shop.css";

import PharmaMedCard from "../../../layouts/Pharmacy_Layout/PharmaMedCard";

import PharmaImg1 from "../../../assets/Pharmacy/01-vitamin-c.png";
import PharmaImg2 from "../../../assets/Pharmacy/02-blood-pressure-monitor.png";
import PharmaImg3 from "../../../assets/Pharmacy/03-multivitamin.png";
import PharmaImg4 from "../../../assets/Pharmacy/04-paracetamol.png";
import PharmaImg5 from "../../../assets/Pharmacy/05-skin-lotion.png";
import PharmaImg6 from "../../../assets/Pharmacy/06-digital-thermometer.png";
import PharmaImg7 from "../../../assets/Pharmacy/07-baby-care-kit.png";
import PharmaImg8 from "../../../assets/Pharmacy/08-prescription-antibiotic.png";

/* --------------------------------------------------
   DATA
-------------------------------------------------- */

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "medicines", label: "Medicines" },
  { id: "wellness", label: "Vitamins & Wellness" },
  { id: "devices", label: "Medical Devices" },
  { id: "personal-care", label: "Personal Care" },
  { id: "baby-care", label: "Baby Care" },
  { id: "healthcare", label: "Healthcare" },
];

const PRICE_RANGES = [
  { value: "all", label: "All Prices" },
  { value: "0-100", label: "Under ₹100" },
  { value: "100-500", label: "₹100 – ₹500" },
  { value: "500-1000", label: "₹500 – ₹1,000" },
  { value: "1000+", label: "Above ₹1,000" },
];

const SORT_OPTIONS = [
  { value: "popular", label: "Popularity" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "discount", label: "Discount" },
  { value: "rating", label: "Customer Rating" },
];

const PHARMACY_PRODUCTS = [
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
    description:
      "Vitamin C supplement in a convenient tablet format for everyday wellness.",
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
    description:
      "Digital blood pressure monitoring device with an easy-to-read display.",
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
    description:
      "Multivitamin tablet formulation designed for convenient daily nutrition.",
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
    description:
      "Paracetamol tablets supplied in a convenient pack of 10 tablets.",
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
    description:
      "Moisturizing lotion in a convenient 200 ml bottle for personal care.",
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
    description:
      "Digital thermometer featuring a simple display and easy operation.",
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
    description:
      "A baby care essentials kit with products for everyday baby care.",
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
    description:
      "Prescription-only medicine. Valid prescription verification is required.",
    strength: "See Product Label",
    packSize: "1 Pack",
    stock: 15,
  },
];

const priceOf = (product) => Number(product.price ?? product.mrp ?? 0);

/* --------------------------------------------------
   COMPONENT
-------------------------------------------------- */

export default function EpharmaShop({ onRefresh }) {

  const shared = useOutletContext() || {};

  const {
    search = "",
    setSearch = () => { },
    cart = {},
    wishlist = [],
    cartFeedback = {},
    toggleWishlist = () => { },
    addToCart = () => { },
  } = shared;

  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [discount, setDiscount] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [refreshing, setRefreshing] = useState(false);

  const brands = useMemo(
    () => [
      ...new Set(
        PHARMACY_PRODUCTS.map((product) => product.brand).filter(Boolean)
      ),
    ],
    []
  );

  /* --------------------------------------------------
     FILTERING AND SORTING
  -------------------------------------------------- */

  const filteredProducts = useMemo(() => {
    let result = [...PHARMACY_PRODUCTS];

    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (brand !== "all") {
      result = result.filter(
        (product) => product.brand === brand
      );
    }

    if (availability === "in-stock") {
      result = result.filter(
        (product) =>
          product.stock == null || Number(product.stock) > 0
      );
    } else if (availability === "out-of-stock") {
      result = result.filter(
        (product) =>
          product.stock != null && Number(product.stock) <= 0
      );
    }

    if (discount === "discounted") {
      result = result.filter(
        (product) => Number(product.discount || 0) > 0
      );
    } else if (discount === "no-discount") {
      result = result.filter(
        (product) => Number(product.discount || 0) === 0
      );
    }

    result = result.filter((product) => {
      const price = priceOf(product);

      if (priceRange === "0-100") return price < 100;

      if (priceRange === "100-500") {
        return price >= 100 && price <= 500;
      }

      if (priceRange === "500-1000") {
        return price > 500 && price <= 1000;
      }

      if (priceRange === "1000+") return price > 1000;

      return true;
    });

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter((product) =>
        [
          product.name,
          product.brand,
          product.category,
          product.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => priceOf(a) - priceOf(b));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => priceOf(b) - priceOf(a));
    } else if (sortBy === "discount") {
      result.sort(
        (a, b) =>
          Number(b.discount || 0) - Number(a.discount || 0)
      );
    } else if (sortBy === "rating") {
      result.sort(
        (a, b) =>
          Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    return result;
  }, [
    category,
    brand,
    priceRange,
    availability,
    discount,
    sortBy,
    search,
  ]);

  /* --------------------------------------------------
     ACTIONS
  -------------------------------------------------- */

  const clearFilters = () => {
    setCategory("all");
    setBrand("all");
    setPriceRange("all");
    setAvailability("all");
    setDiscount("all");
    setSortBy("popular");
    setSearch("");
  };

  const handleRefresh = async () => {
    if (!onRefresh || refreshing) return;

    try {
      setRefreshing(true);
      await onRefresh();
    } catch (error) {
      console.error("Medicine refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const activeFilterCount = [
    category !== "all",
    brand !== "all",
    priceRange !== "all",
    availability !== "all",
    discount !== "all",
  ].filter(Boolean).length;

  /* --------------------------------------------------
     RENDER
  -------------------------------------------------- */


  return (
    <div className="epharma-container medicine-listing-page">
      <section className="epharma-medlist-nav_filter">
        {/* BREADCRUMB */}
        <section className="medicine-listing-intro">
          <div className="medicine-listing-breadcrumb">
            <Link to="/pharmacy">
              <Home size={15} />
              Pharmacy
            </Link>

            <span>/</span>

            <strong>Medicines</strong>

          </div>
        </section>

        {/* FILTER TOOLBAR */}

        <section className="medicine-filter-toolbar">
          <div className="medicine-filter-controls">
            <FilterSelect
              icon={<LayoutGrid size={18} />}
              label="Category"
              value={category}
              onChange={setCategory}
              options={CATEGORIES.map((item) => ({
                value: item.id,
                label:
                  item.id === "all"
                    ? "All Categories"
                    : item.label,
              }))}
            />

            <FilterSelect
              icon={<Tag size={18} />}
              label="Brand"
              value={brand}
              onChange={setBrand}
              options={[
                { value: "all", label: "All Brands" },
                ...brands.map((item) => ({
                  value: item,
                  label: item,
                })),
              ]}
            />

            <FilterSelect
              icon={<IndianRupee size={18} />}
              label="Price"
              value={priceRange}
              onChange={setPriceRange}
              options={PRICE_RANGES}
            />

            <FilterSelect
              icon={<Package size={18} />}
              label="Availability"
              value={availability}
              onChange={setAvailability}
              options={[
                { value: "all", label: "All Products" },
                { value: "in-stock", label: "In Stock" },
                { value: "out-of-stock", label: "Out of Stock" },
              ]}
            />

            <FilterSelect
              icon={<Percent size={18} />}
              label="Discount"
              value={discount}
              onChange={setDiscount}
              options={[
                { value: "all", label: "All Products" },
                { value: "discounted", label: "Discounted" },
                { value: "no-discount", label: "No Discount" },
              ]}
            />

          </div>

          {/* FILTER ACTIONS */}

          <div className="medicine-filter-actions">

            <button
              type="button"
              className="medicine-refresh-button"
              onClick={handleRefresh}
              disabled={!onRefresh || refreshing}
              title="Refresh products"
              aria-label="Refresh products"
            >
              <RefreshCw
                size={17}
                className={
                  refreshing ? "medicine-spinning" : ""
                }
              />
            </button>

            <button
              type="button"
              className="medicine-clear-button"
              onClick={clearFilters}
              disabled={activeFilterCount === 0 && !search}
              title="Clear all filters"
              aria-label="Clear all filters"
            >
              <Trash2 size={17} />
            </button>

          </div>

        </section>

      </section>


      {/* =====================================
        SCROLLABLE PRODUCT LISTING
    ===================================== */}

      <main className="medicine-listing-main">

        {/* RESULTS TOOLBAR */}

        {/* <section className="medicine-results-toolbar">

        <div className="medicine-results-heading">

          <h2>
            {CATEGORIES.find(
              (item) => item.id === category
            )?.label || "All Products"}
          </h2>

          <span>
            ({filteredProducts.length} products found)
          </span>

        </div>

        <div className="medicine-sort-control">

          <label htmlFor="medicine-sort">
            Sort by:
          </label>

          <div className="medicine-sort-select">

            <select
              id="medicine-sort"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
            >
              {SORT_OPTIONS.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </select>

            <ChevronDown size={15} />

          </div>

        </div>

      </section> */}


        {/* MEDICINE CARDS */}

        {filteredProducts.length > 0 ? (
          <div className="medicine-product-grid">
            {filteredProducts.map((product) => {
              const categoryInfo = CATEGORIES.find(
                (item) => item.id === product.category
              );
              return (
                <PharmaMedCard
                  key={product.id}
                  product={product}
                  categoryLabel={categoryInfo?.label}
                  isWishlisted={wishlist.includes(product.id)}
                  cartQuantity={cart[product.id] || 0}
                  isCartAnimating={
                    cartFeedback[product.id] || false
                  }
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={addToCart}
                />
              );
            })}
          </div>
        ) : (
          <div className="medicine-empty-state">
            <Search size={35} />
            <h3>No products found</h3>
            <p>
              Try changing your filters or search for another medicine.
            </p>
            <button
              type="button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>
    </div>
  );

}

/* --------------------------------------------------
   FILTER SELECT
-------------------------------------------------- */

function FilterSelect({
  icon,
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div className="medicine-filter-dropdown">

      <span className="medicine-filter-icon">
        {icon}
      </span>

      <label>
        <span>{label}</span>

        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <ChevronDown
        size={15}
        className="medicine-filter-chevron"
      />

    </div>
  );
}
