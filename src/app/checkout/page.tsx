"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronDown, Lock, CreditCard, Truck, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

type CheckoutStep = "information" | "shipping" | "payment";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  city: string;
  country: string;
  state: string;
  zip: string;
  phone: string;
  saveInfo: boolean;
  shippingMethod: "standard" | "express" | "overnight";
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
}

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: "information", label: "Information" },
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
];

const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard Shipping", time: "5-7 business days", price: 0, note: "Free on orders over $150" },
  { id: "express", label: "Express Shipping", time: "2-3 business days", price: 12.99 },
  { id: "overnight", label: "Overnight Delivery", time: "Next business day", price: 29.99 },
] as const;

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("information");
  const [isProcessing, setIsProcessing] = useState(false);

  const [form, setForm] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    country: "United Kingdom",
    state: "",
    zip: "",
    phone: "",
    saveInfo: false,
    shippingMethod: "standard",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const updateForm = (field: keyof FormData, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const selectedShipping = SHIPPING_OPTIONS.find((o) => o.id === form.shippingMethod)!;
  const shippingCost = cart.totalPrice >= 150 && form.shippingMethod === "standard"
    ? 0
    : selectedShipping.price;
  const subtotal = cart.totalPrice;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const stepIndex = STEPS.findIndex((s) => s.id === currentStep);

  const handleContinue = () => {
    if (currentStep === "information") setCurrentStep("shipping");
    else if (currentStep === "shipping") setCurrentStep("payment");
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    await new Promise((res) => setTimeout(res, 2000));
    clearCart();
    router.push("/order-confirmation");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Checkout Header */}
      <header className="border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-semibold text-brand-black">
            Kena Vella
          </Link>
          <div className="flex items-center space-x-1.5 text-xs text-brand-gray">
            <Lock size={12} className="text-brand-gold" />
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Step Progress */}
        <div className="flex items-center justify-center space-x-4 mb-10">
          {STEPS.map((step, i) => (
            <div key={step.id} className="flex items-center">
              <div className="flex items-center space-x-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                    i < stepIndex
                      ? "bg-green-600 text-white"
                      : i === stepIndex
                      ? "bg-brand-black text-white"
                      : "bg-brand-cream text-brand-gray"
                  }`}
                >
                  {i < stepIndex ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block ${
                    i === stepIndex ? "text-brand-black" : "text-brand-gray"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-12 sm:w-20 h-px mx-3 ${i < stepIndex ? "bg-green-600" : "bg-brand-border"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            {/* Information Step */}
            {currentStep === "information" && (
              <div>
                <h2 className="font-serif text-2xl font-medium text-brand-black mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4 mb-8">
                  <div>
                    <label className="label-text block mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <h2 className="font-serif text-2xl font-medium text-brand-black mb-6">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-text block mb-1.5">First Name</label>
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={(e) => updateForm("firstName", e.target.value)}
                        placeholder="First name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label-text block mb-1.5">Last Name</label>
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={(e) => updateForm("lastName", e.target.value)}
                        placeholder="Last name"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label-text block mb-1.5">Address</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => updateForm("address", e.target.value)}
                      placeholder="Street address"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="label-text block mb-1.5">Apartment, suite, etc. (optional)</label>
                    <input
                      type="text"
                      value={form.apartment}
                      onChange={(e) => updateForm("apartment", e.target.value)}
                      placeholder="Apt, suite, unit"
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-text block mb-1.5">City</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => updateForm("city", e.target.value)}
                        placeholder="City"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label-text block mb-1.5">Postal Code</label>
                      <input
                        type="text"
                        value={form.zip}
                        onChange={(e) => updateForm("zip", e.target.value)}
                        placeholder="Postal code"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label-text block mb-1.5">Country</label>
                    <div className="relative">
                      <select
                        value={form.country}
                        onChange={(e) => updateForm("country", e.target.value)}
                        className="input-field appearance-none pr-10 cursor-pointer"
                      >
                        {["United Kingdom", "Nigeria", "United States", "Ghana", "South Africa", "France", "Canada"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gray" />
                    </div>
                  </div>

                  <div>
                    <label className="label-text block mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      placeholder="+44 00 0000 0000"
                      className="input-field"
                    />
                  </div>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.saveInfo}
                      onChange={(e) => updateForm("saveInfo", e.target.checked)}
                      className="accent-brand-gold"
                    />
                    <span className="text-sm text-brand-gray">Save this information for next time</span>
                  </label>
                </div>

                <button
                  onClick={handleContinue}
                  className="btn-gold w-full mt-8 flex items-center justify-center space-x-2 py-4"
                >
                  <span>Continue to Shipping</span>
                </button>
              </div>
            )}

            {/* Shipping Step */}
            {currentStep === "shipping" && (
              <div>
                {/* Address Summary */}
                <div className="bg-brand-cream p-4 mb-8 flex items-start justify-between">
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-4">
                      <span className="label-text">Contact</span>
                      <span className="text-brand-black">{form.email || "—"}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="label-text">Ship to</span>
                      <span className="text-brand-black">
                        {[form.address, form.city, form.country].filter(Boolean).join(", ") || "—"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentStep("information")}
                    className="text-xs text-brand-gold hover:text-brand-gold-dark underline"
                  >
                    Edit
                  </button>
                </div>

                <h2 className="font-serif text-2xl font-medium text-brand-black mb-6">
                  Shipping Method
                </h2>

                <div className="space-y-3 mb-8">
                  {SHIPPING_OPTIONS.map((option) => {
                    const price = cart.totalPrice >= 150 && option.id === "standard" ? 0 : option.price;
                    return (
                      <label
                        key={option.id}
                        className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${
                          form.shippingMethod === option.id
                            ? "border-brand-black bg-brand-cream"
                            : "border-brand-border hover:border-brand-black/50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="shipping"
                            value={option.id}
                            checked={form.shippingMethod === option.id}
                            onChange={() => updateForm("shippingMethod", option.id)}
                            className="accent-brand-gold"
                          />
                          <div>
                            <div className="flex items-center space-x-2">
                              <Truck size={14} className="text-brand-gold" />
                              <span className="text-sm font-medium text-brand-black">{option.label}</span>
                            </div>
                            <p className="text-xs text-brand-gray mt-0.5">{option.time}</p>
                            {"note" in option && option.note && (
                              <p className="text-xs text-green-600 mt-0.5">{option.note}</p>
                            )}
                          </div>
                        </div>
                        <span className="text-sm font-medium text-brand-black">
                          {price === 0 ? "Free" : `$${price.toFixed(2)}`}
                        </span>
                      </label>
                    );
                  })}
                </div>

                <button
                  onClick={handleContinue}
                  className="btn-gold w-full flex items-center justify-center space-x-2 py-4"
                >
                  <span>Continue to Payment</span>
                </button>
                <button
                  onClick={() => setCurrentStep("information")}
                  className="w-full text-center text-sm text-brand-gray hover:text-brand-black transition-colors mt-4"
                >
                  ← Return to Information
                </button>
              </div>
            )}

            {/* Payment Step */}
            {currentStep === "payment" && (
              <div>
                <h2 className="font-serif text-2xl font-medium text-brand-black mb-6">
                  Payment Details
                </h2>

                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-brand-gray">All transactions are secure and encrypted.</p>
                  <Lock size={14} className="text-brand-gold" />
                </div>

                {/* Card Input */}
                <div className="border border-brand-border p-4 space-y-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="label-text">Card Information</label>
                    <div className="flex space-x-2">
                      {["VISA", "MC", "AMEX"].map((brand) => (
                        <span key={brand} className="text-xs border border-brand-border px-1.5 py-0.5 text-brand-gray">
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={form.cardNumber}
                      onChange={(e) => updateForm("cardNumber", e.target.value)}
                      placeholder="Card number"
                      maxLength={19}
                      className="input-field pr-10"
                    />
                    <CreditCard size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray" />
                  </div>
                  <input
                    type="text"
                    value={form.cardName}
                    onChange={(e) => updateForm("cardName", e.target.value)}
                    placeholder="Name on card"
                    className="input-field"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={form.expiry}
                      onChange={(e) => updateForm("expiry", e.target.value)}
                      placeholder="MM / YY"
                      maxLength={7}
                      className="input-field"
                    />
                    <input
                      type="text"
                      value={form.cvv}
                      onChange={(e) => updateForm("cvv", e.target.value)}
                      placeholder="CVV"
                      maxLength={4}
                      className="input-field"
                    />
                  </div>
                </div>

                {/* Billing address */}
                <div className="mb-8">
                  <label className="label-text block mb-3">Billing Address</label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="billing" defaultChecked className="accent-brand-gold" />
                    <span className="text-sm text-brand-black">Same as shipping address</span>
                  </label>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className={`btn-gold w-full flex items-center justify-center space-x-2 py-4 text-base ${
                    isProcessing ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Lock size={16} />
                      <span>Place Order — ${total.toFixed(2)}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setCurrentStep("shipping")}
                  className="w-full text-center text-sm text-brand-gray hover:text-brand-black transition-colors mt-4"
                >
                  ← Return to Shipping
                </button>

                <p className="text-xs text-brand-gray text-center mt-6">
                  By placing your order, you agree to our{" "}
                  <Link href="#" className="underline hover:text-brand-black">Terms of Service</Link>{" "}
                  and{" "}
                  <Link href="#" className="underline hover:text-brand-black">Privacy Policy</Link>.
                </p>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-brand-cream p-6 sticky top-8">
              <h3 className="font-serif text-xl font-medium text-brand-black mb-5">Order Summary</h3>

              {/* Items */}
              <div className="space-y-4 mb-6 max-h-72 overflow-y-auto pr-1">
                {cart.items.map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="relative w-14 h-18 shrink-0 bg-white overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-brand-black line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-brand-gray">{item.size} · {item.color}</p>
                    </div>
                    <p className="text-sm font-medium text-brand-black shrink-0">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-brand-cream-dark pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-gray">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-gray">Shipping</span>
                  <span>{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-gray">Tax (estimated)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-brand-cream-dark pt-4 mt-2">
                <div className="flex justify-between">
                  <span className="font-medium text-brand-black">Total</span>
                  <span className="font-serif text-2xl font-medium text-brand-black">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
