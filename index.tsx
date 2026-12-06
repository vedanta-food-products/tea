import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import hero from "@/assets/hero.jpg.asset.json";
import deepkiranImg from "@/assets/deepkiran_packet.jpg.asset.json";
import vedamImg from "@/assets/vedam_packet.jpg.asset.json";
import logo from "@/assets/vedanta-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vedanta Food Products — DeepKiran & Vedam" },
      {
        name: "description",
        content:
          "Vedanta Food Products, Kadi, Gujarat. DeepKiran and Vedam tea in 250g, 500g and 1kg packs.",
      },
    ],
  }),
  component: Index,
});

const PHONE = "916355174476";
const EMAIL = "Vedantafoodproducts.148@gmail.com";
const MAP = "https://www.google.com/maps?q=23.2703597,72.3094227&z=17&hl=en";
const WA = `https://wa.me/${PHONE}`;

const NAV = [
  ["Home", "#home"],
  ["Our Teas", "#products"],
  ["Partners", "#partners"],
  ["Location", "#location"],
  ["Contact", "#contact"],
] as const;

const PRODUCTS = [
  {
    id: "deepkiran" as const,
    name: "DeepKiran",
    kind: "Premium",
    img: deepkiranImg.url,
    desc: "Handpicked premium leaves for a naturally refreshing cup with a rich aroma and a deep, strong colour.",
    points: ["Natural & Refreshing Taste", "Rich Aroma", "Strong Colour"],
    wa: `${WA}?text=I%20want%20DeepKiran`,
  },
  {
    id: "vedam" as const,
    name: "Vedam",
    kind: "Strong",
    img: vedamImg.url,
    desc: "The finest quality leaves blended for a bold, authentic flavour and a smooth brewing experience every time.",
    points: ["Finest Quality Leaves", "Rich Authentic Flavour", "Smooth Brewing Experience"],
    wa: `${WA}?text=I%20want%20Vedam`,
  },
];

const SIZES = ["250g", "500g", "1kg"];

function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17 8C8 10 5.9 16.2 3.8 21.3l1.9.7.9-2.3c.5.2 1 .3 1.4.3C19 20 22 3 22 3c-1 2-8 2.3-13 3.3S2 11.5 2 13.5s1.8 3.8 1.8 3.8C7 8 17 8 17 8z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2S21.8 6.6 21.8 12 17.4 21.8 12 21.8zM12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z" />
    </svg>
  );
}

