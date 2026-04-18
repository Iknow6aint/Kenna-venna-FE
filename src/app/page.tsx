import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Truck, RotateCcw, Shield, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/data";

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter((p) => p.badge === "New" || p.badge === "Bestseller").slice(0, 4);

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[560px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1600&q=85"
          alt="Kena Vella Hero"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl">
              <p className="label-text text-white/80 mb-4">New Collection 2026</p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-white leading-tight">
                Where Heritage
                <br />
                <em className="text-brand-gold">Meets Luxury</em>
              </h1>
              <p className="mt-6 text-white/80 text-base leading-relaxed max-w-sm">
                Discover curated pieces that celebrate African artistry and contemporary elegance.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/shop" className="btn-gold inline-flex items-center space-x-2">
                  <span>Shop The Collection</span>
                  <ArrowRight size={16} />
                </Link>
                <Link href="/shop?category=new" className="btn-outline border-white text-white hover:bg-white hover:text-brand-black inline-block">
                  New Arrivals
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Hero scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2">
          <div className="w-px h-12 bg-white/40 animate-pulse" />
          <span className="label-text text-white/60 text-[10px]">Scroll</span>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="bg-brand-cream border-y border-brand-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Truck, label: "Free Shipping", sub: "On orders over $150" },
              { icon: RotateCcw, label: "Easy Returns", sub: "30-day return policy" },
              { icon: Shield, label: "Secure Payment", sub: "100% protected checkout" },
              { icon: Star, label: "Authentic Pieces", sub: "Handcrafted & certified" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center space-y-1">
                <Icon size={20} className="text-brand-gold" />
                <p className="text-xs font-medium tracking-wide uppercase text-brand-black">{label}</p>
                <p className="text-xs text-brand-gray">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="label-text mb-3">Browse By Category</p>
          <h2 className="section-heading">Explore Our World</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${cat.name}`}
              className="group relative overflow-hidden aspect-square bg-brand-cream"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3 className="font-serif text-lg font-medium">{cat.name}</h3>
                <p className="text-xs text-white/70 mt-1">{cat.count} pieces</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-brand-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="label-text mb-3">Handpicked For You</p>
              <h2 className="section-heading">Featured Pieces</h2>
            </div>
            <Link
              href="/shop"
              className="hidden sm:flex items-center space-x-2 text-sm font-medium text-brand-black hover:text-brand-gold transition-colors group"
            >
              <span>View All</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Link href="/shop" className="btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND STORY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=800&q=80"
                alt="Our Story"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-6 bg-brand-gold text-white p-6 hidden md:block">
              <p className="font-serif text-3xl font-medium">12+</p>
              <p className="text-xs tracking-wider uppercase mt-1 text-white/80">Years of Craft</p>
            </div>
          </div>

          <div className="md:pl-8">
            <p className="label-text text-brand-gold mb-4">Our Story</p>
            <h2 className="section-heading mb-6">
              Rooted in Tradition,
              <br />
              <em>Refined for Today</em>
            </h2>
            <p className="text-brand-gray leading-relaxed mb-4">
              Kena Vella was born from a deep love for African artistry and a vision to share it with the world. Every piece in our collection is a dialogue between ancestral techniques and contemporary design.
            </p>
            <p className="text-brand-gray leading-relaxed mb-8">
              We partner directly with master artisans across West Africa, ensuring authentic craftsmanship, fair wages, and the preservation of techniques passed down through generations.
            </p>
            <Link href="#" className="btn-primary inline-flex items-center space-x-2">
              <span>Discover Our Mission</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="bg-brand-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="label-text text-brand-gold mb-3">Just Landed</p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-white">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?category=new"
              className="hidden sm:flex items-center space-x-2 text-sm font-medium text-brand-gold hover:text-white transition-colors group"
            >
              <span>See All New</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="label-text mb-3">What Our Customers Say</p>
          <h2 className="section-heading">Loved by Many</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Amara Osei",
              location: "London, UK",
              review: "The Adire Wrap Dress is absolutely stunning. The quality is exceptional and the colours are even more vibrant in person. I wore it to a wedding and received so many compliments.",
              rating: 5,
              image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80",
            },
            {
              name: "Chidinma Eze",
              location: "Lagos, Nigeria",
              review: "Kena Vella is truly in a class of its own. The Kente Blazer I ordered fits like it was made for me. The craftsmanship is impeccable — this brand honours our heritage beautifully.",
              rating: 5,
              image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=100&q=80",
            },
            {
              name: "Fatou Diallo",
              location: "Paris, France",
              review: "I have been buying from Kena Vella for three years now. Every season they surpass themselves. The packaging, the quality, the customer service — everything is perfect.",
              rating: 5,
              image: "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=100&q=80",
            },
          ].map((testimonial) => (
            <div key={testimonial.name} className="bg-brand-cream p-8">
              <div className="flex mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-gray text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonial.review}&rdquo;
              </p>
              <div className="flex items-center space-x-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="font-medium text-sm text-brand-black">{testimonial.name}</p>
                  <p className="text-xs text-brand-gray">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM / LOOKBOOK BANNER */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80"
          alt="Lookbook"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center text-center text-white px-4">
          <div>
            <p className="label-text text-white/70 mb-4">The Lookbook</p>
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">
              Style Stories
            </h2>
            <p className="text-white/70 mb-8 max-w-md mx-auto text-sm">
              Explore how our community wears Kena Vella. Tag us{" "}
              <span className="text-brand-gold">@kenavella</span> to be featured.
            </p>
            <a
              href="#"
              className="btn-outline border-white text-white hover:bg-white hover:text-brand-black inline-flex items-center space-x-2"
            >
              <span>View Lookbook</span>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
