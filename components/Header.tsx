'use client';

import { ShoppingCartIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-accent/90 backdrop-blur shadow-lg' : 'bg-accent'
      }`}
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center gap-2" aria-label="Balkan Bloom home">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white">
            BB
          </span>
          <span className="text-xl font-semibold text-dark">Balkan Bloom Nursery</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-dark/80 lg:flex" aria-label="Main menu">
          <Link href="#categories" className="hover:text-primary focus-visible:text-primary">
            Categories
          </Link>
          <Link href="#products" className="hover:text-primary focus-visible:text-primary">
            Shop
          </Link>
          <Link href="#testimonials" className="hover:text-primary focus-visible:text-primary">
            Testimonials
          </Link>
          <Link href="#blog" className="hover:text-primary focus-visible:text-primary">
            Plant Care
          </Link>
          <Link href="#contact" className="hover:text-primary focus-visible:text-primary">
            Contact
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          <label htmlFor="site-search" className="sr-only">
            Search plants
          </label>
          <div className="relative hidden w-full max-w-xs sm:block">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-dark/50">
              <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <input
              id="site-search"
              type="search"
              placeholder="Search Balkan plants..."
              className="w-full rounded-full border border-dark/10 bg-white py-2 pl-10 pr-4 text-sm text-dark placeholder:text-dark/40 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <button
            type="button"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white text-dark transition hover:bg-primary/10"
            aria-label="Open shopping cart"
          >
            <ShoppingCartIcon className="h-6 w-6" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-white">
              2
            </span>
          </button>
        </div>
      </div>
      <div className="px-4 pb-4 sm:px-6 lg:hidden">
        <input
          id="mobile-search"
          type="search"
          placeholder="Search Balkan plants..."
          className="w-full rounded-full border border-dark/10 bg-white py-2 pl-4 pr-10 text-sm text-dark placeholder:text-dark/40 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/40"
          aria-label="Search plants"
        />
      </div>
    </header>
  );
}
