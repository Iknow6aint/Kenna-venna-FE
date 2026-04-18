"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Tag, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const suggestedProducts = products
    .filter((p) => !cart.items.some((item) => item.product.id === p.id))
    .slice(0, 4);

  const shippingThreshold = 150;
  const freeShippingRemaining = Math.max(0, shippingThreshold - cart.totalPrice);
  const shipping = cart.totalPrice >= shippingThreshold ? 0 : 12.99;
  const subtotal = cart.totalPrice;
  const total = subtotal + shipping;

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <nav className="flex items-center space-x-2 text-xs text-brand-gray mb-10">
            <Link href="/" className="hover:text-brand-black transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-black">Cart</span>
          </nav>

          <div className="text-center py-20">
            <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={32} className="text-brand-gold" />
            </div>
            <h1 className="font-serif text-3xl font-medium text-brand-black mb-3">
              Your bag is empty
            </h1>
            <p className="text-brand-gray text-sm mb-8">
              Add pieces you love and they will appear here.
            </p>
            <Link href="/shop" className="btn-primary inline-flex items-center space-x-2">
              <span>Start Shopping</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Suggested Products */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <p className="label-text mb-3">You Might Love</p>
              <h2 className="section-heading">Explore Our Collection</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {suggestedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs text-brand-gray mb-8">
          <Link href="/" className="hover:text-brand-black transition-colors">Home</Link>
          <span>/</span>
          <span className="text-brand-black">Cart</span>
        </nav>

        <h1 className="font-serif text-3xl md:text-4xl font-medium text-brand-black mb-2">
          Shopping Bag
        </h1>
        <p className="text-brand-gray text-sm mb-8">
          {cart.totalItems} {cart.totalItems === 1 ? "item" : "items"}
        </p>

        {/* Free Shipping Progress */}
        {freeShippingRemaining > 0 && (
          <div className="bg-brand-cream p-4 mb-8">
            <p className="text-sm text-brand-black mb-2">
              Spend <span className="font-medium text-brand-gold">${freeShippingRemaining.toFixed(2)}</span> more for free shipping
            </p>
            <div className="w-full bg-brand-cream-dark rounded-full h-1.5">
              <div
                className="bg-brand-gold h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (cart.totalPrice / shippingThreshold) * 100)}%` }}
              />
            </div>
          </div>
        )}
        {freeShippingRemaining === 0 && (
          <div className="bg-green-50 border border-green-200 p-4 mb-8 text-sm text-green-700">
            You qualify for free shipping!
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.items.map((item, index) => (
              <div key={`${item.product.id}-${item.size}-${item.color}-${index}`} className="flex gap-4 pb-6 border-b border-brand-border last:border-0">
                {/* Image */}
                <Link href={`/product/${item.product.id}`} className="relative w-24 h-32 md:w-32 md:h-40 shrink-0 bg-brand-cream overflow-hidden">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                    sizes="128px"
                  />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="label-text mb-1">{item.product.category}</p>
                      <Link
                        href={`/product/${item.product.id}`}
                        className="font-serif text-base md:text-lg font-medium text-brand-black hover:text-brand-gold transition-colors"
                      >
                        {item.product.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                      className="p-1 text-brand-gray hover:text-brand-black transition-colors shrink-0"
                      aria-label="Remove item"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 mb-4">
                    <span className="text-xs text-brand-gray">Size: <span className="text-brand-black">{item.size}</span></span>
                    <span className="text-xs text-brand-gray">Color: <span className="text-brand-black">{item.color}</span></span>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity */}
                    <div className="flex items-center border border-brand-border">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-brand-gray hover:text-brand-black transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-brand-gray hover:text-brand-black transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-medium text-brand-black">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-brand-gray">${item.product.price.toFixed(2)} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo Code */}
            <div className="pt-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray" />
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="input-field pl-9"
                  />
                </div>
                <button className="btn-outline px-6 py-3 whitespace-nowrap text-xs">
                  Apply
                </button>
              </div>
              <p className="text-xs text-brand-gray mt-2">
                Try <span className="font-medium text-brand-black">KENAVELLA10</span> for 10% off
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-brand-cream p-6 sticky top-24">
              <h2 className="font-serif text-xl font-medium text-brand-black mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-gray">Subtotal ({cart.totalItems} items)</span>
                  <span className="text-brand-black font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-gray">Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : "text-brand-black"}>
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-gray">Tax</span>
                  <span className="text-brand-gray text-xs">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-brand-cream-dark pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-medium text-brand-black">Estimated Total</span>
                  <span className="font-serif text-xl font-medium text-brand-black">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full btn-gold flex items-center justify-center space-x-2 py-4"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </Link>

              <div className="mt-4 text-center">
                <Link
                  href="/shop"
                  className="text-xs text-brand-gray hover:text-brand-black transition-colors inline-flex items-center space-x-1"
                >
                  <span>Continue Shopping</span>
                  <ChevronRight size={12} />
                </Link>
              </div>

              {/* Accepted Payment Methods */}
              <div className="mt-6 pt-4 border-t border-brand-cream-dark">
                <p className="text-xs text-brand-gray text-center mb-3">Secure Payment Methods</p>
                <div className="flex items-center justify-center space-x-3">
                  {["VISA", "MC", "AMEX", "PayPal"].map((method) => (
                    <div
                      key={method}
                      className="bg-white border border-brand-border px-2 py-1 text-xs font-medium text-brand-gray"
                    >
                      {method}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        {suggestedProducts.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-10">
              <p className="label-text mb-3">Complete Your Look</p>
              <h2 className="section-heading">You May Also Love</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {suggestedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
