"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, ChevronDown, Grid2x2, LayoutList } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import { Suspense } from "react";

const CATEGORIES = ["All", "Dresses", "Tops", "Bottoms", "Sets", "Accessories"];
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [isGridView, setIsGridView] = useState(true);

  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = result.filter((p) => p.badge === "New").concat(result.filter((p) => p.badge !== "New"));
        break;
      default:
        break;
    }

    return result;
  }, [selectedCategory, sortBy, priceRange]);

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-brand-cream border-b border-brand-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center space-x-2 text-xs text-brand-gray mb-4">
            <a href="/" className="hover:text-brand-black transition-colors">Home</a>
            <span>/</span>
            <span className="text-brand-black">Shop</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h1 className="section-heading">
                {selectedCategory === "All" ? "All Pieces" : selectedCategory}
              </h1>
              <p className="text-brand-gray text-sm mt-1">
                {filteredAndSorted.length} {filteredAndSorted.length === 1 ? "piece" : "pieces"} found
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Tabs */}
        <div className="flex items-center overflow-x-auto gap-2 pb-2 mb-6 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 text-xs font-medium tracking-widest uppercase transition-all duration-200 shrink-0 ${
                selectedCategory === cat
                  ? "bg-brand-black text-white"
                  : "border border-brand-border text-brand-gray hover:border-brand-black hover:text-brand-black"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between border-y border-brand-border py-3 mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-sm font-medium text-brand-black hover:text-brand-gold transition-colors"
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
            {showFilters && <X size={14} />}
          </button>

          <div className="flex items-center space-x-4">
            {/* View Toggle */}
            <div className="hidden sm:flex items-center border border-brand-border">
              <button
                onClick={() => setIsGridView(true)}
                className={`p-2 ${isGridView ? "bg-brand-black text-white" : "text-brand-gray hover:text-brand-black"}`}
              >
                <Grid2x2 size={16} />
              </button>
              <button
                onClick={() => setIsGridView(false)}
                className={`p-2 ${!isGridView ? "bg-brand-black text-white" : "text-brand-gray hover:text-brand-black"}`}
              >
                <LayoutList size={16} />
              </button>
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 text-xs font-medium border border-brand-border focus:outline-none focus:border-brand-black bg-white cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={12}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-gray"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <aside className="w-56 shrink-0">
              <div className="space-y-8">
                {/* Price Filter */}
                <div>
                  <h3 className="text-xs font-medium tracking-widest uppercase text-brand-black mb-4">
                    Price Range
                  </h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min={0}
                      max={500}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                      className="w-full accent-brand-gold"
                    />
                    <div className="flex justify-between text-xs text-brand-gray">
                      <span>$0</span>
                      <span className="font-medium text-brand-black">${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Badge Filter */}
                <div>
                  <h3 className="text-xs font-medium tracking-widest uppercase text-brand-black mb-4">
                    Collection
                  </h3>
                  <div className="space-y-2">
                    {["All", "New", "Sale", "Bestseller"].map((badge) => (
                      <label key={badge} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="accent-brand-gold" defaultChecked={badge === "All"} />
                        <span className="text-sm text-brand-gray">{badge}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSortBy("featured");
                    setPriceRange([0, 500]);
                  }}
                  className="text-xs text-brand-gray underline hover:text-brand-black transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            </aside>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {filteredAndSorted.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-serif text-2xl text-brand-black mb-3">No pieces found</p>
                <p className="text-brand-gray text-sm mb-6">Try adjusting your filters</p>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setPriceRange([0, 500]);
                  }}
                  className="btn-outline"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  isGridView
                    ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                    : "grid grid-cols-1 gap-4"
                }
              >
                {filteredAndSorted.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-brand-gray">Loading...</p></div>}>
      <ShopContent />
    </Suspense>
  );
}
