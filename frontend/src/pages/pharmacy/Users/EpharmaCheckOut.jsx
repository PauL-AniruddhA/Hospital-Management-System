
import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, ShoppingCart,
  CreditCard, MapPin, Package, ShieldCheck, ClipboardList, Truck,
  Lock, User, Copy, AlertCircle, Wallet, FileText,
} from "lucide-react";

import { PHARMACY_PRODUCTS } from "../Public/EpharmaHome";

import "../../../styles/Pharmacy/Users/Pharma-Checkout.css";

/* =========================================
   CONFIGURATION
========================================= */

const FREE_DELIVERY_AT = 499;
const DELIVERY_FEE = 49;
const EXPRESS_FEE = 49;

const INITIAL_ADDRESS = {
  fullName: "ap",
  phone: "5241236655",
  email: "ap@gmail.com",
  pincode: "789654",
  address: "avad nagar",
  city: "Assam",
  state: "India",
  country: "Assam",
  addressType: "home",
};

/* =========================================
   HELPERS
========================================= */

const formatINR = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

const getPrice = (product) => {
  const mrp = Number(product.mrp) || 0;
  const discount = Number(product.discount) || 0;

  if (product.price != null) {
    return Number(product.price);
  }

  return discount > 0
    ? Math.round(mrp * (1 - discount / 100))
    : mrp;
};

/* =========================================
   MAIN COMPONENT
========================================= */