function SectionTitle({ eyebrow, title, light }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h2
        className={`font-display text-3xl font-bold sm:text-4xl ${light ? "text-primary-foreground" : "text-primary"}`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-4 h-0.5 w-16 bg-gold" />
    </div>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const text = `New inquiry from website\nName: ${get("name")}\nEmail: ${get("email")}\nPhone: ${get("phone")}\nType: ${get("type")}\nMessage: ${get("message")}`;
    window.open(`${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className="font-sans text-foreground">
      {/* Nav */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || menuOpen ? "bg-forest/90 shadow-lg backdrop-blur-md" : "bg-transparent"}`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Main">
          <a href="#home" className="flex items-center gap-3 text-primary-foreground">
            <img src={logo.url} alt="Vedanta Food Products logo" className="h-12 w-auto rounded-lg" />
          </a>
          <ul className="hidden gap-7 md:flex">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="text-sm font-medium text-primary-foreground/85 transition hover:text-gold">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="text-primary-foreground md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
        {menuOpen && (
          <ul className="space-y-1 px-5 pb-5 md:hidden">
            {NAV.map(([l, h]) => (
              <li key={h}>
                <a
                  href={h}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-forest">
        <img src={hero.url} alt="Tea garden at sunrise with a cup of tea" className="absolute inset-0 h-full w-full object-cover opacity-60" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-br from-forest via-forest/70 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-16">
          <div className="max-w-2xl animate-rise">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold backdrop-blur">
              <Leaf className="h-3.5 w-3.5" /> Kadi · Gujarat
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl">
              Every Cup <br />
              <span className="text-gold">Tells A Story</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-primary-foreground/85">
              Vedanta Food Products brings you DeepKiran and Vedam — fresh leaves, rich aroma and a taste
              families trust.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#products" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-forest shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-soft">
                Explore Our Teas
              </a>
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                data-action="whatsapp"
                className="rounded-full border border-primary-foreground/40 px-7 py-3.5 font-semibold text-primary-foreground backdrop-blur transition hover:border-gold hover:text-gold"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-secondary px-5 py-24">
        <SectionTitle eyebrow="Our Teas" title="Two brands, one passion" />
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              data-product={p.id}
              className="group overflow-hidden rounded-3xl bg-card shadow-card transition duration-300 hover:-translate-y-1.5"
            >
              <div className="relative overflow-hidden bg-secondary">
                <img
                  src={p.img}
                  alt={`${p.name} tea packet`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = hero.url;
                  }}
                  className="aspect-[4/5] w-full object-contain transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-forest">
                  {p.kind}
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-bold text-primary">{p.name}</h3>
                <p className="mt-3 text-muted-foreground">{p.desc}</p>
                <ul className="mt-5 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-sm">
                      <Leaf className="h-4 w-4 shrink-0 text-gold" /> {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <span key={s} className="rounded-full border border-primary/20 px-3.5 py-1 text-sm font-semibold text-primary">
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={p.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-product={p.id}
                  data-action="buy"
                  className="mt-7 flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-semibold text-primary-foreground transition hover:bg-forest"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Buy Now on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="px-5 py-24">
        <SectionTitle eyebrow="Why Choose Us" title="Quality you can taste" />
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Fresh Leaves", "Carefully selected leaves packed to lock in freshness."],
            ["Rich Aroma", "A fragrance that fills the room the moment you brew."],
            ["Strong Colour", "A deep, inviting cup — perfect for chai."],
            ["Trusted Taste", "Consistent quality in every pack, every time."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary">
                <Leaf className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-primary">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="bg-forest px-5 py-24">
        <SectionTitle eyebrow="Business Partnerships" title="Grow with Vedanta" light />
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Retailers", "Stock DeepKiran & Vedam on your shelves."],
            ["Wholesalers", "Bulk orders at competitive rates."],
            ["Distributors", "Join our growing distribution network."],
            ["Hotels & Tea Shops", "Reliable supply for daily service."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 p-7 backdrop-blur transition hover:border-gold">
              <h3 className="font-display text-xl font-bold text-gold">{t}</h3>
              <p className="mt-2 text-sm text-primary-foreground/75">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#contact" className="inline-block rounded-full bg-gold px-8 py-3.5 font-semibold text-forest transition hover:bg-gold-soft">
            Become a Partner
          </a>
        </div>
      </section>

      {/* Map */}
      <section id="location" className="bg-secondary px-5 py-24">
        <SectionTitle eyebrow="Visit Us" title="Our location" />
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr]">
          <div className="rounded-3xl bg-card p-8 shadow-card">
            <h3 className="font-display text-xl font-bold text-primary">Vedanta Food Products</h3>
            <p className="mt-3 text-muted-foreground">
              Kadi, Mehsana,
              <br />
              Gujarat 382715, India
            </p>
            <a href={MAP} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-forest">
              Get Directions
            </a>
          </div>
          <iframe
            title="Vedanta Food Products location map"
            src="https://maps.google.com/maps?q=23.2703597,72.3094227&z=16&output=embed"
            loading="lazy"
            className="h-80 w-full rounded-3xl border-0 shadow-card md:h-full md:min-h-80"
          />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-5 py-24">
        <SectionTitle eyebrow="Contact" title="Let's talk tea" />
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <a href={`mailto:${EMAIL}`} className="block rounded-3xl bg-card p-6 shadow-card transition hover:-translate-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">Email</p>
              <p className="mt-1 break-all font-medium text-primary">{EMAIL}</p>
            </a>
            <a href="tel:+916355174476" className="block rounded-3xl bg-card p-6 shadow-card transition hover:-translate-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">Phone</p>
              <p className="mt-1 font-medium text-primary">+91 6355174476</p>
            </a>
          </div>
          <form onSubmit={onSubmit} data-action="contact-form" className="grid gap-4 rounded-3xl bg-card p-7 shadow-card sm:grid-cols-2">
            {(
              [
                ["name", "Name", "text"],
                ["email", "Email", "email"],
                ["phone", "Phone", "tel"],
              ] as const
            ).map(([n, l, t]) => (
              <label key={n} className="text-sm font-medium">
                {l}
                <input name={n} type={t} required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring" />
              </label>
            ))}
            <label className="text-sm font-medium">
              Inquiry Type
              <select name="type" required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring">
                {["Retail Partnership", "Wholesale Order", "Distribution Inquiry", "Tea Shop Inquiry", "Hotel & Restaurant Supply", "General Inquiry"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Message
              <textarea name="message" rows={4} required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring" />
            </label>
            <button type="submit" className="rounded-full bg-gold py-3.5 font-semibold text-forest transition hover:bg-gold-soft sm:col-span-2">
              Send Inquiry
            </button>
            {sent && <p className="text-sm text-primary sm:col-span-2">Thank you! Your inquiry is ready to send on WhatsApp.</p>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest px-5 py-14 text-primary-foreground/80">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
          <div>
            <img src={logo.url} alt="Vedanta Food Products logo" className="h-16 w-auto rounded-xl" />
            <p className="mt-3 text-sm">Home of DeepKiran &amp; Vedam</p>
            <p className="mt-2 text-sm text-gold">Fresh Leaves • Rich Aroma • Trusted Taste</p>
          </div>
          <div className="text-sm">
            <p className="mb-2 font-semibold text-primary-foreground">Contact</p>
            <p className="break-all">{EMAIL}</p>
            <p className="mt-1">+91 6355174476</p>
          </div>
          <div className="text-sm">
            <p className="mb-2 font-semibold text-primary-foreground">Location</p>
            <p>Kadi, Mehsana,<br />Gujarat 382715, India</p>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-primary-foreground/15 pt-6 text-xs">
          © {new Date().getFullYear()} Vedanta Food Products. All rights reserved.
        </p>
      </footer>

      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-action="whatsapp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-card ring-4 ring-gold/40 transition hover:scale-110"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
