import { afterEach, describe, expect, it } from 'vitest';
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

afterEach(() => cleanup());

describe('UNLOCKED SA routes and key interactions', () => {
  it.each([
    ['/', 'Locked out'],
    ['/services', 'Every key service, under one roof.'],
    ['/about', 'Your locksmith, on the spot or in the shop.'],
    ['/emergency-locksmith', 'Locked out'],
    ['/products', 'From simple blades to smart keys.'],
    ['/faq', 'Frequently asked questions.'],
    ['/contact', 'Locked out']
  ])('renders %s', (path, heading) => {
    renderAt(path);
    expect(screen.getAllByRole('heading', { name: new RegExp(heading, 'i') }).length).toBeGreaterThan(0);
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  });

  it('routes the primary View Services action to services', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: /see all services/i })).toHaveAttribute('href', '/services');
  });

  it('uses the correct visible phone number and telephone href', () => {
    renderAt('/contact');
    const phoneLink = screen.getByRole('link', { name: /call \+27 81 539 5646/i });
    expect(phoneLink).toHaveAttribute('href', 'tel:+27815395646');
    expect(screen.getByRole('link', { name: 'Call now' })).toHaveAttribute('href', 'tel:+27815395646');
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

  it('updates page-specific browser and Open Graph metadata', () => {
    renderAt('/products');
    expect(document.title).toBe('Car Keys, House Keys & Key Cutting | UNLOCKED SA');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(/key cutting/i);
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', 'Car Keys, House Keys & Key Cutting | UNLOCKED SA');
    expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute('content', '/Unlocked-SA/assets/unlocked-sa-social-cover.png');
  });

  it('shows the provided brand assets and verified key shop address', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: 'UNLOCKED SA home' }).querySelector('img')).toHaveAttribute('src', '/Unlocked-SA/assets/unlocked-sa-logo-mark.svg');
    expect(screen.getAllByText(/116 Rabie Street, Fontainebleau/).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /whatsapp us/i })[0]).toHaveAttribute('href', 'https://wa.me/27815395646');
    expect(screen.getByRole('img', { name: /mobile locksmith workshop van/i })).toHaveAttribute('src', '/Unlocked-SA/assets/mobile-workshop-interior.jpg');
  });
});
