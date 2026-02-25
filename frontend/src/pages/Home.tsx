import { Link } from '@tanstack/react-router';
import { ArrowRight, Star, Truck, Shield, RefreshCw } from 'lucide-react';

const featuredCollections = [
  {
    title: 'Formal Shirts',
    subtitle: 'Elegance Redefined',
    image: '/assets/generated/category-shirts.dim_800x500.png',
    category: 'Shirts',
  },
  {
    title: 'Outerwear',
    subtitle: 'Blazers & Jackets',
    image: '/assets/generated/product-blazer.dim_600x750.png',
    category: 'Blazer',
  },
  {
    title: 'Casual Wear',
    subtitle: 'Hoodies & Sweatshirts',
    image: '/assets/generated/product-hoodie.dim_600x750.png',
    category: 'Hoodies',
  },
  {
    title: 'Bottoms',
    subtitle: 'Jeans & Trousers',
    image: '/assets/generated/product-jeans.dim_600x750.png',
    category: 'Jeans',
  },
];

const allCategories = [
  { name: 'Shirts', image: '/assets/generated/product-shirt.dim_600x750.png' },
  { name: 'Jeans', image: '/assets/generated/product-jeans.dim_600x750.png' },
  { name: 'T-Shirts', image: '/assets/generated/product-tshirt.dim_600x750.png' },
  { name: 'Cotton Trousers', image: '/assets/generated/product-trousers.dim_600x750.png' },
  { name: 'Trackpants', image: '/assets/generated/product-trackpants.dim_600x750.png' },
  { name: 'Cargo Joggers', image: '/assets/generated/product-cargo.dim_600x750.png' },
  { name: 'Blazer', image: '/assets/generated/product-blazer.dim_600x750.png' },
  { name: 'Jackets', image: '/assets/generated/product-jacket.dim_600x750.png' },
  { name: 'Hoodies', image: '/assets/generated/product-hoodie.dim_600x750.png' },
  { name: 'Sweatshirts', image: '/assets/generated/product-sweatshirt.dim_600x750.png' },
  { name: 'Shorts', image: '/assets/generated/product-shorts.dim_600x750.png' },
  { name: 'Polo T-Shirts', image: '/assets/generated/product-polo.dim_600x750.png' },
];

const features = [
  { icon: <Truck size={22} />, title: 'Quality Assured', desc: 'Premium fabrics & craftsmanship' },
  { icon: <Shield size={22} />, title: 'Trusted Brand', desc: 'Serving Sonarpur since years' },
  { icon: <RefreshCw size={22} />, title: 'Easy Returns', desc: '7-day hassle-free returns' },
  { icon: <Star size={22} />, title: 'Best Prices', desc: 'Competitive pricing always' },
];

export default function Home() {
  return (
    <div className="bg-charcoal">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner.dim_1920x900.png"
            alt="Bikrom Garments Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-transparent to-charcoal/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-24">
          <div className="mb-6 flex justify-center">
            <span className="text-gold text-xs tracking-[0.4em] uppercase font-sans border border-gold/40 px-4 py-1.5">
              Premium Men's Fashion
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-4 leading-none tracking-tight">
            BIKROM
          </h1>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-gold mb-6 tracking-[0.15em] uppercase">
            Garments
          </h2>
          <div className="h-px w-24 bg-gold mx-auto mb-6" />
          <p className="text-cream-dim text-base md:text-lg font-sans tracking-widest uppercase mb-10 font-light">
            Where Your Fashion Becomes a Trend
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gold text-charcoal font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold-light transition-all duration-300 shadow-gold"
            >
              Explore Collection
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-gold text-gold font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold hover:text-charcoal transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-charcoal-light border-y border-charcoal-border/40">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="flex items-center gap-3 group">
                <div className="text-gold group-hover:scale-110 transition-transform duration-200">
                  {f.icon}
                </div>
                <div>
                  <p className="text-cream text-sm font-sans font-semibold tracking-wide">{f.title}</p>
                  <p className="text-cream-muted text-xs font-sans">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Curated For You</p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-4">
              Featured Collections
            </h2>
            <div className="h-px w-16 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredCollections.map((col) => (
              <Link
                key={col.title}
                to="/shop"
                className="group relative overflow-hidden block aspect-[3/4] bg-charcoal-card"
              >
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-gold text-xs tracking-[0.2em] uppercase font-sans mb-1">{col.subtitle}</p>
                  <h3 className="font-serif text-xl text-cream font-semibold">{col.title}</h3>
                  <div className="flex items-center gap-2 mt-2 text-gold text-xs font-sans tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Shop Now <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 bg-charcoal-light">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-4">Our Heritage</p>
              <h2 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-6 leading-tight">
                The Story of<br />
                <span className="text-gold italic">Bikrom Garments</span>
              </h2>
              <div className="h-px w-16 bg-gold mb-8" />
              <p className="text-cream-muted font-sans text-base leading-relaxed mb-5">
                Nestled in the heart of Sonarpur Bazar, Bikrom Garments has been a trusted name in premium men's fashion in Kolkata. We believe that every man deserves to look his best — whether it's a formal occasion, a casual outing, or an active day.
              </p>
              <p className="text-cream-muted font-sans text-base leading-relaxed mb-8">
                From crisp formal shirts and tailored blazers to comfortable hoodies and stylish cargo joggers, our curated collection spans every facet of the modern man's wardrobe. We source quality fabrics and offer competitive pricing, making premium fashion accessible to all.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-gold text-gold font-sans font-semibold text-sm tracking-widest uppercase px-6 py-3 hover:bg-gold hover:text-charcoal transition-all duration-300"
              >
                Explore Our Range
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/assets/generated/product-blazer.dim_600x750.png"
                  alt="Bikrom Garments Story"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-gold/30" />
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-gold/30" />
              <div className="absolute bottom-6 right-6 bg-charcoal/90 border border-gold/40 p-4 backdrop-blur-sm">
                <p className="font-serif text-2xl text-gold font-bold">12+</p>
                <p className="text-cream-muted text-xs font-sans tracking-widest uppercase">Categories</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Browse All</p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-4">
              Shop by Category
            </h2>
            <div className="h-px w-16 bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {allCategories.map((cat) => (
              <Link
                key={cat.name}
                to="/shop"
                className="group relative overflow-hidden bg-charcoal-card aspect-square flex flex-col items-center justify-end"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                <div className="relative z-10 p-3 text-center w-full">
                  <p className="text-cream text-xs font-sans font-semibold tracking-widest uppercase leading-tight">
                    {cat.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-gold text-charcoal font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold-light transition-all duration-300"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 bg-charcoal-light border-y border-charcoal-border/40">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-4">Get In Touch</p>
          <h2 className="font-serif text-3xl md:text-4xl text-cream font-bold mb-4">
            Ready to Elevate Your Style?
          </h2>
          <p className="text-cream-muted font-sans text-base mb-8 leading-relaxed">
            Visit us at Sonarpur Bazar or contact us to place your order. We're here to help you find the perfect outfit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold text-charcoal font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold-light transition-all duration-300"
            >
              Contact to Order
              <ArrowRight size={16} />
            </Link>
            <a
              href="tel:+917980363499"
              className="inline-flex items-center justify-center gap-2 border border-gold text-gold font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold hover:text-charcoal transition-all duration-300"
            >
              Call Now: +91-7980363499
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
