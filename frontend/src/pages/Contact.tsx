import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { SiFacebook, SiInstagram } from 'react-icons/si';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Compose mailto link with form data
    const subject = encodeURIComponent(`Inquiry from ${form.name} - Bikrom Garments`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:bikromdey@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="bg-charcoal min-h-screen pt-24">
      {/* Page Header */}
      <div className="bg-charcoal-light border-b border-charcoal-border/40 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-sans mb-3">Get In Touch</p>
          <h1 className="font-serif text-4xl md:text-5xl text-cream font-bold mb-4">Contact Us</h1>
          <div className="h-px w-16 bg-gold mx-auto mb-4" />
          <p className="text-cream-muted font-sans text-sm max-w-xl mx-auto">
            We'd love to hear from you. Reach out to place an order or for any queries.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-2xl text-cream font-bold mb-8">
              Visit Our Store
            </h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4 p-5 bg-charcoal-card border border-charcoal-border/30 hover:border-gold/30 transition-colors">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/40 text-gold shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-1">Address</p>
                  <p className="text-cream-muted font-sans text-sm leading-relaxed">
                    Sonarpur Bazar, Hazari Market 1st Floor,<br />
                    Near New Vishal Garments,<br />
                    Kolkata - 700150
                  </p>
                  <a
                    href="https://maps.google.com/?q=Sonarpur+Bazar+Hazari+Market+Kolkata+700150"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gold text-xs font-sans tracking-wide mt-2 hover:text-gold-light transition-colors"
                  >
                    View on Google Maps <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-charcoal-card border border-charcoal-border/30 hover:border-gold/30 transition-colors">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/40 text-gold shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-1">Phone</p>
                  <a
                    href="tel:+917980363499"
                    className="text-cream font-sans text-base hover:text-gold transition-colors"
                  >
                    +91-7980363499
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-charcoal-card border border-charcoal-border/30 hover:border-gold/30 transition-colors">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/40 text-gold shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-1">Email</p>
                  <a
                    href="mailto:bikromdey@gmail.com"
                    className="text-cream font-sans text-base hover:text-gold transition-colors"
                  >
                    bikromdey@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-charcoal-card border border-charcoal-border/30 hover:border-gold/30 transition-colors">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/40 text-gold shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-1">Store Hours</p>
                  <p className="text-cream-muted font-sans text-sm">Monday – Saturday: 10:00 AM – 8:00 PM</p>
                  <p className="text-cream-muted font-sans text-sm">Sunday: 11:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase font-sans font-semibold mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/share/1KeEphCQAY/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-charcoal-border hover:border-gold text-cream-muted hover:text-gold px-4 py-2.5 text-sm font-sans transition-all duration-200"
                >
                  <SiFacebook size={16} />
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/bikrom_garments?igsh=OWNmMjJuOTA0Mjc5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-charcoal-border hover:border-gold text-cream-muted hover:text-gold px-4 py-2.5 text-sm font-sans transition-all duration-200"
                >
                  <SiInstagram size={16} />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div>
            <h2 className="font-serif text-2xl text-cream font-bold mb-8">
              Send an Inquiry
            </h2>

            {submitted ? (
              <div className="bg-charcoal-card border border-gold/40 p-8 text-center">
                <div className="w-14 h-14 border border-gold flex items-center justify-center mx-auto mb-4">
                  <Mail size={24} className="text-gold" />
                </div>
                <h3 className="font-serif text-xl text-cream font-semibold mb-2">Message Sent!</h3>
                <p className="text-cream-muted font-sans text-sm">
                  Your email client has been opened. We'll get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-gold text-xs font-sans tracking-widest uppercase border border-gold/40 px-4 py-2 hover:bg-gold hover:text-charcoal transition-all duration-200"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full bg-charcoal-card border border-charcoal-border/50 focus:border-gold text-cream font-sans text-sm px-4 py-3 outline-none transition-colors placeholder:text-cream-muted/40"
                  />
                </div>
                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-charcoal-card border border-charcoal-border/50 focus:border-gold text-cream font-sans text-sm px-4 py-3 outline-none transition-colors placeholder:text-cream-muted/40"
                  />
                </div>
                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-charcoal-card border border-charcoal-border/50 focus:border-gold text-cream font-sans text-sm px-4 py-3 outline-none transition-colors placeholder:text-cream-muted/40"
                  />
                </div>
                <div>
                  <label className="block text-gold text-xs tracking-widest uppercase font-sans font-semibold mb-2">
                    Message / Order Details *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us what you're looking for — product name, size, quantity, etc."
                    className="w-full bg-charcoal-card border border-charcoal-border/50 focus:border-gold text-cream font-sans text-sm px-4 py-3 outline-none transition-colors resize-none placeholder:text-cream-muted/40"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold text-charcoal font-sans font-semibold text-sm tracking-widest uppercase py-4 hover:bg-gold-light transition-all duration-300"
                >
                  Send Inquiry
                </button>
                <p className="text-cream-muted text-xs font-sans text-center">
                  Or call us directly at{' '}
                  <a href="tel:+917980363499" className="text-gold hover:text-gold-light">
                    +91-7980363499
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
