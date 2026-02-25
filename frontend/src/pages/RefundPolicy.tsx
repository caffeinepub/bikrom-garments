import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

export default function RefundPolicy() {
  return (
    <div className="bg-charcoal min-h-screen pt-24">
      {/* Page Header */}
      <div className="bg-charcoal-light border-b border-charcoal-border/40 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Policies</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-4">Refund Policy</h1>
          <div className="h-px w-16 bg-gold mx-auto mb-4" />
          <p className="text-cream-muted font-sans text-sm">Last updated: January 2025</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gold text-xs font-sans tracking-widest uppercase mb-10 hover:text-gold-light transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>

        <div className="space-y-10 text-cream-muted font-sans text-sm leading-relaxed">

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              1. Overview
            </h2>
            <p>
              At Bikrom Garments, we take pride in the quality of our products and want you to be completely satisfied with your purchase. If for any reason you are not satisfied, we offer a straightforward return and exchange policy as outlined below.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              2. Return Window
            </h2>
            <p className="mb-3">
              We accept returns within <span className="text-gold font-semibold">7 days</span> from the date of purchase. To be eligible for a return, the item must be:
            </p>
            <ul className="list-none space-y-2 pl-4">
              {[
                'Unused and in the same condition as received',
                'With original tags and labels intact',
                'In its original packaging',
                'Accompanied by the original purchase receipt or proof of purchase',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gold mt-1">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              3. Non-Returnable Items
            </h2>
            <p className="mb-3">The following items cannot be returned or exchanged:</p>
            <ul className="list-none space-y-2 pl-4">
              {[
                'Items that have been worn, washed, or altered',
                'Items without original tags or packaging',
                'Sale or discounted items (unless defective)',
                'Innerwear and undergarments (for hygiene reasons)',
                'Items damaged due to misuse or negligence',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gold mt-1">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              4. Exchange Policy
            </h2>
            <p className="mb-3">
              We offer exchanges for size or color within <span className="text-gold font-semibold">7 days</span> of purchase, subject to availability. If the desired size or color is not available, we will offer a store credit or refund.
            </p>
            <p>
              Exchanges are subject to the same conditions as returns — the item must be unused, with original tags, and in original packaging.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              5. Defective or Damaged Items
            </h2>
            <p>
              If you receive a defective or damaged item, please contact us within <span className="text-gold font-semibold">48 hours</span> of receiving the product. We will arrange for a replacement or full refund at no additional cost to you. Please retain the original packaging and take photographs of the defect for our records.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              6. Refund Process
            </h2>
            <p className="mb-3">
              Once your return is received and inspected, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed within <span className="text-gold font-semibold">5–7 business days</span> via the original payment method or as store credit.
            </p>
            <p>
              For cash purchases, refunds will be made in cash at our store. For online/UPI payments, refunds will be credited to the original payment source.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              7. How to Initiate a Return
            </h2>
            <p className="mb-4">
              To initiate a return or exchange, please contact us through any of the following methods:
            </p>
            <div className="bg-charcoal-card border border-charcoal-border/40 p-5 space-y-3">
              <p className="flex items-center gap-2">
                <span className="text-gold">📞</span>
                <a href="tel:+917980363499" className="text-gold hover:text-gold-light transition-colors">
                  +91-7980363499
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-gold">✉️</span>
                <a href="mailto:bikromdey@gmail.com" className="text-gold hover:text-gold-light transition-colors">
                  bikromdey@gmail.com
                </a>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-gold">📍</span>
                <span>Sonarpur Bazar, Hazari Market 1st Floor, Near New Vishal Garments, Kolkata - 700150</span>
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              8. Shipping Costs for Returns
            </h2>
            <p>
              Customers are responsible for return shipping costs unless the item is defective or we made an error in the order. We recommend visiting our store in person for returns and exchanges to avoid shipping costs and for faster processing.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              9. Contact Us
            </h2>
            <p>
              If you have any questions about our Refund Policy, please{' '}
              <Link to="/contact" className="text-gold hover:text-gold-light transition-colors">
                contact us
              </Link>{' '}
              and we'll be happy to assist you.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
