import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import {
  ArrowRightRegular,
  CallRegular,
  ChevronDownRegular,
  KeyRegular,
  LocationRegular,
  ShieldLockRegular
} from '@fluentui/react-icons';
import { services } from '../data/services';
import type { Product } from '../data/products';
import { faqs } from '../data/faqs';
import { CartDrawer, CatalogPage, StorefrontHeader as Header, StorefrontHomePage as HomePage, type CartLine } from './Storefront';
import { AssistantWidget } from './AssistantWidget';
import { unlockedSaAssistant } from '../config/assistantTenants';
import { SafeOpeningPage } from './SafeOpeningPage';

const phone = '+27 81 539 5646';
const tel = 'tel:+27815395646';
const whatsapp = 'https://wa.me/27815395646';
const address = '116 Rabie Street, Fontainebleau, Randburg, 2032';
const mapLink = 'https://maps.google.com/?q=116+Rabie+Street,+Fontainebleau,+Randburg,+2032';
const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
const navItems = [
  ['Home', '/'],
  ['Shop all parts', '/products'],
  ['Locksmith services', '/services'],
  ['About', '/about'],
  ['FAQ', '/faq'],
  ['Contact', '/contact']
];

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | UNLOCKED SA`;
    const setMeta = (selector: string, key: 'name' | 'property', value: string, content: string) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(key, value);
        document.head.append(tag);
      }
      tag.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', `${title} | UNLOCKED SA`);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:image"]', 'property', 'og:image', asset('unlocked-sa-social-cover.png'));
  }, [title, description]);
}

function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <div className="footer-lockup"><img src={asset('unlocked-sa-logo-mark.svg')} alt="" /><strong>UNLOCKED <span>SA</span></strong></div>
        <p>Your local locksmith and key shop. Mobile callouts, 24 hours a day, 7 days a week.</p>
        <a className="footer-phone" href={tel}>{phone}</a>
      </div>
      <div><h2>Shop</h2><ul>{navItems.slice(1, 4).map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp support</a></div>
      <div><h2>Delivery, returns &amp; hours</h2><p>Courier and collection options are confirmed when you enquire.</p><p>Please contact us before returning a product to confirm applicable return terms.</p><p className="footer-area"><LocationRegular aria-hidden="true" /> Mobile callouts 24/7 · Contact us to confirm shop hours</p><a className="footer-address" href={mapLink} target="_blank" rel="noreferrer">{address}</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} UNLOCKED SA</span><span>Sample catalog · Confirm price, fitment and availability before ordering</span></div>
  </footer>;
}

function Callout({ title = 'Locked out? We’re ready to help.', text = 'Call any time for mobile locksmith service in Fontainebleau, Randburg and nearby areas.' }: { title?: string; text?: string }) {
  return <section className="callout">
    <div><span className="eyebrow eyebrow-gold">MOBILE LOCKSMITH · 24/7</span><h2>{title}</h2><p>{text}</p></div>
    <div className="callout-actions"><a className="button button-gold" href={tel}><CallRegular aria-hidden="true" /> Call {phone}</a><a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a></div>
  </section>;
}

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <div className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></div>;
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function ServiceCards({ compact = false }: { compact?: boolean }) {
  return <div className={`service-grid${compact ? ' service-grid-compact' : ''}`}>
    {services.map(({ title, description, icon: Icon, href }) => <article className="service-card" key={title}>
      <span className="icon-tile"><Icon aria-hidden="true" /></span>
      <h3>{title}</h3><p>{description}</p>
      <Link className="text-link" to={href}>Explore service <ArrowRightRegular aria-hidden="true" /></Link>
    </article>)}
  </div>;
}

function ServicesPage() {
  usePageMeta('Locksmith Services', 'Car key programming, key cutting, house keys, padlocks and 24/7 mobile lockout callouts in Fontainebleau, Randburg.');
  return <main className="inner-page"><PageIntro eyebrow="WHAT WE DO" title="Every key service, under one roof." copy="From car key programming and key cutting to emergency lockouts, get help at our shop or where you are." />
    <section className="page-section"><ServiceCards /><div className="notice"><ShieldLockRegular aria-hidden="true" /><p>Need help now? Our mobile locksmith service is available 24 hours a day, 7 days a week. <a href={tel}>Call {phone}</a>.</p></div></section><Callout title="Need a locksmith?" /></main>;
}

function AboutPage() {
  usePageMeta('About UNLOCKED SA', 'Meet your local locksmith and key shop in Fontainebleau, Randburg, with a fully equipped mobile workshop available 24/7.');
  return <main className="inner-page"><PageIntro eyebrow="ABOUT UNLOCKED SA" title="Your locksmith, on the spot or in the shop." copy="Unlocked SA is a locksmith and key shop in Fontainebleau, Randburg. Our mobile workshop brings key cutting and programming to you, 24/7." />
    <section className="about-layout page-section"><div className="about-visual"><img src={asset('mobile-workshop-interior.jpg')} alt="Interior of the Unlocked SA mobile workshop, stocked with locksmith tools" /></div>
      <div className="about-copy"><span className="eyebrow">LOCAL. MOBILE. READY.</span><h2>Practical help for all kinds of keys.</h2><p>From spare house keys to replacement car keys, we work with a wide range of keys and key services. Walk into our shop on Rabie Street, or call and our fully equipped mobile workshop comes to you.</p><p>Locked out? We’re available any time, day or night. Tell us what you need and where you are, and we’ll talk through the next steps.</p><div className="fact-row"><span><strong>24/7</strong> Mobile callouts</span><span><strong>Randburg</strong> Local key shop</span></div><a className="button button-blue" href={tel}><CallRegular aria-hidden="true" /> Call {phone}</a></div>
    </section><Callout title="At home, at work or by your car." /></main>;
}

function EmergencyPage() {
  usePageMeta('24/7 Emergency Locksmith', 'Locked out in Fontainebleau or Randburg? Call UNLOCKED SA any time for mobile locksmith assistance.');
  return <main className="inner-page emergency-page"><section className="emergency-hero"><div className="emergency-symbol"><ShieldLockRegular /></div><div><span className="eyebrow eyebrow-gold">MOBILE LOCKSMITH · 24/7</span><h1>Locked out? Call us now.</h1><p>Our fully equipped mobile workshop comes to you. Call or WhatsApp and tell us what you need and where you are.</p><a className="button button-gold" href={tel}><CallRegular aria-hidden="true" /> Call {phone}</a><a className="service-area-note" href={whatsapp} target="_blank" rel="noreferrer">Prefer WhatsApp? Message us <ArrowRightRegular aria-hidden="true" /></a></div></section>
    <section className="emergency-details"><SectionTitle eyebrow="A SIMPLE CALLOUT" title="Help is a phone call away." /><div className="emergency-steps"><div><b>01</b><h3>Give us a call</h3><p>Reach us any time of day or night.</p></div><div><b>02</b><h3>Share your location</h3><p>Tell us what you need and where you are.</p></div><div><b>03</b><h3>We come to you</h3><p>Our mobile workshop comes to your car, gate or front door.</p></div></div></section>
    <Callout title="Walk-ins are welcome too." text={`Visit our key shop at ${address}.`} /></main>;
}

function FaqList({ count }: { count?: number }) {
  return <div className="faq-list">{faqs.slice(0, count).map((faq, i) => <details className="faq-item" key={faq.q} open={i === 0 && count === undefined}><summary>{faq.q}<ChevronDownRegular aria-hidden="true" /></summary><div className="faq-answer"><p>{faq.a}</p></div></details>)}</div>;
}

function FaqPage() {
  usePageMeta('Frequently Asked Questions', 'Answers about 24/7 mobile locksmith callouts, key cutting and the UNLOCKED SA key shop in Randburg.');
  return <main className="inner-page faq-page"><PageIntro eyebrow="HELP & INFORMATION" title="Frequently asked questions." copy="Quick answers about our mobile locksmith service, key shop and getting in touch." /><section className="page-section faq-content"><FaqList /><div className="faq-help"><div className="faq-help-icon"><CallRegular /></div><div><h2>Still have a question?</h2><p>Speak directly with UNLOCKED SA.</p></div><a className="button button-blue" href={tel}>Call {phone}</a></div></section></main>;
}

function ContactPage() {
  usePageMeta('Contact & Find Us', 'Call or WhatsApp UNLOCKED SA on +27 81 539 5646. Visit the key shop at 116 Rabie Street, Fontainebleau, Randburg.');
  return <main className="inner-page contact-page"><PageIntro eyebrow="GET IN TOUCH" title="Locked out? Call us now." copy="Mobile locksmith service, 24 hours a day, 7 days a week. WhatsApp us on the same number." />
    <section className="contact-grid page-section"><article className="contact-card contact-card-primary"><span className="icon-tile icon-tile-light"><CallRegular /></span><span className="eyebrow eyebrow-gold">MOBILE SERVICE · 24/7</span><h2>Speak with our team.</h2><p>Call any time for mobile locksmith service, car key programming or key cutting.</p><a className="button button-gold" href={tel}>Call {phone} <ArrowRightRegular /></a><a className="contact-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">Or WhatsApp us on the same number</a></article>
      <article className="contact-card"><span className="icon-tile"><LocationRegular /></span><span className="eyebrow">VISIT THE KEY SHOP</span><h2>Walk-ins welcome.</h2><p>Astron Energy Rabie Street<br />{address}<br />(cnr Rabie St &amp; Second Ave)</p><a className="text-link" href={mapLink} target="_blank" rel="noreferrer">Get directions <ArrowRightRegular /></a></article>
      <article className="contact-card"><span className="icon-tile icon-tile-gold"><KeyRegular /></span><span className="eyebrow">CAR · HOME · BUSINESS</span><h2>Every key service.</h2><p>Car keys, house keys, padlocks and more. Come into the shop or ask us to come to you.</p><Link className="text-link" to="/services">Explore services <ArrowRightRegular /></Link></article>
    </section>
  </main>;
}

function NotFoundPage() {
  usePageMeta('Page not found', 'This page could not be found. Return to the UNLOCKED SA home page.');
  return <main className="not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page is out of reach.</h1><p>The page may have moved, or the link may be incorrect.</p><Link className="button button-blue" to="/">Back to home <ArrowRightRegular /></Link></main>;
}

export default function App() {
  const [cartLines, setCartLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  function addToCart(product: Product, quantity = 1) {
    setCartLines(current => {
      const existing = current.find(line => line.productId === product.id);
      if (existing) return current.map(line => line.productId === product.id ? { ...line, quantity: Math.min(20, line.quantity + quantity) } : line);
      return [...current, { productId: product.id, quantity: Math.min(20, Math.max(1, quantity)) }];
    });
    setCartOpen(true);
  }

  function changeQuantity(productId: string, quantity: number) {
    setCartLines(current => current.map(line => line.productId === productId ? { ...line, quantity: Math.min(20, Math.max(1, quantity || 1)) } : line));
  }

  return <><a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); const main = document.getElementById('main-content'); main?.focus(); main?.scrollIntoView?.({ behavior: 'smooth' }); }}>Skip to content</a><Header cartCount={cartLines.reduce((sum, line) => sum + line.quantity, 0)} onOpenCart={() => setCartOpen(true)} /><div id="main-content" tabIndex={-1}><Routes>
    <Route path="/" element={<HomePage onAddToCart={addToCart} />} /><Route path="/services" element={<ServicesPage />} />
    <Route path="/about" element={<AboutPage />} /><Route path="/emergency-locksmith" element={<EmergencyPage />} />
    <Route path="/products" element={<CatalogPage onAddToCart={addToCart} />} /><Route path="/safes" element={<SafeOpeningPage />} /><Route path="/faq" element={<FaqPage />} />
    <Route path="/contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} />
  </Routes></div><SiteFooter />
    {cartOpen && <CartDrawer lines={cartLines} onClose={() => setCartOpen(false)} onRemove={productId => setCartLines(current => current.filter(line => line.productId !== productId))} onQuantityChange={changeQuantity} />}
    <AssistantWidget tenant={unlockedSaAssistant} />
  </>;
}
