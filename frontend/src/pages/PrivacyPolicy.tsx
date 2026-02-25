import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-charcoal min-h-screen pt-24">
      {/* Page Header */}
      <div className="bg-charcoal-light border-b border-charcoal-border/40 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Legal</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-4">Privacy Policy</h1>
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
              1. Introduction
            </h2>
            <p>
              Bikrom Garments ("we," "our," or "us") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or interact with us. Please read this policy carefully.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              2. Information We Collect
            </h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <div className="space-y-4">
              <div>
                <p className="text-cream font-semibold mb-1">Personal Information</p>
                <p>Name, phone number, email address, and postal address when you contact us or place an order.</p>
              </div>
              <div>
                <p className="text-cream font-semibold mb-1">Usage Data</p>
                <p>Information about how you use our website, including pages visited, time spent, and browser type.</p>
              </div>
              <div>
                <p className="text-cream font-semibold mb-1">Communication Data</p>
                <p>Messages, inquiries, and feedback you send us via email, phone, or our contact form.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              3. How We Use Your Information
            </h2>
            <p className="mb-3">We use the information we collect to:</p>
            <ul className="list-none space-y-2 pl-4">
              {[
                'Process and fulfill your orders',
                'Respond to your inquiries and provide customer support',
                'Send you order confirmations and updates',
                'Improve our website and services',
                'Comply with legal obligations',
                'Send promotional communications (only with your consent)',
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
              4. Sharing Your Information
            </h2>
            <p className="mb-3">
              We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
            </p>
            <ul className="list-none space-y-2 pl-4">
              {[
                'With service providers who assist us in operating our business (e.g., delivery partners)',
                'When required by law or to comply with legal processes',
                'To protect the rights, property, or safety of Bikrom Garments, our customers, or others',
                'With your explicit consent',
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
              5. Cookies and Tracking Technologies
            </h2>
            <p className="mb-3">
              Our website may use cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device. We use cookies to:
            </p>
            <ul className="list-none space-y-2 pl-4">
              {[
                'Remember your preferences and settings',
                'Analyze website traffic and usage patterns',
                'Improve website functionality',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gold mt-1">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3">
              You can control cookies through your browser settings. Disabling cookies may affect some features of our website.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              6. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              7. Third-Party Links
            </h2>
            <p>
              Our website may contain links to third-party websites (such as Facebook and Instagram). We are not responsible for the privacy practices of these websites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              8. Your Rights
            </h2>
            <p className="mb-3">Under applicable Indian data protection laws, you have the right to:</p>
            <ul className="list-none space-y-2 pl-4">
              {[
                'Access the personal information we hold about you',
                'Request correction of inaccurate information',
                'Request deletion of your personal information',
                'Withdraw consent for marketing communications at any time',
                'Lodge a complaint with the relevant data protection authority',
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
              9. Children's Privacy
            </h2>
            <p>
              Our website is not directed to children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              10. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page with an updated date. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-cream font-semibold mb-4 pb-2 border-b border-charcoal-border/40">
              11. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:
            </p>
            <div className="bg-charcoal-card border border-charcoal-border/40 p-5 space-y-3">
              <p className="text-cream font-semibold font-serif">Bikrom Garments</p>
              <p className="flex items-start gap-2">
                <span className="text-gold">📍</span>
                <span>Sonarpur Bazar, Hazari Market 1st Floor, Near New Vishal Garments, Kolkata - 700150</span>
              </p>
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
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
