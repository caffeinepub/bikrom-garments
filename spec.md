# Specification

## Summary
**Goal:** Build a responsive, multi-page premium catalog website for Bikrom Garments — a men's fashion retail store in Kolkata — with a dark/earthy luxury aesthetic, static product listings, and SEO optimization.

**Planned changes:**
- Set up React Router with 5 routes: Home (`/`), Shop (`/shop`), Contact Us (`/contact`), Refund Policy (`/refund-policy`), Privacy Policy (`/privacy-policy`)
- Build a sticky Header with the Bikrom Garments logo, brand name, tagline, and navigation links to all 5 pages
- Build a Footer with logo, brand info, full address, Facebook/Instagram/phone/email links, and Refund Policy & Privacy Policy links
- Build the Home page with: full-width hero banner with CTA, Featured Collections (4 category cards), Our Story brand section, and Shop by Category grid (12 categories)
- Build the Shop page with all 12 product categories (Shirts, Jeans, T-shirts, Cotton Trousers, Trackpants, Cargo Joggers, Blazer, Jackets, Hoodies, Sweatshirts, Shorts, Polo T-shirts), category filter tabs, and product cards showing image, name, price (₹499–₹2,999), and a "Contact to Order" button linking to `/contact`
- Build the Contact Us page with address, clickable phone/email links, social media icons, Google Maps link, and an inquiry form (Name, Phone, Email, Message)
- Build the Refund Policy page with comprehensive return/exchange policy text for an Indian garments retailer
- Build the Privacy Policy page with comprehensive privacy policy for an Indian e-commerce catalog site
- Apply a dark/earthy premium theme across all pages: deep charcoal/black backgrounds (`#1a1a1a`, `#111`), gold/champagne accents (`#c9a84c`, `#d4a847`), cream/off-white text (`#f5f0e8`), dark brown secondary backgrounds (`#2c1810`), serif headings, and sans-serif body text
- Embed SEO meta tags (title, description, keywords, Open Graph) in the HTML head covering all provided location and fashion keywords
- Serve all images (logo, hero banner, product placeholders, category banners) as static assets from `/assets/generated/`
