"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link href={`/product/${product.id}`} className="group block">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-brand-cream aspect-[3/4]">
        <Image
          src={product.images[currentImage]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-medium tracking-wider uppercase px-2.5 py-1 ${
              product.badge === "Sale"
                ? "bg-red-600 text-white"
                : product.badge === "New"
                ? "bg-brand-black text-white"
                : "bg-brand-gold text-white"
            }`}
          >
            {product.badge === "Sale" && discount ? `-${discount}%` : product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
          aria-label="Add to wishlist"
        >
          <Heart
            size={16}
            className={isWishlisted ? "fill-red-500 text-red-500" : "text-brand-black"}
          />
        </button>

        {/* Image Dots (for multiple images) */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {product.images.map((_, i) => (
              <button
                key={i}
                onMouseEnter={(e) => {
                  e.preventDefault();
                  setCurrentImage(i);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  currentImage === i ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 text-xs font-medium tracking-widest uppercase transition-colors duration-200 flex items-center justify-center space-x-2 ${
              addedToCart
                ? "bg-green-600 text-white"
                : "bg-brand-black text-white hover:bg-brand-gold"
            }`}
          >
            <ShoppingBag size={14} />
            <span>{addedToCart ? "Added!" : "Quick Add"}</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3 px-1">
        <p className="label-text mb-1">{product.category}</p>
        <h3 className="font-serif text-base font-medium text-brand-black group-hover:text-brand-gold transition-colors duration-200 line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1 mt-1">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating)
                    ? "fill-brand-gold text-brand-gold"
                    : "text-brand-border fill-brand-border"
                }
              />
            ))}
          </div>
          <span className="text-xs text-brand-gray">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 mt-2">
          <span className="font-medium text-brand-black">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-brand-gray line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Color swatches */}
        {product.colors.length > 1 && (
          <div className="flex items-center space-x-1.5 mt-2">
            <span className="text-xs text-brand-gray">{product.colors.length} colors</span>
          </div>
        )}
      </div>
    </Link>
  );
}
