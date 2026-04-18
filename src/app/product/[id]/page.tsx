"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  Star,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  Shield,
  ChevronDown,
  ChevronUp,
  Share2,
} from "lucide-react";
import { getProductById, products } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);

  if (!product) notFound();

  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>("description");

  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const toggleSection = (section: string) =>
    setExpandedSection(expandedSection === section ? null : section);

  const accordionSections = [
    {
      id: "description",
      label: "Description",
      content: product.longDescription,
    },
    {
      id: "material",
      label: "Material & Care",
      content: `Material: ${product.material}\n\nCare Instructions:\n${product.careInstructions.map((i) => `• ${i}`).join("\n")}`,
    },
    {
      id: "shipping",
      label: "Shipping & Returns",
      content:
        "Free standard shipping on all orders over $150. Express shipping available at checkout.\n\nReturns accepted within 30 days of delivery. Items must be unworn and in original packaging.\n\nPlease note: sale items are final sale and cannot be returned.",
    },
    {
      id: "sizing",
      label: "Size Guide",
      content:
        "Our pieces are cut with a true-to-size fit. If you are between sizes, we recommend sizing up for a more relaxed silhouette.\n\nXS: UK 6-8 / US 2-4\nS: UK 8-10 / US 4-6\nM: UK 10-12 / US 6-8\nL: UK 12-14 / US 8-10\nXL: UK 14-16 / US 10-12",
    },
  ];

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center space-x-2 text-xs text-brand-gray">
          <Link href="/" className="hover:text-brand-black transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-brand-black transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-brand-black transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-brand-black line-clamp-1">{product.name}</span>
        </nav>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/5] bg-brand-cream overflow-hidden">
              <Image
                src={product.images[selectedImage]}
                alt={`${product.name} - image ${selectedImage + 1}`}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {product.badge && (
                <span
                  className={`absolute top-4 left-4 text-xs font-medium tracking-wider uppercase px-3 py-1.5 ${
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
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative aspect-square overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? "border-brand-black" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="md:pt-4">
            {/* Category & Rating */}
            <div className="flex items-center justify-between mb-3">
              <p className="label-text">{product.category}</p>
              <button className="p-2 text-brand-gray hover:text-brand-black transition-colors" aria-label="Share">
                <Share2 size={18} />
              </button>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-medium text-brand-black mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-5">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-brand-gold text-brand-gold"
                        : "fill-brand-border text-brand-border"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-brand-gray">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-3 mb-6">
              <span className="font-serif text-2xl font-medium text-brand-black">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-brand-gray line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-sm font-medium text-red-600">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="text-brand-gray text-sm leading-relaxed mb-8">{product.description}</p>

            {/* Color Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium tracking-widest uppercase text-brand-black">
                  Color
                </p>
                <span className="text-sm text-brand-gray">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 text-xs border transition-all duration-200 ${
                      selectedColor === color
                        ? "border-brand-black bg-brand-black text-white"
                        : "border-brand-border text-brand-gray hover:border-brand-black hover:text-brand-black"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-medium tracking-widest uppercase text-brand-black">
                  Size
                </p>
                <button className="text-xs text-brand-gray underline hover:text-brand-black transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 text-xs font-medium border transition-all duration-200 ${
                      selectedSize === size
                        ? "border-brand-black bg-brand-black text-white"
                        : "border-brand-border text-brand-gray hover:border-brand-black hover:text-brand-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-stretch gap-3 mb-4">
              {/* Quantity */}
              <div className="flex items-center border border-brand-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center text-brand-gray hover:text-brand-black transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-full flex items-center justify-center text-brand-gray hover:text-brand-black transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium tracking-widest uppercase transition-all duration-300 ${
                  addedToCart
                    ? "bg-green-600 text-white"
                    : "bg-brand-black text-white hover:bg-brand-gold"
                }`}
              >
                <ShoppingBag size={16} />
                <span>{addedToCart ? "Added to Bag!" : "Add to Bag"}</span>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="w-12 border border-brand-border flex items-center justify-center text-brand-gray hover:text-brand-black hover:border-brand-black transition-colors"
                aria-label="Wishlist"
              >
                <Heart
                  size={18}
                  className={isWishlisted ? "fill-red-500 text-red-500" : ""}
                />
              </button>
            </div>

            {/* Buy Now */}
            <Link
              href="/checkout"
              onClick={handleAddToCart}
              className="btn-gold w-full flex items-center justify-center space-x-2 mb-8"
            >
              <span>Buy Now</span>
            </Link>

            {/* Trust Badges */}
            <div className="border-y border-brand-border py-4 space-y-3">
              {[
                { icon: Truck, text: "Free shipping on orders over $150" },
                { icon: RotateCcw, text: "Free returns within 30 days" },
                { icon: Shield, text: "Secure checkout & payment" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center space-x-3 text-sm text-brand-gray">
                  <Icon size={15} className="text-brand-gold shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Accordion Sections */}
            <div className="mt-6 space-y-1">
              {accordionSections.map((section) => (
                <div key={section.id} className="border-b border-brand-border">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between py-4 text-sm font-medium text-brand-black hover:text-brand-gold transition-colors"
                  >
                    <span className="tracking-wide">{section.label}</span>
                    {expandedSection === section.id ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>
                  {expandedSection === section.id && (
                    <div className="pb-4 text-sm text-brand-gray leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-brand-cream py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="label-text mb-3">You May Also Love</p>
              <h2 className="section-heading">Related Pieces</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
