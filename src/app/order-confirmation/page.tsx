import Link from "next/link";
import { CheckCircle2, Package, Truck, Mail, ArrowRight } from "lucide-react";

export default function OrderConfirmationPage() {
  const orderNumber = `KV-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="min-h-screen bg-white">
      {/* Minimal Header */}
      <header className="border-b border-brand-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="font-serif text-2xl font-semibold text-brand-black">
            Kena Vella
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Icon & Heading */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <p className="label-text text-brand-gold mb-3">Thank You!</p>
          <h1 className="font-serif text-4xl font-medium text-brand-black mb-3">
            Order Confirmed
          </h1>
          <p className="text-brand-gray">
            Your order has been placed successfully. We&apos;re already preparing your pieces.
          </p>
        </div>

        {/* Order Info Card */}
        <div className="bg-brand-cream p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 pb-6 border-b border-brand-cream-dark">
            <div>
              <p className="label-text mb-1">Order Number</p>
              <p className="font-serif text-xl font-medium text-brand-black">{orderNumber}</p>
            </div>
            <div className="text-sm text-brand-gray sm:text-right">
              <p className="font-medium text-brand-black mb-1">Estimated Delivery</p>
              <p>5-7 business days</p>
              <p className="text-xs mt-0.5">Standard Shipping</p>
            </div>
          </div>

          {/* Order Timeline */}
          <div className="space-y-4">
            {[
              {
                icon: CheckCircle2,
                label: "Order Placed",
                description: "Your order has been received",
                done: true,
              },
              {
                icon: Package,
                label: "Being Prepared",
                description: "Your items are being carefully packaged",
                done: false,
                active: true,
              },
              {
                icon: Truck,
                label: "Shipped",
                description: "Your order is on its way",
                done: false,
              },
              {
                icon: CheckCircle2,
                label: "Delivered",
                description: "Enjoy your Kena Vella pieces",
                done: false,
              },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="flex items-start space-x-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      step.done
                        ? "bg-green-600 text-white"
                        : step.active
                        ? "bg-brand-gold text-white"
                        : "bg-white border border-brand-border text-brand-gray"
                    }`}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="pt-1">
                    <p className={`text-sm font-medium ${step.done || step.active ? "text-brand-black" : "text-brand-gray"}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-brand-gray mt-0.5">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Email Notice */}
        <div className="flex items-start space-x-4 bg-blue-50 border border-blue-100 p-4 mb-8">
          <Mail size={18} className="text-blue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-800">Confirmation Email Sent</p>
            <p className="text-xs text-blue-600 mt-0.5">
              We&apos;ve sent your order details and tracking information to your email address. Please check your inbox.
            </p>
          </div>
        </div>

        {/* Order Details Summary */}
        <div className="border border-brand-border p-6 mb-8">
          <h3 className="font-serif text-lg font-medium text-brand-black mb-4">
            What happens next?
          </h3>
          <div className="space-y-3 text-sm text-brand-gray">
            <p>
              <span className="font-medium text-brand-black">1. Preparation (1-2 days):</span>{" "}
              Our team will carefully inspect and package your items to ensure they arrive in perfect condition.
            </p>
            <p>
              <span className="font-medium text-brand-black">2. Shipping (3-5 days):</span>{" "}
              Your order will be dispatched with a tracking number sent to your email.
            </p>
            <p>
              <span className="font-medium text-brand-black">3. Delivery:</span>{" "}
              Expect your pieces within 5-7 business days. Signature may be required.
            </p>
          </div>
        </div>

        {/* Need Help */}
        <div className="text-center mb-10">
          <p className="text-sm text-brand-gray mb-2">
            Questions about your order?
          </p>
          <Link
            href="#"
            className="text-sm font-medium text-brand-black underline hover:text-brand-gold transition-colors"
          >
            Contact our Customer Care team
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/shop"
            className="btn-gold flex-1 flex items-center justify-center space-x-2"
          >
            <span>Continue Shopping</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            href="#"
            className="btn-outline flex-1 flex items-center justify-center"
          >
            Track My Order
          </Link>
        </div>

        {/* Brand Message */}
        <div className="mt-16 text-center border-t border-brand-border pt-10">
          <p className="font-serif text-2xl font-medium text-brand-black mb-2">
            Thank you for choosing Kena Vella.
          </p>
          <p className="text-brand-gray text-sm">
            You are now part of a community that celebrates African heritage through contemporary luxury.
          </p>
          <div className="flex items-center justify-center space-x-6 mt-6">
            {["Instagram", "Facebook", "TikTok"].map((platform) => (
              <a
                key={platform}
                href="#"
                className="text-xs text-brand-gray hover:text-brand-gold transition-colors"
              >
                @kenavella
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
