import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { MessageCircle, Filter } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  tag?: string;
}

const categories = [
  'All',
  'Shirts',
  'Jeans',
  'T-Shirts',
  'Cotton Trousers',
  'Trackpants',
  'Cargo Joggers',
  'Blazer',
  'Jackets',
  'Hoodies',
  'Sweatshirts',
  'Shorts',
  'Polo T-Shirts',
];

const products: Product[] = [
  // Shirts
  { id: 1, name: 'Classic Oxford Shirt', price: 899, originalPrice: 1199, image: '/assets/generated/product-shirt.dim_600x750.png', category: 'Shirts', tag: 'Bestseller' },
  { id: 2, name: 'Slim Fit Formal Shirt', price: 999, image: '/assets/generated/product-shirt.dim_600x750.png', category: 'Shirts' },
  { id: 3, name: 'Casual Linen Shirt', price: 799, originalPrice: 999, image: '/assets/generated/product-shirt.dim_600x750.png', category: 'Shirts', tag: 'Sale' },
  // Jeans
  { id: 4, name: 'Slim Fit Dark Jeans', price: 1299, image: '/assets/generated/product-jeans.dim_600x750.png', category: 'Jeans', tag: 'New' },
  { id: 5, name: 'Regular Fit Blue Denim', price: 1099, originalPrice: 1499, image: '/assets/generated/product-jeans.dim_600x750.png', category: 'Jeans' },
  { id: 6, name: 'Stretch Comfort Jeans', price: 1199, image: '/assets/generated/product-jeans.dim_600x750.png', category: 'Jeans' },
  // T-Shirts
  { id: 7, name: 'Premium Cotton T-Shirt', price: 499, image: '/assets/generated/product-tshirt.dim_600x750.png', category: 'T-Shirts', tag: 'Bestseller' },
  { id: 8, name: 'Graphic Print Tee', price: 599, originalPrice: 799, image: '/assets/generated/product-tshirt.dim_600x750.png', category: 'T-Shirts' },
  { id: 9, name: 'Oversized Drop Shoulder Tee', price: 649, image: '/assets/generated/product-tshirt.dim_600x750.png', category: 'T-Shirts', tag: 'Trending' },
  // Cotton Trousers
  { id: 10, name: 'Slim Chino Trousers', price: 999, image: '/assets/generated/product-trousers.dim_600x750.png', category: 'Cotton Trousers' },
  { id: 11, name: 'Formal Cotton Pants', price: 1099, originalPrice: 1399, image: '/assets/generated/product-trousers.dim_600x750.png', category: 'Cotton Trousers' },
  { id: 12, name: 'Relaxed Fit Trousers', price: 899, image: '/assets/generated/product-trousers.dim_600x750.png', category: 'Cotton Trousers' },
  // Trackpants
  { id: 13, name: 'Athletic Trackpants', price: 799, image: '/assets/generated/product-trackpants.dim_600x750.png', category: 'Trackpants', tag: 'New' },
  { id: 14, name: 'Fleece Jogger Pants', price: 899, originalPrice: 1099, image: '/assets/generated/product-trackpants.dim_600x750.png', category: 'Trackpants' },
  { id: 15, name: 'Dry-Fit Training Pants', price: 749, image: '/assets/generated/product-trackpants.dim_600x750.png', category: 'Trackpants' },
  // Cargo Joggers
  { id: 16, name: 'Utility Cargo Joggers', price: 1199, image: '/assets/generated/product-cargo.dim_600x750.png', category: 'Cargo Joggers', tag: 'Trending' },
  { id: 17, name: 'Multi-Pocket Cargo Pants', price: 1299, originalPrice: 1599, image: '/assets/generated/product-cargo.dim_600x750.png', category: 'Cargo Joggers' },
  { id: 18, name: 'Slim Cargo Joggers', price: 1099, image: '/assets/generated/product-cargo.dim_600x750.png', category: 'Cargo Joggers' },
  // Blazer
  { id: 19, name: 'Classic Charcoal Blazer', price: 2499, image: '/assets/generated/product-blazer.dim_600x750.png', category: 'Blazer', tag: 'Premium' },
  { id: 20, name: 'Slim Fit Navy Blazer', price: 2299, originalPrice: 2999, image: '/assets/generated/product-blazer.dim_600x750.png', category: 'Blazer' },
  { id: 21, name: 'Casual Linen Blazer', price: 1999, image: '/assets/generated/product-blazer.dim_600x750.png', category: 'Blazer' },
  // Jackets
  { id: 22, name: 'Leather Biker Jacket', price: 2999, image: '/assets/generated/product-jacket.dim_600x750.png', category: 'Jackets', tag: 'Premium' },
  { id: 23, name: 'Bomber Jacket', price: 1799, originalPrice: 2299, image: '/assets/generated/product-jacket.dim_600x750.png', category: 'Jackets' },
  { id: 24, name: 'Windbreaker Jacket', price: 1499, image: '/assets/generated/product-jacket.dim_600x750.png', category: 'Jackets' },
  // Hoodies
  { id: 25, name: 'Pullover Fleece Hoodie', price: 999, image: '/assets/generated/product-hoodie.dim_600x750.png', category: 'Hoodies', tag: 'Bestseller' },
  { id: 26, name: 'Zip-Up Hoodie', price: 1099, originalPrice: 1399, image: '/assets/generated/product-hoodie.dim_600x750.png', category: 'Hoodies' },
  { id: 27, name: 'Oversized Hoodie', price: 1199, image: '/assets/generated/product-hoodie.dim_600x750.png', category: 'Hoodies', tag: 'Trending' },
  // Sweatshirts
  { id: 28, name: 'Crew Neck Sweatshirt', price: 849, image: '/assets/generated/product-sweatshirt.dim_600x750.png', category: 'Sweatshirts' },
  { id: 29, name: 'Graphic Sweatshirt', price: 949, originalPrice: 1199, image: '/assets/generated/product-sweatshirt.dim_600x750.png', category: 'Sweatshirts' },
  { id: 30, name: 'Fleece Crewneck', price: 799, image: '/assets/generated/product-sweatshirt.dim_600x750.png', category: 'Sweatshirts' },
  // Shorts
  { id: 31, name: 'Casual Chino Shorts', price: 599, image: '/assets/generated/product-shorts.dim_600x750.png', category: 'Shorts' },
  { id: 32, name: 'Athletic Shorts', price: 499, originalPrice: 699, image: '/assets/generated/product-shorts.dim_600x750.png', category: 'Shorts' },
  { id: 33, name: 'Denim Shorts', price: 699, image: '/assets/generated/product-shorts.dim_600x750.png', category: 'Shorts' },
  // Polo T-Shirts
  { id: 34, name: 'Classic Polo T-Shirt', price: 699, image: '/assets/generated/product-polo.dim_600x750.png', category: 'Polo T-Shirts', tag: 'Bestseller' },
  { id: 35, name: 'Slim Fit Polo', price: 799, originalPrice: 999, image: '/assets/generated/product-polo.dim_600x750.png', category: 'Polo T-Shirts' },
  { id: 36, name: 'Pique Cotton Polo', price: 749, image: '/assets/generated/product-polo.dim_600x750.png', category: 'Polo T-Shirts' },
];

