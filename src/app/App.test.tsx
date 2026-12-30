import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { FluentProvider, createLightTheme, type BrandVariants } from '@fluentui/react-components';
import App from './App';

const ramp: BrandVariants = {
  10:'#061a33',20:'#09284c',30:'#0d315c',40:'#103968',50:'#123b70',60:'#194b83',70:'#245b96',80:'#326ba8',
  90:'#447db8',100:'#5d91c6',110:'#79a6d2',120:'#98bbde',130:'#b5cfe9',140:'#cfe0f2',150:'#e3edf8',160:'#f2f7fc'
};
function renderAt(path: string) {
  return render(<FluentProvider theme={createLightTheme(ramp)}><MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></MemoryRouter></FluentProvider>);
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('UNLOCKED SA routes and key interactions', () => {
  it.each([
    ['/', 'Keys, remotes and locksmith tools in Randburg'],
    ['/services', 'Every key service, under one roof.'],
    ['/about', 'Your locksmith, on the spot or in the shop.'],
    ['/emergency-locksmith', 'Locked out'],
    ['/products', 'Find your next key or part.'],
    ['/safes', 'We open all kinds of safes.'],
    ['/faq', 'Frequently asked questions.'],
    ['/contact', 'Locked out']
  ])('renders %s', (path, heading) => {
    renderAt(path);
    expect(screen.getAllByRole('heading', { name: new RegExp(heading, 'i') }).length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  });

  it('routes the primary catalog action to products', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: /browse catalog/i })).toHaveAttribute('href', '/products');
  });

  it('keeps the vehicle-finder action on the current HashRouter route', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(screen.getByRole('button', { name: /shop by vehicle/i }));
    expect(screen.getByRole('heading', { name: /Keys, remotes and locksmith tools in Randburg/i })).toBeInTheDocument();
  });

  it('uses the correct visible phone number and telephone href', () => {
    renderAt('/contact');
    const phoneLink = screen.getByRole('link', { name: /call \+27 81 539 5646/i });
    expect(phoneLink).toHaveAttribute('href', 'tel:+27815395646');
    expect(screen.getAllByText('+27 81 539 5646').length).toBeGreaterThan(0);
  });

  it('opens and closes the mobile navigation with accessible state', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await user.click(menuButton);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toHaveClass('is-open');
    await user.click(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: 'FAQ' }));
    expect(await screen.findByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('heading', { name: 'Frequently asked questions.' })).toBeInTheDocument();
  });

  it('expands FAQ answers using native accessible disclosures', async () => {
    const user = userEvent.setup();
    renderAt('/faq');
    const disclosure = screen.getByText('Where is the key shop?');
    await user.click(disclosure);
    expect(screen.getByText(/Astron Energy Rabie Street, 116 Rabie Street/)).toBeVisible();
  });

  it('shows a not-found page for unknown routes', () => {
    renderAt('/not-a-route');
    expect(screen.getByRole('heading', { name: 'This page is out of reach.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/');
  });

  it('updates catalog browser and Open Graph metadata', () => {
    renderAt('/products');
    expect(document.title).toBe('Automotive Key & Supplies Catalog | UNLOCKED SA');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(/replacement car keys/i);
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', 'Automotive Key & Supplies Catalog | UNLOCKED SA');
    expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute('content', '/assets/unlocked-sa-social-cover.png');
  });

  it('shows all safe photos, catalogue download and safe-opening metadata', () => {
    renderAt('/safes');
    expect(document.title).toBe('Safe Opening Specialists | UNLOCKED SA');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(/safe opening/i);
    expect(screen.getByRole('navigation', { name: 'Main navigation' }).querySelector('a[href="/safes"]')).toHaveAttribute('aria-current', 'page');
    const photos = screen.getAllByRole('img');
    expect(photos).toHaveLength(11);
    expect(photos.every(photo => photo.getAttribute('alt') && photo.getAttribute('loading') === 'lazy')).toBe(true);
    expect(screen.getByRole('link', { name: /download catalogue/i })).toHaveAttribute('href', '/assets/safes/Unlocked-SA-Catalogue.pdf');
    expect(screen.getByRole('link', { name: /whatsapp: \+27 81 539 5646/i })).toHaveAttribute('href', 'https://wa.me/27815395646');
    expect(screen.queryByText(/email/i)).not.toBeInTheDocument();
  });

  it('shows the provided brand assets, key shop address and storefront hero', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: 'UNLOCKED SA home' }).querySelector('img')).toHaveAttribute('src', '/assets/unlocked-sa-logo-mark.svg');
    expect(screen.getAllByText(/116 Rabie Street, Fontainebleau/).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /whatsapp support/i })).toHaveAttribute('href', 'https://wa.me/27815395646');
    expect(screen.getByRole('img', { name: /key wall and locksmith tools/i })).toHaveAttribute('src', '/assets/banners/00-hero.jpg');
  });

  it('pairs each supplied vehicle logo with its matching brand link', () => {
    renderAt('/');
    const logos = screen.getAllByRole('link').filter(link => link.classList.contains('brand-tile'));
    expect(logos).toHaveLength(10);
    for (const [name, logo] of [
      ['Volkswagen', 'volkswagen'],
      ['Toyota', 'toyota'],
      ['Ford', 'ford'],
      ['BMW', 'bmw'],
      ['Mercedes-Benz', 'mercedes-benz'],
      ['Hyundai', 'hyundai'],
      ['Kia', 'kia'],
      ['Audi', 'audi'],
      ['Nissan', 'nissan'],
      ['Mazda', 'mazda']
    ]) {
      const brandLink = logos.find(link => link.textContent?.includes(name));
      expect(brandLink).toHaveAttribute('href', `/products?make=${encodeURIComponent(name)}`);
      expect(brandLink?.querySelector('img')?.getAttribute('src')).toMatch(new RegExp(`/assets/vehicle-brands/${logo}\\.png$`));
    }
  });

  it('opens the tenant assistant and marks deterministic API transport accurately', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        reply: 'Please share your location.',
        job: { service: 'Lockout', urgency: 'Standard' },
        trace_id: 'trace-test',
        transport: 'deterministic_fallback',
        mode: 'server_fixture'
      })
    });
    vi.stubGlobal('fetch', fetchMock);
    renderAt('/');
    await user.click(screen.getByRole('button', { name: 'Ask UNLOCKED SA' }));
    const dialog = screen.getByRole('dialog', { name: 'UNLOCKED SA' });
    expect(within(dialog).getByRole('link', { name: '10111' })).toHaveAttribute('href', 'tel:10111');
    await user.type(within(dialog).getByRole('textbox', { name: 'Describe what you need' }), 'I am locked out in Randburg');
    await user.click(within(dialog).getByRole('button', { name: 'Send message' }));
    expect(await within(dialog).findByText('API · deterministic fallback')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith('/api/assistant/chat', expect.objectContaining({ method: 'POST' }));
    expect(within(dialog).getByText('Lockout')).toBeInTheDocument();
  });

  it('keeps the assistant usable with a truthful local fallback when API is unavailable', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    renderAt('/');
    await user.click(screen.getByRole('button', { name: 'Ask UNLOCKED SA' }));
    const dialog = screen.getByRole('dialog', { name: 'UNLOCKED SA' });
    await user.type(within(dialog).getByRole('textbox', { name: 'Describe what you need' }), 'My child is trapped in a car');
    await user.click(within(dialog).getByRole('button', { name: 'Send message' }));
    expect(await within(dialog).findByText('Local fallback · request failed')).toBeInTheDocument();
    expect(within(dialog).getByText(/call 10111 or 112 now/i)).toBeInTheDocument();
  });

  it('closes the assistant with Escape and restores focus to its launcher', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const launcher = screen.getByRole('button', { name: 'Ask UNLOCKED SA' });
    await user.click(launcher);
    expect(screen.getByRole('dialog', { name: 'UNLOCKED SA' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'UNLOCKED SA' })).not.toBeInTheDocument();
    expect(launcher).toHaveFocus();
  });

  it('filters catalog listings from the header search suggestions', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.type(screen.getByRole('searchbox', { name: /search products/i }), 'USA-KEY-001');
    await user.click(screen.getByRole('button', { name: /Remote key replacement USA-KEY-001/i }));
    expect(await screen.findByText('01')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View Remote key replacement details' })).toBeInTheDocument();
    expect(screen.getByText((_, element) => element?.textContent === 'Showing 1 sample part')).toBeInTheDocument();
  });

  it('shows the product fitment details and prefilled WhatsApp enquiry', async () => {
    const user = userEvent.setup();
    renderAt('/products');
    await user.click(screen.getByRole('button', { name: 'View Remote key replacement details' }));
    expect(screen.getByRole('dialog', { name: 'Remote key replacement' })).toBeInTheDocument();
    const dialog = screen.getByRole('dialog', { name: 'Remote key replacement' });
    expect(within(dialog).getByText('Volkswagen')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /not sure if this fits/i })).toHaveAttribute('href', expect.stringContaining(encodeURIComponent('USA-KEY-001')));
  });

  it('adds sample products to the enquiry cart and updates its live count', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(screen.getByRole('button', { name: 'Add Remote key replacement to enquiry cart' }));
    expect(screen.getByRole('dialog', { name: /shopping cart 1/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /send enquiry on whatsapp/i })).toHaveAttribute('href', expect.stringContaining('wa.me/27815395646'));
    await user.click(screen.getByRole('button', { name: /close shopping cart/i }));
    expect(screen.getByRole('button', { name: /open enquiry cart with 1 item/i })).toBeInTheDocument();
  });

  it('narrows catalog listings by vehicle make, model and year', async () => {
    const user = userEvent.setup();
    renderAt('/products');
    expect(screen.getByRole('heading', { name: /Find your next key or part/i })).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Vehicle make' }), 'Volkswagen');
    expect(screen.getByRole('heading', { name: /Find your next key or part/i })).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Vehicle model' }), 'Polo');
    expect(screen.getByRole('heading', { name: /Find your next key or part/i })).toBeInTheDocument();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Vehicle year' }), '2018');
    expect(screen.getByText((_, element) => element?.textContent === 'Showing 1 sample part for Volkswagen Polo 2018')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'View Remote key replacement details' })).toBeInTheDocument();
  });
});