export default function EpharmaCheckOut() {

const { cart = {}, setCart } = useOutletContext() || {};

  const [currentStep, setCurrentStep] = useState(1);

  const [address, setAddress] = useState(INITIAL_ADDRESS);

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [shippingMethod, setShippingMethod] = useState("standard");

  const [formError, setFormError] = useState("");

  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [copied, setCopied] = useState(false);
  const [prescriptionFile, setPrescriptionFile] = useState(null);

  /* =========================================
     CART PRODUCTS
  ========================================= */

  const items = useMemo(() => {

    return Object.entries(cart)
      .map(([id, quantity]) => {

        const product = PHARMACY_PRODUCTS.find(
          (item) => String(item.id) === String(id)
        );

        if (!product || Number(quantity) <= 0) {
          return null;
        }

        return {
          ...product,
          quantity: Number(quantity),
          sellingPrice: getPrice(product),
        };

      })
      .filter(Boolean);

  }, [cart]);

  /* =========================================
     PRICE CALCULATION
  ========================================= */

  const subtotal = items.reduce(
    (sum, item) =>
      sum + item.sellingPrice * item.quantity,
    0
  );

  const mrpTotal = items.reduce(
    (sum, item) =>
      sum +
      (Number(item.mrp) || item.sellingPrice) *
      item.quantity,
    0
  );

  const savings = mrpTotal - subtotal;

  const standardDelivery =
    subtotal === 0 || subtotal >= FREE_DELIVERY_AT
      ? 0
      : DELIVERY_FEE;

  const delivery =
    shippingMethod === "express"
      ? standardDelivery + EXPRESS_FEE
      : standardDelivery;

  const total = subtotal + delivery;

  const itemCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const stockUnavailable = items.some(
    (item) => item.stock != null && Number(item.stock) < item.quantity
  );

  const prescriptionRequired = items.some(
    (item) => Boolean(item.prescription)
  );

  /* =========================================
     ADDRESS HANDLER
  ========================================= */

  const updateAddress = (event) => {

    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  /* =========================================
     STEP 1 VALIDATION
  ========================================= */

  const validateAddress = () => {

    const requiredFields = [
      "fullName",
      "phone",
      "pincode",
      "address",
      "city",
      "country",
      "state",
    ];

    for (const field of requiredFields) {

      if (!String(address[field]).trim()) {
        return "Please complete all required delivery fields.";
      }

    }

    if (!/^\d{10}$/.test(address.phone)) {
      return "Please enter a valid 10-digit mobile number.";
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      return "Please enter a valid 6-digit PIN code.";
    }

    if (
      address.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)
    ) {
      return "Please enter a valid email address.";
    }

    return "";
  };

  /* =========================================
     STEP NAVIGATION
  ========================================= */

  const goToStep = (step) => {

    setFormError("");

    setCurrentStep(step);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  // STEP 1 → STEP 2
  const handleCartContinue = () => {
    if (!items.length) {
      setFormError("Your cart is empty.");
      return;
    }

    setFormError("");
    goToStep(2);
  };

  // STEP 2 → STEP 3
  const handleAddressContinue = (event) => {
    event.preventDefault();

    const error = validateAddress();

    if (error) {
      setFormError(error);
      return;
    }

    if (stockUnavailable) {
      setFormError("One or more products do not have sufficient stock. Please review your cart.");
      return;
    }

    if (prescriptionRequired && !prescriptionFile) {
      setFormError("Please upload the required prescription to continue.");
      return;
    }

    goToStep(3);
  };

  const handleBack = () => {

    if (currentStep > 1 && currentStep < 4) {
      goToStep(currentStep - 1);
    }

  };

  /* =========================================
     PLACE ORDER - DEMONSTRATION
  ========================================= */

  const handlePlaceOrder = () => {
    setFormError("");

    if (!items.length) {
      setFormError("Your cart is empty.");
      return;
    }

    const addressError = validateAddress();
    if (addressError) {
      goToStep(2);
      setFormError(addressError);
      return;
    }

    if (stockUnavailable) {
      goToStep(1);
      setFormError("One or more products do not have sufficient stock. Please review your cart.");
      return;
    }

    if (prescriptionRequired && !prescriptionFile) {
      goToStep(2);
      setFormError("Please upload the required prescription before placing the order.");
      return;
    }

    // Frontend demonstration only. No server order or payment is created.
    const order = {
      orderId: `AMS${Date.now()}`,
      items,
      address: { ...address },
      prescriptionFileName: prescriptionFile?.name || null,
      paymentMethod,
      paymentStatus: paymentMethod === "cod"
        ? "Pay on delivery"
        : "Payment not processed (demo)",
      shippingMethod,
      subtotal,
      savings,
      delivery,
      total,
      itemCount,
      status: "Demo - Not submitted",
      createdAt: new Date().toISOString(),
    };

    setConfirmedOrder(order);
    setCart?.({});
    goToStep(4);
  };

    /* =========================================
     COPY ORDER ID
  ========================================= */

  const copyOrderId = async () => {

    if (!confirmedOrder?.orderId) return;

    try {
      await navigator.clipboard.writeText(
        confirmedOrder.orderId
      );

      setCopied(true);

      setTimeout(() => setCopied(false), 1800);

    } catch {
      setFormError("Unable to copy order ID.");
    }

  };

  /* =========================================
     EMPTY CART
  ========================================= */

  if (!items.length && !confirmedOrder) {

    return (
      <main className="pharma-checkout-page">

        <div className="pharma-checkout-empty">

          <ShoppingCart size={46} />

          <h2>Your cart is empty</h2>

          <p>
            Add medicines and healthcare products
            before proceeding to checkout.
          </p>

          <Link to="/pharmacy/medicines">
            Explore Medicines <ArrowRight size={16} />
          </Link>

        </div>

      </main>
    );

  }
  /* =========================================
     MAIN RENDER
  ========================================= */

  return (
    <main className="pharma-checkout-page">
      <div className="pharma-checkout-container">
        <section className="pharma-checkout-body">

          <header className="pharma-checkout-header">
            <div className="pharma-checkout-progress">
              <ProgressStep
                label="Cart"
                active={currentStep === 1}
                completed={currentStep > 1}
                icon={<ShoppingCart size={17} />}
              />

              <div className={`pharma-checkout-progress-line ${currentStep > 1 ? "active" : ""}`} />

              <ProgressStep
                label="Address Details"
                active={currentStep === 2}
                completed={currentStep > 2}
                icon={<MapPin size={17} />}
              />

              <div className={`pharma-checkout-progress-line ${currentStep > 2 ? "active" : ""}`} />

              <ProgressStep
                label="Payment"
                active={currentStep === 3}
                completed={currentStep > 3}
                icon={<CreditCard size={17} />}
              />

              <div className={`pharma-checkout-progress-line ${currentStep > 3 ? "active" : ""}`} />

              <ProgressStep
                label="Order"
                active={currentStep === 4}
                completed={false}
                icon={<ClipboardList size={17} />}
              />

            </div>
          </header>

          {/* STEP 1 - CART REVIEW */}

          {currentStep === 1 && (
            <div className="pharma-checkout-layout">

              <div className="pharma-checkout-main">

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<ShoppingCart size={20} />}
                    title="Review Your Cart"
                    description={`${itemCount} items added to your order.`}
                  />

                  <div className="pharma-checkout-items">

                    {items.map((item) => (
                      <div
                        className="pharma-checkout-item"
                        key={item.id}
                      >
                        <img src={item.image} alt={item.name} />

                        <div>
                          <strong>{item.name}</strong>
                          <small>Quantity: {item.quantity}</small>
                        </div>

                        <b>
                          {formatINR(
                            item.sellingPrice * item.quantity
                          )}
                        </b>
                      </div>
                    ))}

                  </div>

                </section>

                {stockUnavailable && (
                  <ErrorMessage message="One or more products exceed the available stock. Please review your cart." />
                )}

                {formError && (
                  <ErrorMessage message={formError} />
                )}

                <div className="pharma-checkout-navigation">

                  <Link
                    to="/pharmacy/medicines"
                    className="pharma-checkout-back"
                  >
                    <ArrowLeft size={16} />
                    Continue Shopping
                  </Link>

                  <button
                    type="button"
                    className="pharma-checkout-next"
                    onClick={handleCartContinue}
                  >
                    Continue to Address
                    <ArrowRight size={17} />
                  </button>

                </div>

              </div>

              <OrderSummary
                items={items}
                subtotal={subtotal}
                savings={savings}
                delivery={delivery}
                total={total}
              />

            </div>
          )}

          {/* STEP 2 - DELIVERY INFORMATION */}

          {currentStep === 2 && (

            <div className="pharma-checkout-formlayout">

              <form
                className="pharma-checkout-main"
                onSubmit={handleAddressContinue}
              >
                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<User size={20} />}
                    title="Customer Information"
                    description="Who should we deliver the order to?"
                  />

                  <div className="pharma-checkout-fields">

                    <Field
                      label="Full Name"
                      name="fullName"
                      value={address.fullName}
                      onChange={updateAddress}
                    />

                    <Field
                      label="Mobile Number"
                      name="phone"
                      value={address.phone}
                      onChange={updateAddress}
                      inputMode="numeric"
                      maxLength={10}
                    />

                    <Field
                      label="Email Address"
                      name="email"
                      value={address.email}
                      onChange={updateAddress}
                      type="email"
                      required={false}
                    />

                  </div>

                </section>

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<MapPin size={20} />}
                    title="Shipping Address"
                    description="Where should we deliver your order?"
                  />

                  <div className="pharma-checkout-fields">

                    <Field
                      label="PIN Code"
                      name="pincode"
                      value={address.pincode}
                      onChange={updateAddress}
                      inputMode="numeric"
                      maxLength={6}
                    />

                    <Field
                      label="City"
                      name="city"
                      value={address.city}
                      onChange={updateAddress}
                    />

                    <Field
                      label="State"
                      name="state"
                      value={address.state}
                      onChange={updateAddress}
                    />
                    <Field
                      label="Country"
                      name="country"
                      value={address.country}
                      onChange={updateAddress}
                    />

                    <label className="pharma-checkout-field">
                      <span>Address Type</span>
                      <select name="addressType" value={address.addressType} onChange={updateAddress}>
                        <option value="home">Home</option>
                        <option value="work">Work</option>
                        <option value="other">Other</option>
                      </select>
                    </label>

                    <label className="pharma-checkout-field pharma-checkout-field-full">

                      <span>Full Address <i>*</i></span>

                      <textarea
                        name="address"
                        value={address.address}
                        onChange={updateAddress}
                        placeholder="House number, street, landmark"
                        rows={3}
                        required
                      />

                    </label>

                  </div>

                </section>

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<Truck size={20} />}
                    title="Shipping Method"
                    description="Choose your preferred delivery option."
                  />

                  <div className="pharma-shipping-options">

                    <ShippingOption
                      value="standard"
                      selected={shippingMethod}
                      onChange={setShippingMethod}
                      title="Standard Delivery"
                      description="Delivery in 3–5 business days"
                      price={
                        standardDelivery === 0
                          ? "FREE"
                          : formatINR(standardDelivery)
                      }
                    />

                    <ShippingOption
                      value="express"
                      selected={shippingMethod}
                      onChange={setShippingMethod}
                      title="Express Delivery"
                      description="Delivery in 1–2 business days"
                      price={formatINR(
                        standardDelivery + EXPRESS_FEE
                      )}
                    />

                  </div>

                </section>

                {prescriptionRequired && (
                  <section className="pharma-checkout-panel">
                    <PanelTitle
                      icon={<FileText size={20} />}
                      title="Prescription Upload"
                      description="A prescription is required for one or more products in your cart."
                    />
                    <label className="pharma-checkout-field pharma-checkout-field-full">
                      <span>Upload Prescription <i>*</i></span>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.pdf"
                        onChange={(event) => {
                          setPrescriptionFile(event.target.files?.[0] || null);
                          setFormError("");
                        }}
                      />
                    </label>
                    {prescriptionFile && (
                      <p className="pharma-payment-info">
                        <CheckCircle2 size={17} />
                        Selected: {prescriptionFile.name}. Verification is simulated in this demo.
                      </p>
                    )}
                  </section>
                )}

                {formError && (
                  <ErrorMessage message={formError} />
                )}

                <div className="pharma-checkout-navigation">

                  <button
                    type="button"
                    className="pharma-checkout-back"
                    onClick={handleBack}
                  >
                    <ArrowLeft size={16} />
                    Back to Cart
                  </button>

                  <button
                    type="submit"
                    className="pharma-checkout-next"
                  >
                    Continue to Payment
                    <ArrowRight size={17} />
                  </button>

                </div>

              </form>

            </div>

          )}

          {/* STEP 3 - PAYMENT AND REVIEW */}

          {currentStep === 3 && (

            <div className="pharma-checkout-layout">

              <div className="pharma-checkout-main">

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<CreditCard size={20} />}
                    title="Payment Method"
                    description="Choose how you want to pay."
                  />

                  <div className="pharma-payment-options">

                    <PaymentOption
                      value="cod"
                      selected={paymentMethod}
                      onChange={setPaymentMethod}
                      title="Cash on Delivery"
                      description="Pay when your order arrives."
                      icon={<Wallet size={21} />}
                    />

                    <PaymentOption
                      value="upi"
                      selected={paymentMethod}
                      onChange={setPaymentMethod}
                      title="UPI Payment"
                      description="Google Pay, PhonePe, Paytm and BHIM."
                      icon={<CreditCard size={21} />}
                    />

                    <PaymentOption
                      value="card"
                      selected={paymentMethod}
                      onChange={setPaymentMethod}
                      title="Credit / Debit Card"
                      description="Visa, Mastercard and RuPay."
                      icon={<CreditCard size={21} />}
                    />

                    <PaymentOption
                      value="netbanking"
                      selected={paymentMethod}
                      onChange={setPaymentMethod}
                      title="Net Banking"
                      description="Pay directly through your bank."
                      icon={<Package size={21} />}
                    />

                  </div>

                  {paymentMethod !== "cod" && (

                    <div className="pharma-payment-info">
                      <ShieldCheck size={18} />

                      <p>
                        Demo mode: this payment method can be previewed,
                        but no real payment will be processed.
                      </p>

                    </div>

                  )}

                </section>

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<MapPin size={20} />}
                    title="Delivery Information"
                    description="Review your delivery details."
                  />

                  <div className="pharma-review-address">

                    <div>
                      <strong>{address.fullName}</strong>
                      <span>{address.phone}</span>
                      {address.email && <span>{address.email}</span>}
                    </div>

                    <p>
                      {address.address}, {address.city},{address.country},
                      {address.state} - {address.pincode}
                    </p>
                    <small>Address type: {address.addressType}</small>

                    <button
                      type="button"
                      onClick={() => goToStep(2)}
                    >
                      Edit Details
                    </button>

                  </div>

                </section>

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<Truck size={20} />}
                    title="Delivery Preference"
                    description="Your selected shipping method."
                  />

                  <div className="pharma-review-shipping">

                    <Truck size={23} />

                    <div>
                      <strong>
                        {shippingMethod === "standard"
                          ? "Standard Delivery"
                          : "Express Delivery"}
                      </strong>

                      <small>
                        {shippingMethod === "standard"
                          ? "3–5 business days"
                          : "1–2 business days"}
                      </small>
                    </div>

                    <b>
                      {delivery === 0
                        ? "FREE"
                        : formatINR(delivery)}
                    </b>

                  </div>

                </section>

                {formError && (
                  <ErrorMessage message={formError} />
                )}

                <div className="pharma-checkout-navigation">

                  <button
                    type="button"
                    className="pharma-checkout-back"
                    onClick={handleBack}
                  >
                    <ArrowLeft size={16} />
                    Back
                  </button>

                  <button
                    type="button"
                    className="pharma-checkout-next"
                    onClick={handlePlaceOrder}
                    disabled={stockUnavailable}
                  >
                    Place Order
                    <ArrowRight size={17} />
                  </button>

                </div>

              </div>

              <OrderSummary
                items={items}
                subtotal={subtotal}
                savings={savings}
                delivery={delivery}
                total={total}
              />

            </div>

          )}

          {/* STEP 4 - ORDER CONFIRMATION */}

          {currentStep === 4 && confirmedOrder && (

            <section className="pharma-order-confirmation">

              <div className="pharma-order-success">

                <div className="pharma-order-success-icon">
                  <CheckCircle2 size={55} />
                </div>

                <h2>Thank You!</h2>

                <h1>Your Order Preview is Ready</h1>

                <p>
                  Your checkout details have been reviewed.
                  This is a frontend demonstration; no real order
                  or payment has been submitted.
                </p>

                <div className="pharma-order-id">

                  <span>Order Reference</span>

                  <strong>{confirmedOrder.orderId}</strong>

                  <button
                    type="button"
                    onClick={copyOrderId}
                    aria-label="Copy order reference"
                  >
                    {copied
                      ? <Check size={17} />
                      : <Copy size={17} />}
                  </button>

                </div>

                <div className="pharma-order-demo-notice">
                  <AlertCircle size={17} />
                  Demo confirmation — backend order creation
                  and payment processing are not connected.
                </div>

              </div>

              <div className="pharma-order-confirmation-grid">

                <section className="pharma-checkout-panel">

                  <PanelTitle
                    icon={<Package size={20} />}
                    title="Order Details"
                    description={`${confirmedOrder.itemCount} items`}
                  />

                  <div className="pharma-confirmation-items">

                    {confirmedOrder.items.map((item) => (

                      <div
                        className="pharma-confirmation-item"
                        key={item.id}
                      >

                        <img src={item.image} alt={item.name} />

                        <div>
                          <strong>{item.name}</strong>
                          <small>Quantity: {item.quantity}</small>
                        </div>

                        <b>
                          {formatINR(
                            item.sellingPrice * item.quantity
                          )}
                        </b>

                      </div>

                    ))}

                  </div>

                </section>

                <aside className="pharma-checkout-summary">

                  <h2>Order Summary</h2>

                  <SummaryRow
                    label="Subtotal"
                    value={formatINR(confirmedOrder.subtotal)}
                  />

                  <SummaryRow
                    label="Savings"
                    value={`− ${formatINR(confirmedOrder.savings)}`}
                  />

                  <SummaryRow
                    label="Delivery"
                    value={
                      confirmedOrder.delivery === 0
                        ? "FREE"
                        : formatINR(confirmedOrder.delivery)
                    }
                  />

                  <div className="pharma-checkout-grand-total">
                    <span>Total</span>
                    <strong>
                      {formatINR(confirmedOrder.total)}
                    </strong>
                  </div>

                  <div className="pharma-confirmation-status">
                    <ShieldCheck size={19} />

                    <div>
                      <strong>Payment Method</strong>
                      <small>
                        {confirmedOrder.paymentMethod === "cod"
                          ? "Cash on Delivery"
                          : confirmedOrder.paymentMethod.toUpperCase()}
                      </small>
                      <small>{confirmedOrder.paymentStatus}</small>
                    </div>
                  </div>

                </aside>

              </div>

              <section className="pharma-checkout-panel pharma-confirmation-delivery">

                <PanelTitle
                  icon={<Truck size={20} />}
                  title="Delivery Information"
                  description="Delivery address provided during checkout."
                />

                <strong>{confirmedOrder.address.fullName}</strong>

                <p>
                  {confirmedOrder.address.address},
                  {" "}{confirmedOrder.address.city},
                  {" "}{confirmedOrder.address.country},
                  {" "}{confirmedOrder.address.state} -
                  {" "}{confirmedOrder.address.pincode}
                </p>

                <p>
                  Mobile: {confirmedOrder.address.phone}
                </p>
                <p>Address type: {confirmedOrder.address.addressType}</p>
                {confirmedOrder.prescriptionFileName && (
                  <p>Prescription attached: {confirmedOrder.prescriptionFileName} (demo only)</p>
                )}

              </section>

              <div className="pharma-confirmation-actions">

                <Link
                  to="/pharmacy/medicines"
                  className="pharma-checkout-next"
                >
                  Continue Shopping
                  <ArrowRight size={17} />
                </Link>

              </div>

            </section>

          )}

        </section>
      </div>
    </main>
  );
}
/* =========================================
   REUSABLE COMPONENTS
========================================= */

