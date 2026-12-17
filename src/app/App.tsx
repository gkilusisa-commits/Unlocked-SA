import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowRightRegular,
  CallRegular,
  ChevronDownRegular,
  HomeRegular,
  KeyRegular,
  LocationRegular,
  ShieldLockRegular
} from '@fluentui/react-icons';
import { services } from '../data/services';
import { products } from '../data/products';
import { faqs } from '../data/faqs';

const phone = '+27 81 539 5646';
const tel = 'tel:+27815395646';
const whatsapp = 'https://wa.me/27815395646';
const address = '116 Rabie Street, Fontainebleau, Randburg, 2032';
const mapLink = 'https://maps.google.com/?q=116+Rabie+Street,+Fontainebleau,+Randburg,+2032';
const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;
const navItems = [
  ['Home', '/'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Car keys', '/products'],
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

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return <header className="site-header">
    <div className="header-inner">
      <Link className="brand" to="/" aria-label="UNLOCKED SA home">
        <img src={asset('unlocked-sa-logo-mark.svg')} alt="" />
        <span>UNLOCKED <strong>SA</strong></span>
      </Link>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
        <span className="menu-bars" aria-hidden="true"><i /><i /><i /></span>
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>
      <nav id="primary-navigation" className={`primary-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
        {navItems.map(([label, href]) => <Link key={href} to={href} aria-current={location.pathname === href ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <a className="header-call" href={tel}><CallRegular aria-hidden="true" /><span>Call now</span></a>
    </div>
  </header>;
}

function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <div className="footer-lockup"><img src={asset('unlocked-sa-logo-mark.svg')} alt="" /><strong>UNLOCKED <span>SA</span></strong></div>
        <p>Your local locksmith and key shop. Mobile callouts, 24 hours a day, 7 days a week.</p>
        <a className="footer-phone" href={tel}>{phone}</a>
      </div>
      <div><h2>Explore</h2><ul>{navItems.slice(1, 5).map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul></div>
      <div><h2>Visit the key shop</h2><a className="footer-address" href={mapLink} target="_blank" rel="noreferrer">{address}</a><p className="footer-area"><LocationRegular aria-hidden="true" /> Walk-ins welcome</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} UNLOCKED SA</span><span>Fontainebleau, Randburg · Mobile 24/7</span></div>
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

function ProductCards() {
  return <div className="product-grid">{products.map((item, index) => <article className="product-card" key={item.title}>
    <div className="product-index">0{index + 1}</div><span className="icon-tile icon-tile-gold"><KeyRegular aria-hidden="true" /></span>
    <h3>{item.title}</h3><p>{item.detail}</p><a className="text-link" href={tel}>Ask us about it <ArrowRightRegular aria-hidden="true" /></a>
  </article>)}</div>;
}

function HomePage() {
  usePageMeta('24/7 Locksmith & Key Shop in Randburg', 'Unlocked SA offers 24/7 mobile locksmith callouts, car key programming and key cutting from Fontainebleau, Randburg. Call +27 81 539 5646.');
  return <main>
    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow eyebrow-gold"><i /> FONTAINEBLEAU · RANDBURG · MOBILE 24/7</span>
        <h1>Locked out?<br />We’re already <em>on our way.</em></h1>
        <p>Your local locksmith, on the spot or in the shop. Car keys, house keys and emergency callouts — day or night.</p>
        <div className="hero-actions">
          <a className="button button-gold" href={tel}><CallRegular aria-hidden="true" /> Call {phone}</a>
          <a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp us <ArrowRightRegular aria-hidden="true" /></a>
        </div>
        <div className="hero-note"><LocationRegular aria-hidden="true" /> 116 Rabie Street, Fontainebleau · Walk-ins welcome</div>
      </div>
      <div className="hero-photo">
        <img src={asset('mobile-workshop-interior.jpg')} alt="Unlocked SA mobile locksmith workshop van, equipped for on-site key cutting" />
        <div className="hero-photo-label"><span className="status-dot" /> Fully equipped mobile workshop <strong>24/7</strong></div>
      </div>
      <div className="hero-index">ON THE SPOT <span>·</span> IN THE SHOP</div>
    </section>

    <div className="trust-strip" aria-label="Service highlights">
      <div><span className="trust-icon"><CallRegular /></span><span><strong>Mobile callouts</strong><small>We come to you</small></span></div>
      <div><span className="trust-icon"><KeyRegular /></span><span><strong>Car, home &amp; more</strong><small>All types of keys</small></span></div>
      <div><span className="trust-icon"><LocationRegular /></span><span><strong>Local key shop</strong><small>Fontainebleau, Randburg</small></span></div>
      <div><span className="trust-icon"><ShieldLockRegular /></span><span><strong>Always available</strong><small>24 hours · 7 days</small></span></div>
    </div>

    <section className="section-block about-preview">
      <div className="about-preview-copy">
        <span className="eyebrow">YOUR LOCAL LOCKSMITH</span>
        <h2>Your locksmith,<br />on the spot or in the shop.</h2>
        <p>Unlocked SA is a locksmith and key shop in Fontainebleau, Randburg. Our fully equipped mobile workshop comes to you, 24 hours a day, 7 days a week.</p>
        <div className="quick-facts">
          <div><strong>24/7</strong><span>Mobile callouts</span></div>
          <div><strong>Walk-in</strong><span>Key shop on Rabie Street</span></div>
          <div><strong>All types</strong><span>Car, house &amp; padlock keys</span></div>
        </div>
        <Link className="text-link" to="/about">Get to know us <ArrowRightRegular aria-hidden="true" /></Link>
      </div>
      <div className="about-preview-photo">
        <img src={asset('mobile-workshop-van.jpeg')} alt="Unlocked SA's mobile workshop van stocked with key cutting equipment" loading="lazy" />
        <span>Mobile workshop, ready to come to you</span>
      </div>
    </section>

    <section className="services-section">
      <div className="section-block">
        <SectionTitle eyebrow="WHAT WE DO" title="Every key service, under one roof." copy="Car, home, business and padlock keys — visit the shop or let our mobile workshop come to you." />
        <ServiceCards compact />
        <div className="section-action"><Link className="button button-blue" to="/services">See all services <ArrowRightRegular aria-hidden="true" /></Link></div>
      </div>
    </section>

    <section className="car-feature">
      <div className="car-feature-image"><img src={asset('car-key-handover.jpeg')} alt="A newly cut car key being handed to its owner" loading="lazy" /><img className="car-feature-inset" src={asset('car-keys-range.jpeg')} alt="Selection of car remote and transponder keys" loading="lazy" /></div>
      <div className="car-feature-copy"><span className="eyebrow eyebrow-gold">CAR KEYS</span><h2>Back in your car, with a key that works.</h2><p>Lost your only key, or need a spare? We cut and programme car keys so your vehicle starts and locks like new.</p>
        <ul><li>Remote and flip keys</li><li>Smart and proximity keys</li><li>Transponder keys</li><li>Spare keys and lost-key replacement</li></ul>
        <Link className="button button-gold" to="/products">Explore car key services <ArrowRightRegular aria-hidden="true" /></Link>
      </div>
    </section>

    <section className="shop-section section-block">
      <div className="shop-copy"><span className="eyebrow">THE KEY SHOP</span><h2>Walk in. Walk out with the right key.</h2><p>Our shop on Rabie Street stocks a wide wall of key blanks and cuts them with precision equipment.</p>
        <ul><li>Key cutting for houses, cars and padlocks</li><li>Padlocks and key accessories</li><li>Straight advice from people who know keys</li></ul>
        <a className="button button-blue" href={mapLink} target="_blank" rel="noreferrer"><LocationRegular aria-hidden="true" /> Find us on Rabie Street</a>
      </div>
      <div className="shop-photo-grid"><img className="shop-photo-wide" src={asset('precision-key-cutting.jpeg')} alt="A locksmith cutting a key using precision equipment" loading="lazy" /><img src={asset('key-shop-display.jpeg')} alt="Rows of key blanks in the key shop" loading="lazy" /><img src={asset('key-wall.jpeg')} alt="Wall of keys and key blanks at the shop" loading="lazy" /><img src={asset('key-cutting-detail.jpeg')} alt="Close-up of key cutting machinery" loading="lazy" /></div>
    </section>

    <section className="steps-section">
      <div className="section-block">
        <SectionTitle eyebrow="HOW A CALLOUT WORKS" title="Four steps from locked out to back in." />
        <div className="steps-grid">
          <article><span>01</span><h3>Call us</h3><p>Call or WhatsApp, any time of day or night.</p></article>
          <article><span>02</span><h3>Tell us where</h3><p>Tell us what you need and where you are.</p></article>
          <article><span>03</span><h3>We arrive</h3><p>Our mobile workshop drives to you.</p></article>
          <article><span>04</span><h3>You’re back in</h3><p>Keys cut or programmed, and you’re on your way.</p></article>
        </div>
        <div className="walk-in-note"><span>Prefer to come to us?</span> Walk-ins are welcome at <strong>116 Rabie Street, Fontainebleau.</strong></div>
      </div>
    </section>

    <section className="audience-section section-block">
      <SectionTitle eyebrow="WHO WE HELP" title="Homes, cars and businesses." />
      <div className="audience-grid">
        <div className="audience-cards">
          <article><span><HomeRegular /></span><h3>Homeowners</h3><p>Spare keys, replacements and lockouts at home.</p></article>
          <article><span><KeyRegular /></span><h3>Motorists</h3><p>Lost or spare car keys, cut and programmed.</p></article>
          <article><span><ShieldLockRegular /></span><h3>Businesses</h3><p>Keys and padlocks for offices, shops and storerooms.</p></article>
          <article><span><LocationRegular /></span><h3>Landlords and agents</h3><p>Extra keys and quick help between tenants.</p></article>
        </div>
        <div className="audience-photo"><img src={asset('classic-keys.jpeg')} alt="A collection of traditional keys" loading="lazy" /><h3>Whatever the key, we’ve probably cut it before.</h3></div>
      </div>
    </section>

    <section className="why-section">
      <div className="section-block">
        <SectionTitle eyebrow="WHY UNLOCKED SA" title="Locksmiths you can rely on." />
        <div className="why-grid">
          <article><span><ShieldLockRegular /></span><h3>Always available</h3><p>Lockouts don’t keep office hours, so neither do we. Mobile service runs 24/7.</p></article>
          <article><span><LocationRegular /></span><h3>Local and close</h3><p>Based in Fontainebleau, Randburg, with a shop you can walk into.</p></article>
          <article><span><KeyRegular /></span><h3>Every key service</h3><p>Car keys, house keys, padlocks and more, handled by one team.</p></article>
          <article><span><HomeRegular /></span><h3>Straight talk</h3><p>Clear advice on what can be done and what it will take before work starts.</p></article>
        </div>
      </div>
    </section>

    <section className="contact-band">
      <div><span className="eyebrow eyebrow-gold">GET IN TOUCH</span><h2>Locked out? Call us now.</h2><p>Mobile service, 24 hours a day, 7 days a week.</p></div>
      <div className="contact-band-actions"><a className="button button-gold" href={tel}><CallRegular aria-hidden="true" /> {phone}</a><a href={mapLink} target="_blank" rel="noreferrer"><LocationRegular aria-hidden="true" /> {address}</a></div>
    </section>
    <div className="container"><Callout title="Need a spare key instead?" text="Visit the key shop on Rabie Street or call us to ask about car key programming and key cutting." /></div>
  </main>;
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

function ProductsPage() {
  usePageMeta('Car Keys, House Keys & Key Cutting', 'Ask about car key programming, key cutting, house keys, padlocks and key accessories at UNLOCKED SA in Randburg.');
  return <main className="inner-page"><PageIntro eyebrow="EVERY KEY, EVERY SHAPE" title="From simple blades to smart keys." copy="Modern vehicles use a wide mix of key types. We work with the full range, so you don’t have to go back to the dealer." />
    <section className="key-types-feature"><img src={asset('car-key-types.jpg')} alt="Range of remote and transponder car key types" /><img src={asset('car-remote-closeup.jpg')} alt="Close-up of a car remote key" /><div><span className="eyebrow eyebrow-gold">CAR KEYS · HOUSE KEYS · PADLOCKS</span><h2>Tell us what key you need.</h2><p>Ask us about spare keys, lost-key replacement, remotes, flip keys, transponders and more.</p><a className="button button-gold" href={tel}><CallRegular aria-hidden="true" /> Call {phone}</a></div></section>
    <section className="page-section product-section"><SectionTitle eyebrow="KEYS FOR EVERYDAY" title="The right key, cut with care." copy="Visit our key shop at 116 Rabie Street, Fontainebleau, or call to ask about the key you need." /><ProductCards /><div className="notice"><KeyRegular aria-hidden="true" /><p>Not sure what kind of key you have? Give us a call and describe it, or bring it into the shop.</p></div></section><Callout title="Need a car key today?" text="Call to ask about car key programming and lost-key replacement." /></main>;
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
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><div id="main-content"><Routes>
    <Route path="/" element={<HomePage />} /><Route path="/services" element={<ServicesPage />} />
    <Route path="/about" element={<AboutPage />} /><Route path="/emergency-locksmith" element={<EmergencyPage />} />
    <Route path="/products" element={<ProductsPage />} /><Route path="/faq" element={<FaqPage />} />
    <Route path="/contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} />
  </Routes></div><SiteFooter /></>;
}
