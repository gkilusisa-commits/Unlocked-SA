import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRightRegular,
  CallRegular,
  CartRegular,
  ChevronDownRegular,
  DismissRegular,
  SearchRegular,
  ShieldLockRegular,
  VehicleCarRegular
} from '@fluentui/react-icons';
import { productCategories, products, type Product, type ProductCategory, type VehicleFitment } from '../data/products';

const whatsappUrl = 'https://wa.me/27815395646';
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const money = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 });

export type CartLine = { productId: string; quantity: number };

function useStoreMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | UNLOCKED SA`;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) meta.content = description;
    const socialTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (socialTitle) socialTitle.content = `${title} | UNLOCKED SA`;
    const socialDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (socialDescription) socialDescription.content = description;
  }, [title, description]);
}

type StorefrontHeaderProps = {
  cartCount: number;
  onOpenCart: () => void;
};

type ProductActions = {
  onAddToCart: (product: Product, quantity?: number) => void;
  onViewProduct: (product: Product) => void;
};

function ProductCard({ product, onAddToCart, onViewProduct }: { product: Product } & ProductActions) {
  const fitment = product.compatibleModels[0];
  return <article className="catalog-product">
    <button className="catalog-product-image" type="button" onClick={() => onViewProduct(product)} aria-label={`View ${product.name} details`}>
      <img src={asset(product.image)} alt="" loading="lazy" />
      <span className={`stock-badge${product.inStock ? ' is-available' : ''}`}>{product.inStock ? 'Sample: available' : 'Sample: check stock'}</span>
    </button>
    <div className="catalog-product-body">
      <div className="catalog-product-meta"><span>{product.category}</span><span>SKU {product.sku}</span></div>
      <button className="catalog-product-title" type="button" onClick={() => onViewProduct(product)}>{product.name}</button>
      <p className="catalog-fitment">{fitment ? `${fitment.make} ${fitment.model} · ${fitment.years}` : 'Universal accessory · see specifications'}</p>
      <div className="catalog-product-bottom"><strong>{money.format(product.priceZAR)}</strong><button className="quick-add" type="button" onClick={() => onAddToCart(product)} aria-label={`Add ${product.name} to enquiry cart`}>Add <span>+</span></button></div>
    </div>
  </article>;
}

function ProductGrid({ items, onAddToCart, onViewProduct }: { items: Product[] } & ProductActions) {
  if (!items.length) return <div className="catalog-empty"><span><SearchRegular /></span><h3>No matching sample parts</h3><p>Try a different search, vehicle, or category. If you need help identifying a key, send us a photo on WhatsApp.</p><a className="button button-dark" href={`${whatsappUrl}?text=${encodeURIComponent('Hi Unlocked SA, I need help finding an automotive key or part.')}`} target="_blank" rel="noreferrer">Ask our team on WhatsApp</a></div>;
  return <div className="catalog-grid">{items.map(product => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onViewProduct={onViewProduct} />)}</div>;
}

function categoryHref(category: ProductCategory) {
  return `/products?category=${encodeURIComponent(category)}`;
}

export function StorefrontHeader({ cartCount, onOpenCart }: StorefrontHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [search, setSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  }, [location.pathname]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
    setMobileMenuOpen(false);
  }

  return <header className="site-header storefront-header">
    <div className="store-header-main">
      <Link className="brand" to="/" aria-label="UNLOCKED SA home">
        <img src={asset('assets/unlocked-sa-logo-mark.svg')} alt="" />
        <span>UNLOCKED <strong>SA</strong></span>
      </Link>
      <form className="store-search" role="search" onSubmit={submitSearch}>
        <SearchRegular aria-hidden="true" />
        <input type="search" aria-label="Search products by name, SKU, brand, model or year" placeholder="Search keys, SKU, vehicle or year…" value={search} onChange={event => setSearch(event.currentTarget.value)} />
        <button type="submit">Search</button>
        {search.trim() && <div className="search-suggestions">
          {products.filter(product => [product.name, product.sku, product.brand, ...product.compatibleModels.flatMap(item => [item.make, item.model, item.years])].join(' ').toLowerCase().includes(search.trim().toLowerCase())).slice(0, 5).map(product =>
            <button type="button" key={product.id} onClick={() => { navigate(`/products?search=${encodeURIComponent(search.trim())}`); setSearch(''); }}>
              <span>{product.name}</span><small>{product.sku} · {product.compatibleModels[0] ? `${product.compatibleModels[0].make} ${product.compatibleModels[0].model}` : product.category}</small>
            </button>
          )}
          {!products.some(product => [product.name, product.sku, product.brand, ...product.compatibleModels.flatMap(item => [item.make, item.model, item.years])].join(' ').toLowerCase().includes(search.trim().toLowerCase())) && <p>No sample match. Press Enter to search the catalog.</p>}
        </div>}
      </form>
      <a className="store-support" href={`${whatsappUrl}?text=${encodeURIComponent('Hi Unlocked SA, I need help finding a compatible automotive key or part.')}`} target="_blank" rel="noreferrer"><CallRegular aria-hidden="true" /><span>Fitment help</span></a>
      <button className="store-cart-button" type="button" onClick={onOpenCart} aria-label={`Open enquiry cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}><CartRegular aria-hidden="true" /><span>Cart</span><b>{cartCount}</b></button>
      <button className="menu-toggle" type="button" aria-expanded={mobileMenuOpen} aria-controls="primary-navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        <span className="menu-bars" aria-hidden="true"><i /><i /><i /></span><span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
      </button>
    </div>
    <div className="store-header-nav">
      <nav id="primary-navigation" className={`store-nav${mobileMenuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        <Link to="/" aria-current={location.pathname === '/' ? 'page' : undefined}>Home</Link>
        <Link to="/products" aria-current={location.pathname === '/products' ? 'page' : undefined}>Shop all parts</Link>
        <div className="category-menu">
          <button type="button" aria-expanded={categoriesOpen} onClick={() => setCategoriesOpen(!categoriesOpen)}>Categories <ChevronDownRegular aria-hidden="true" /></button>
          <div className={`mega-menu${categoriesOpen ? ' is-open' : ''}`}>
            <div className="mega-menu-intro"><span className="store-kicker">SHOP BY CATEGORY</span><h2>Find the right part.</h2><p>Choose a category to explore sample listings. Confirm fitment before ordering.</p></div>
            <div className="mega-menu-links">{productCategories.map(category => <Link key={category} to={categoryHref(category)} onClick={() => { setCategoriesOpen(false); setMobileMenuOpen(false); }}>{category}<ArrowRightRegular aria-hidden="true" /></Link>)}</div>
          </div>
        </div>
        <Link to="/services">Locksmith services</Link>
        <Link to="/about">About</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <span className="header-local-note"><ShieldLockRegular aria-hidden="true" /> Local support · Fontainebleau, Randburg</span>
    </div>
  </header>;
}

function TrustRow() {
  return <div className="store-trust-row">
    <div><span className="trust-icon"><VehicleCarRegular /></span><span><strong>Fitment help</strong><small>Check before you order</small></span></div>
    <div><span className="trust-icon"><LocationIcon /></span><span><strong>South African support</strong><small>Local team in Randburg</small></span></div>
    <div><span className="trust-icon"><CartRegular /></span><span><strong>Delivery options</strong><small>Courier details on enquiry</small></span></div>
    <div><span className="trust-icon"><ShieldLockRegular /></span><span><strong>Clear advice</strong><small>Talk to a locksmith</small></span></div>
  </div>;
}

function LocationIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg>;
}

const featuredProducts = products.slice(0, 4);
const shopMakes = [
  { name: 'Volkswagen', logo: 'volkswagen' },
  { name: 'Toyota', logo: 'toyota' },
  { name: 'Ford', logo: 'ford' },
  { name: 'BMW', logo: 'bmw' },
  { name: 'Mercedes-Benz', logo: 'mercedes-benz' },
  { name: 'Hyundai', logo: 'hyundai' },
  { name: 'Kia', logo: 'kia' },
  { name: 'Audi', logo: 'audi' },
  { name: 'Nissan', logo: 'nissan' },
  { name: 'Mazda', logo: 'mazda' }
];

export function StorefrontHomePage({ onAddToCart }: Pick<ProductActions, 'onAddToCart'>) {
  useStoreMeta('Automotive Keys, Remotes & Supplies', 'Browse sample car keys, remotes, key shells and locksmith supplies from UNLOCKED SA. Get local fitment help in South Africa.');
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return <main className="storefront-home">
    <section className="store-hero">
      <div className="store-hero-copy">
        <span className="store-kicker"><i /> AUTOMOTIVE KEYS · PROGRAMMING · SUPPLIES</span>
        <h1>Parts that fit.<br /><em>Keys that work.</em></h1>
        <p>Find replacement keys, remotes, shells and locksmith essentials. Browse by vehicle or ask our local team to help check fitment.</p>
        <div className="store-hero-actions"><button className="button button-amber" type="button" onClick={() => document.getElementById('vehicle-finder')?.scrollIntoView?.({ behavior: 'smooth' })}>Shop by vehicle <ArrowRightRegular aria-hidden="true" /></button><Link className="button button-white-outline" to="/products">Browse catalog</Link></div>
        <a className="store-whatsapp-link" href={`${whatsappUrl}?text=${encodeURIComponent('Hi Unlocked SA, I need help finding a key or automotive part.')}`} target="_blank" rel="noreferrer">Need a hand? Chat with our team <ArrowRightRegular aria-hidden="true" /></a>
      </div>
      <div className="store-hero-visual">
        <img src={asset('assets/car-key-handover.jpeg')} alt="A replacement car key being handed to its owner" />
        <div className="hero-visual-caption"><span>UNLOCKED SA</span><strong>Keys, tools &amp; auto essentials</strong><small>Randburg · South Africa</small></div>
        <div className="hero-visual-chip"><ShieldLockRegular /><span>LOCAL<br />SUPPORT</span></div>
      </div>
      <div className="store-hero-watermark">UNLOCKED / AUTO</div>
    </section>

    <TrustRow />

    <section id="vehicle-finder" className="vehicle-finder-section">
      <div className="vehicle-finder-heading"><div><span className="store-kicker">START WITH YOUR VEHICLE</span><h2>Find a key for your car.</h2><p>Choose your vehicle to see matching sample listings. Always confirm your key details before ordering.</p></div><span className="finder-steps"><b>01</b> MAKE <i /> <b>02</b> MODEL <i /> <b>03</b> YEAR</span></div>
      <VehicleFinder onFind={query => navigate(`/products?${new URLSearchParams(query).toString()}`)} />
    </section>

    <section className="brand-section">
      <div className="section-title"><span className="store-kicker">POPULAR FITMENT SEARCHES</span><h2>Shop by vehicle brand.</h2><p>Pick a make to narrow the catalog to sample products listed for that range.</p></div>
      <div className="brand-grid">{shopMakes.map(({ name, logo }) => <Link key={name} to={`/products?make=${encodeURIComponent(name)}`} className="brand-tile"><img className="brand-logo" src={asset(`assets/vehicle-brands/${logo}.png`)} alt="" loading="lazy" /><strong>{name}</strong><ArrowRightRegular aria-hidden="true" /></Link>)}</div>
    </section>

    <section className="featured-section">
      <div className="featured-heading"><div><span className="store-kicker">SAMPLE CATALOG</span><h2>Popular picks.</h2><p>Illustrative products to help you start your search.</p></div><Link className="text-link" to="/products">View full catalog <ArrowRightRegular aria-hidden="true" /></Link></div>
      <ProductGrid items={featuredProducts} onAddToCart={onAddToCart} onViewProduct={setSelectedProduct} />
      <div className="sample-data-note"><ShieldLockRegular aria-hidden="true" /><span>Sample catalog only. Prices, stock and fitment are examples and must be confirmed with UNLOCKED SA before ordering.</span></div>
    </section>

    <section className="store-benefits">
      <div className="store-benefits-intro"><span className="store-kicker">WHY UNLOCKED SA</span><h2>Real locksmith know-how. Straight answers.</h2><p>Choose parts with practical support from a local key and locksmith team.</p><a className="button button-amber" href={`${whatsappUrl}?text=${encodeURIComponent('Hi Unlocked SA, I have a question about a product.')}`} target="_blank" rel="noreferrer">Talk to a locksmith</a></div>
      <div className="benefit-list"><article><b>01</b><div><h3>Fitment before checkout</h3><p>Share your make, model, year and key photos so the part can be checked first.</p></div></article><article><b>02</b><div><h3>Local technical support</h3><p>Get a clear answer from a locksmith team based in Fontainebleau, Randburg.</p></div></article><article><b>03</b><div><h3>Curated key essentials</h3><p>Browse a focused sample range of keys, remotes, shells, tools and workshop supplies.</p></div></article></div>
    </section>

    <section className="order-guide">
      <div className="section-title"><span className="store-kicker">HOW TO ORDER</span><h2>Find it. Check it. Get in touch.</h2></div>
      <div className="order-steps"><article><span>01</span><div><h3>Find your key or part</h3><p>Search by name, SKU, make, model or year.</p></div></article><article><span>02</span><div><h3>Confirm compatibility</h3><p>Ask us to verify the part against your vehicle and existing key.</p></div></article><article><span>03</span><div><h3>Arrange collection or delivery</h3><p>We’ll confirm availability, payment and courier options directly.</p></div></article></div>
    </section>
    {selectedProduct && <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={onAddToCart} />}
  </main>;
}

function VehicleFinder({ onFind }: { onFind: (query: { make: string; model: string; year: string }) => void }) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const makes = useMemo(() => [...new Set(products.flatMap(product => product.compatibleModels.map(fitment => fitment.make)))].sort(), []);
  const models = useMemo(() => [...new Set(products.flatMap(product => product.compatibleModels.filter(item => item.make === make).map(item => item.model)))].sort(), [make]);
  const years = useMemo(() => {
    const fitments = products.flatMap(product => product.compatibleModels.filter(item => item.make === make && item.model === model));
    return [...new Set(fitments.flatMap(yearsForFitment))].sort((a, b) => Number(b) - Number(a));
  }, [make, model]);

  return <form className="vehicle-finder" onSubmit={event => { event.preventDefault(); onFind({ make, model, year }); }}>
    <label>Make<select value={make} onChange={event => { setMake(event.currentTarget.value); setModel(''); setYear(''); }}><option value="">Select make</option>{makes.map(item => <option key={item}>{item}</option>)}</select></label>
    <label>Model<select value={model} disabled={!make} onChange={event => { setModel(event.currentTarget.value); setYear(''); }}><option value="">Select model</option>{models.map(item => <option key={item}>{item}</option>)}</select></label>
    <label>Year<select value={year} disabled={!model} onChange={event => setYear(event.currentTarget.value)}><option value="">Select year</option>{years.map(item => <option key={item}>{item}</option>)}</select></label>
    <button className="button button-dark" type="submit" disabled={!make || !model}>Show matching parts <ArrowRightRegular aria-hidden="true" /></button>
  </form>;
}

function yearsForFitment(fitment: VehicleFitment) {
  const years = [...fitment.years.matchAll(/\d{4}/g)].map(match => Number(match[0]));
  if (years.length < 2) return years.map(String);
  const [start, end] = years;
  return Array.from({ length: end - start + 1 }, (_, index) => String(start + index));
}

function yearMatches(fitment: VehicleFitment, selectedYear: string) {
  return !selectedYear || yearsForFitment(fitment).includes(selectedYear);
}

function ProductDetails({ product, onClose, onAddToCart }: { product: Product; onClose: () => void; onAddToCart: (product: Product, quantity?: number) => void }) {
  const [quantity, setQuantity] = useState(1);
  const fitmentMessage = `Hi UNLOCKED SA, can you check fitment for ${product.name} (SKU ${product.sku})? My vehicle is: `;
  const fitments = product.compatibleModels;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <button className="modal-close" type="button" aria-label="Close product details" onClick={onClose}><DismissRegular /></button>
      <div className="modal-image"><img src={asset(product.image)} alt="" /><span>SUPPLIER PHOTO SLOT</span></div>
      <div className="modal-content">
        <span className="store-kicker">{product.category} · SKU {product.sku}</span>
        <h2 id="product-modal-title">{product.name}</h2><p>{product.description}</p>
        <strong className="modal-price">{money.format(product.priceZAR)} <small>sample price</small></strong>
        <h3>Vehicle compatibility</h3>
        {fitments.length ? <div className="fitment-table-wrap"><table className="fitment-table"><thead><tr><th>Make</th><th>Model</th><th>Year range</th></tr></thead><tbody>{fitments.map(item => <tr key={`${item.make}-${item.model}`}><td>{item.make}</td><td>{item.model}</td><td>{item.years}</td></tr>)}</tbody></table></div> : <p className="universal-note">This sample accessory is not vehicle-specific. Check the listed specifications before ordering.</p>}
        <h3>Specifications</h3><dl className="spec-list">{Object.entries(product.specs).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className="modal-actions"><label>Quantity<input aria-label="Quantity" type="number" min="1" max="20" value={quantity} onChange={event => setQuantity(Math.max(1, Math.min(20, Number(event.currentTarget.value) || 1)))} /></label><button className="button button-amber" type="button" onClick={() => { onAddToCart(product, quantity); onClose(); }}>Add to enquiry cart</button></div>
        <a className="fitment-whatsapp" href={`${whatsappUrl}?text=${encodeURIComponent(fitmentMessage)}`} target="_blank" rel="noreferrer">Not sure if this fits? Ask on WhatsApp <ArrowRightRegular aria-hidden="true" /></a>
        <p className="modal-sample-note">Sample listing only. Final price, stock and compatibility are confirmed by the team. No online payment is taken.</p>
      </div>
    </section>
  </div>;
}

export function CatalogPage({ onAddToCart }: Pick<ProductActions, 'onAddToCart'>) {
  useStoreMeta('Automotive Key & Supplies Catalog', 'Explore sample replacement car keys, smart fobs, shells, transponder chips, programming tools and locksmith accessories.');
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [make, setMake] = useState(searchParams.get('make') ?? '');
  const [model, setModel] = useState(searchParams.get('model') ?? '');
  const [year, setYear] = useState(searchParams.get('year') ?? '');
  const selectedCategory = searchParams.get('category') ?? '';
  const makes = useMemo(() => [...new Set(products.flatMap(product => product.compatibleModels.map(item => item.make)))].sort(), []);
  const models = useMemo(() => [...new Set(products.flatMap(product => product.compatibleModels.filter(item => item.make === make).map(item => item.model)))].sort(), [make]);
  const years = useMemo(() => [...new Set(products.flatMap(product => product.compatibleModels.filter(item => item.make === make && item.model === model).flatMap(yearsForFitment)))].sort((a, b) => Number(b) - Number(a)), [make, model]);

  function updateParams(update: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(searchParams);
    update(params);
    navigate({ pathname: location.pathname, search: params.toString() }, { replace: true });
  }

  useEffect(() => {
    setSearch(searchParams.get('search') ?? '');
    setMake(searchParams.get('make') ?? '');
    setModel(searchParams.get('model') ?? '');
    setYear(searchParams.get('year') ?? '');
  }, [searchParams]);

  const filteredProducts = useMemo(() => products.filter(product => {
    const query = search.trim().toLowerCase();
    const searchable = [product.name, product.sku, product.brand, product.category, product.description, ...product.compatibleModels.flatMap(item => [item.make, item.model, item.years])].join(' ').toLowerCase();
    const matchesVehicle = !make || product.compatibleModels.some(item => item.make === make && (!model || item.model === model) && yearMatches(item, year));
    return (!query || searchable.includes(query)) && (!selectedCategory || product.category === selectedCategory) && matchesVehicle;
  }), [make, model, search, selectedCategory, year]);

  function updateVehicle(nextMake: string, nextModel = '', nextYear = '') {
    setMake(nextMake);
    setModel(nextModel);
    setYear(nextYear);
    updateParams(params => {
      if (nextMake) params.set('make', nextMake); else params.delete('make');
      if (nextModel) params.set('model', nextModel); else params.delete('model');
      if (nextYear) params.set('year', nextYear); else params.delete('year');
    });
  }

  function updateSearch(value: string) {
    setSearch(value);
    updateParams(params => {
      if (value) params.set('search', value); else params.delete('search');
    });
  }

  function clearFilters() {
    setSearch('');
    setMake('');
    setModel('');
    setYear('');
    navigate(location.pathname, { replace: true });
  }

  return <main className="catalog-page">
    <section className="catalog-page-heading"><div><span className="store-kicker">UNLOCKED SA · SAMPLE CATALOG</span><h1>Find your next key or part.</h1><p>Search by part name, SKU, brand, vehicle model or year. Confirm fitment and availability with us before ordering.</p></div><div className="catalog-count"><strong>{filteredProducts.length.toString().padStart(2, '0')}</strong><span>sample listings</span></div></section>
    <div className="catalog-disclaimer"><ShieldLockRegular aria-hidden="true" /><p><strong>Sample store preview.</strong> Prices and stock are illustrative; vehicle compatibility must be confirmed. Cart is an enquiry list, not a payment checkout.</p></div>
    <div className="catalog-layout">
      <aside className="catalog-sidebar"><div className="sidebar-heading"><h2>Refine your search</h2><button type="button" onClick={clearFilters}>Clear all</button></div>
        <label className="filter-field">Search the catalog<span className="filter-search"><SearchRegular /><input value={search} onChange={event => updateSearch(event.currentTarget.value)} placeholder="Name, SKU, brand…" /></span></label>
        <fieldset className="category-filter"><legend>Categories</legend><button type="button" className={!selectedCategory ? 'is-selected' : ''} onClick={() => updateParams(params => params.delete('category'))}>All sample parts <span>{products.length}</span></button>{productCategories.map(category => <button type="button" key={category} className={selectedCategory === category ? 'is-selected' : ''} onClick={() => updateParams(params => { params.set('category', category); })}>{category}<span>{products.filter(item => item.category === category).length}</span></button>)}</fieldset>
      </aside>
      <section className="catalog-results" aria-label="Catalog results">
        <div className="vehicle-filter-bar"><div><VehicleCarRegular /><div><strong>Vehicle fitment</strong><small>Match by make, model and year</small></div></div><label><span className="sr-only">Vehicle make</span><select aria-label="Vehicle make" value={make} onChange={event => updateVehicle(event.currentTarget.value)}><option value="">All makes</option>{makes.map(item => <option key={item}>{item}</option>)}</select></label><label><span className="sr-only">Vehicle model</span><select aria-label="Vehicle model" value={model} disabled={!make} onChange={event => updateVehicle(make, event.currentTarget.value)}><option value="">All models</option>{models.map(item => <option key={item}>{item}</option>)}</select></label><label><span className="sr-only">Vehicle year</span><select aria-label="Vehicle year" value={year} disabled={!model} onChange={event => updateVehicle(make, model, event.currentTarget.value)}><option value="">All years</option>{years.map(item => <option key={item}>{item}</option>)}</select></label></div>
        <div className="catalog-active-filters"><p>Showing <strong>{filteredProducts.length}</strong> sample {filteredProducts.length === 1 ? 'part' : 'parts'}{make ? ` for ${[make, model, year].filter(Boolean).join(' ')}` : ''}{selectedCategory ? ` · ${selectedCategory}` : ''}</p><label>Sort<select aria-label="Sort products" value={searchParams.get('sort') === 'low' ? 'low' : 'featured'} onChange={event => updateParams(params => { if (event.currentTarget.value === 'low') params.set('sort', 'low'); else params.delete('sort'); })}><option value="featured">Featured</option><option value="low">Price: low to high</option></select></label></div>
        <ProductGrid items={searchParams.get('sort') === 'low' ? [...filteredProducts].sort((a, b) => a.priceZAR - b.priceZAR) : filteredProducts} onAddToCart={onAddToCart} onViewProduct={setSelectedProduct} />
      </section>
    </div>
    {selectedProduct && <ProductDetails product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={onAddToCart} />}
  </main>;
}

export function CartDrawer({ lines, onClose, onRemove, onQuantityChange }: { lines: CartLine[]; onClose: () => void; onRemove: (id: string) => void; onQuantityChange: (id: string, quantity: number) => void }) {
  const cartProducts = lines.flatMap(line => {
    const product = products.find(item => item.id === line.productId);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const total = cartProducts.reduce((sum, line) => sum + line.product.priceZAR * line.quantity, 0);
  const message = ['Hi UNLOCKED SA, I would like to enquire about:', ...cartProducts.map(({ product, quantity }) => `- ${quantity} × ${product.name} (SKU ${product.sku}) — ${money.format(product.priceZAR * quantity)} sample price`), `Sample subtotal: ${money.format(total)} (please confirm price, fitment and availability).`].join('\n');

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return <div className="drawer-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="cart-drawer-heading"><div><span className="store-kicker">YOUR ENQUIRY</span><h2 id="cart-title">Shopping cart <span>{lines.reduce((sum, line) => sum + line.quantity, 0)}</span></h2></div><button type="button" aria-label="Close shopping cart" onClick={onClose}><DismissRegular /></button></div>
      {cartProducts.length ? <>
        <div className="cart-items">{cartProducts.map(({ product, quantity }) => <article className="cart-item" key={product.id}><img src={asset(product.image)} alt="" /><div className="cart-item-info"><strong>{product.name}</strong><small>SKU {product.sku}</small><b>{money.format(product.priceZAR)}</b><label>Qty <input type="number" min="1" max="20" value={quantity} aria-label={`Quantity for ${product.name}`} onChange={event => onQuantityChange(product.id, Number(event.currentTarget.value))} /></label></div><button className="remove-item" type="button" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`}><DismissRegular /></button></article>)}</div>
        <div className="cart-summary"><div><span>Sample subtotal</span><strong>{money.format(total)}</strong></div><p>Final prices, stock, fitment and delivery costs will be confirmed by our team.</p><a className="button button-amber" href={`${whatsappUrl}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Send enquiry on WhatsApp <ArrowRightRegular aria-hidden="true" /></a><button type="button" className="continue-shopping" onClick={onClose}>Continue browsing</button></div>
      </> : <div className="cart-empty"><span><CartRegular /></span><h3>Your cart is ready for parts.</h3><p>Add a sample listing to build an enquiry for our team. No payment is taken online.</p><button className="button button-dark" type="button" onClick={onClose}>Browse catalog</button></div>}
    </aside>
  </div>;
}