function ProgressStep({
  label,
  icon,
  active,
  completed,
}) {

  return (

    <div
      className={`pharma-checkout-step ${active ? "current" : ""
        } ${completed ? "completed" : ""}`}
    >

      <span>
        {completed ? <Check size={17} /> : icon}
      </span>

      <strong>{label}</strong>

    </div>

  );

}

function PanelTitle({ icon, title, description }) {

  return (

    <div className="pharma-checkout-panel-title">

      {icon}

      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

    </div>

  );

}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  inputMode,
  maxLength,
  required = true,
}) {

  return (

    <label className="pharma-checkout-field">

      <span>
        {label} {required && <i>*</i>}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        inputMode={inputMode}
        maxLength={maxLength}
        required={required}
      />

    </label>

  );

}

function ShippingOption({
  value,
  selected,
  onChange,
  title,
  description,
  price,
}) {

  return (

    <label
      className={`pharma-shipping-option ${selected === value ? "selected" : ""
        }`}
    >

      <input
        type="radio"
        name="shipping"
        value={value}
        checked={selected === value}
        onChange={(e) => onChange(e.target.value)}
      />

      <Truck size={23} />

      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>

      <b>{price}</b>

    </label>

  );

}

function PaymentOption({
  value,
  selected,
  onChange,
  title,
  description,
  icon,
}) {

  return (

    <label
      className={`pharma-payment-option ${selected === value ? "selected" : ""
        }`}
    >

      <input
        type="radio"
        name="payment"
        value={value}
        checked={selected === value}
        onChange={(e) => onChange(e.target.value)}
      />

      {icon}

      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>

      {selected === value && (
        <CheckCircle2 className="pharma-payment-check" size={19} />
      )}

    </label>

  );

}