function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group bg-charcoal-card border border-charcoal-border/30 hover:border-gold/40 transition-all duration-300 overflow-hidden shadow-card hover:shadow-gold">
      <div className="relative overflow-hidden aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-gold text-charcoal text-[10px] font-sans font-bold tracking-widest uppercase px-2 py-1">
            {product.tag}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 bg-charcoal/90 text-gold text-[10px] font-sans font-bold tracking-wide px-2 py-1 border border-gold/30">
            -{discount}%
          </span>
        )}
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-300" />
      </div>
      <div className="p-4">
        <h3 className="font-sans text-sm font-semibold text-cream tracking-wide mb-2 leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-gold font-sans font-bold text-base">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && (
            <span className="text-cream-muted font-sans text-xs line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <Link
          to="/contact"
          className="flex items-center justify-center gap-2 w-full bg-charcoal border border-gold/50 text-gold hover:bg-gold hover:text-charcoal text-xs font-sans font-semibold tracking-widest uppercase py-2.5 transition-all duration-300"
        >
          <MessageCircle size={13} />
          Contact to Order
        </Link>
      </div>
    </div>
  );
}

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showFilter, setShowFilter] = useState(false);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-charcoal min-h-screen pt-24">
      {/* Page Header */}
      <div className="bg-charcoal-light border-b border-charcoal-border/40 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Our Collection</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-4">
            Shop All Products
          </h1>
          <div className="h-px w-16 bg-gold mx-auto mb-4" />
          <p className="text-cream-muted font-sans text-sm max-w-xl mx-auto">
            Explore our premium collection of men's fashion. Contact us to place your order.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-cream-muted text-sm font-sans">
              Showing <span className="text-gold font-semibold">{filtered.length}</span> products
            </p>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 text-cream-muted hover:text-gold text-xs font-sans tracking-widest uppercase transition-colors md:hidden"
            >
              <Filter size={14} />
              Filter
            </button>
          </div>

          {/* Desktop filter tabs */}
          <div className="hidden md:flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-sans tracking-widest uppercase px-4 py-2 border transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gold text-charcoal border-gold font-semibold'
                    : 'border-charcoal-border text-cream-muted hover:border-gold hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile filter dropdown */}
          {showFilter && (
            <div className="md:hidden flex flex-wrap gap-2 mt-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setShowFilter(false); }}
                  className={`text-xs font-sans tracking-widest uppercase px-3 py-2 border transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-gold text-charcoal border-gold font-semibold'
                      : 'border-charcoal-border text-cream-muted hover:border-gold hover:text-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center bg-charcoal-light border border-charcoal-border/40 p-10">
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Order Now</p>
          <h2 className="font-serif text-2xl md:text-3xl text-cream font-bold mb-3">
            Like What You See?
          </h2>
          <p className="text-cream-muted font-sans text-sm mb-6 max-w-md mx-auto">
            Contact us to place your order. We'll help you find the perfect fit and style.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gold text-charcoal font-sans font-semibold text-sm tracking-widest uppercase px-8 py-4 hover:bg-gold-light transition-all duration-300"
          >
            <MessageCircle size={16} />
            Contact to Order
          </Link>
        </div>
      </div>
    </div>
  );
}
