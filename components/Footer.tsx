import Link from 'next/link';

const links = [
  { label: 'Shipping & Returns', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Accessibility', href: '#' }
];

export function Footer() {
  return (
    <footer className="bg-dark py-12" aria-label="Footer">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 text-accent sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">Balkan Bloom Nursery</p>
            <p className="mt-2 text-sm text-accent/70">
              Your trusted partner for resilient greenery tailored to Balkan spaces.
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm text-accent/70">
            <span>Follow us:</span>
            <a href="https://instagram.com" className="hover:text-white" aria-label="Instagram">
              Instagram
            </a>
            <a href="https://tiktok.com" className="hover:text-white" aria-label="TikTok">
              TikTok
            </a>
            <a href="https://facebook.com" className="hover:text-white" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-accent/60">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
        <p className="text-xs text-accent/50">© {new Date().getFullYear()} Balkan Bloom Nursery. All rights reserved.</p>
      </div>
    </footer>
  );
}