function OrderSummary({
  items,
  subtotal,
  savings,
  delivery,
  total,
}) {

  return (

    <aside className="pharma-checkout-summary">

      <h2>
        <ShoppingCart size={19} />
        Order Summary
      </h2>

      <div className="pharma-checkout-summary-count">
        {items.reduce(
          (sum, item) => sum + item.quantity,
          0
        )} items in your cart
      </div>

      <div className="pharma-checkout-items">

        {items.map((item) => (

          <div
            className="pharma-checkout-item"
            key={item.id}
          >

            <img src={item.image} alt={item.name} />

            <div>
              <strong>{item.name}</strong>
              <small>Qty: {item.quantity}</small>
            </div>

            <b>
              {formatINR(item.sellingPrice * item.quantity)}
            </b>

          </div>

        ))}

      </div>

      <div className="pharma-checkout-coupon">
        <span>🏷️</span>
        <span>Coupon discounts</span>
        <small>Coming soon</small>
      </div>

      <SummaryRow
        label="Subtotal"
        value={formatINR(subtotal)}
      />

      {savings > 0 && (
        <SummaryRow
          label="You save"
          value={`− ${formatINR(savings)}`}
        />
      )}

      <SummaryRow
        label="Delivery"
        value={delivery === 0 ? "FREE" : formatINR(delivery)}
      />

      <div className="pharma-checkout-grand-total">
        <span>Total</span>
        <strong>{formatINR(total)}</strong>
      </div>

      <p className="pharma-checkout-secure">
        <ShieldCheck size={15} />
        Secure shopping experience
      </p>

      <div className="pharma-checkout-trust">
        <Lock size={15} />
        Your information is protected.
      </div>

    </aside>

  );

}

function SummaryRow({ label, value }) {

  return (

    <div className="pharma-checkout-total-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>

  );

}

function ErrorMessage({ message }) {

  return (

    <div className="pharma-checkout-error" role="alert">
      <AlertCircle size={17} />
      <span>{message}</span>
    </div>

  );

}
