import {
  Activity,
  Baby,
  HeartPulse,
  Pill,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export const PHARMACY_CATEGORIES = [
  { id: "all", name: "All Products", label: "All Products", icon: Pill },
  { id: "medicines", name: "Medicines", label: "Medicines", icon: Pill },
  { id: "wellness", name: "Vitamins & Wellness", label: "Vitamins & Wellness", icon: HeartPulse },
  { id: "devices", name: "Medical Devices", label: "Medical Devices", icon: Activity },
  { id: "personal-care", name: "Personal Care", label: "Personal Care", icon: Sparkles },
  { id: "baby-care", name: "Baby Care", label: "Baby Care", icon: Baby },
  { id: "healthcare", name: "Healthcare", label: "Healthcare", icon: Stethoscope },
];

export const PHARMACY_NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "categories", label: "Categories" },
  { id: "products", label: "Medicines" },
  { id: "healthcare", label: "Healthcare" },
  { id: "offers", label: "Offers" },
  { id: "footer", label: "Contact" },
];

export const PHARMACY_PRICE_RANGES = [
  { value: "all", label: "All Prices" },
  { value: "0-100", label: "Under ₹100" },
  { value: "100-500", label: "₹100 – ₹500" },
  { value: "500-1000", label: "₹500 – ₹1,000" },
  { value: "1000+", label: "Above ₹1,000" },
];

export const PHARMACY_SORT_OPTIONS = [
  { value: "popular", label: "Popularity" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "discount", label: "Discount" },
  { value: "rating", label: "Customer Rating" },
];

export const PHARMACY_DELIVERY = {
  charge: 40,
  freeThreshold: 499,
};
