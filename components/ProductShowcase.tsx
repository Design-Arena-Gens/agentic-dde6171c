'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { products, type Product, type ProductCategory } from '@/data/products';
import { RadioGroup } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { SparklesIcon } from '@heroicons/react/24/solid';

const categories: (ProductCategory | 'All')[] = [
  'All',
  'Indoor Foliage',
  'Flowering Garden',
  'Mediterranean',
  'Herbs',
  'Succulents',
  'Trees & Shrubs'
];

const sortOptions = [
  { id: 'featured', name: 'Featured', comparator: (a: Product, b: Product) => b.rating - a.rating },
  { id: 'price-low', name: 'Price: Low to High', comparator: (a: Product, b: Product) => a.price - b.price },
  { id: 'price-high', name: 'Price: High to Low', comparator: (a: Product, b: Product) => b.price - a.price },
  { id: 'reviews', name: 'Best reviewed', comparator: (a: Product, b: Product) => b.reviews - a.reviews }
] as const;

export function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
  const [sortId, setSortId] = useState<(typeof sortOptions)[number]['id']>('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [lightFilter, setLightFilter] = useState<'All' | Product['light']>('All');

  const filtered = useMemo(() => {
    return products
      .filter((product) => (activeCategory === 'All' ? true : product.category === activeCategory))
      .filter((product) => (onlyInStock ? product.inStock : true))
      .filter((product) => (lightFilter === 'All' ? true : product.light === lightFilter))
      .sort((a, b) => sortOptions.find((option) => option.id === sortId)?.comparator(a, b) ?? 0);
  }, [activeCategory, sortId, onlyInStock, lightFilter]);

  return (
    <section id="products" className="bg-white py-16" aria-labelledby="products-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
          <aside className="lg:w-64" aria-label="Product filters">
            <h2 id="products-heading" className="text-3xl font-bold text-dark">
              Balkan-grown favorites
            </h2>
            <p className="mt-3 text-sm text-dark/70">
              Filter by collection, light preference, and availability to find the perfect match for your space.
            </p>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-dark/80">Category</h3>
                <div className="mt-3 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Filter by category">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={clsx(
                        'rounded-full border px-3 py-2 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-primary',
                        activeCategory === category
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-dark/10 text-dark hover:border-primary hover:text-primary'
                      )}
                      aria-pressed={activeCategory === category}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-dark/80">Sort</h3>
                <RadioGroup value={sortId} onChange={setSortId}>
                  <RadioGroup.Label className="sr-only">Sort products</RadioGroup.Label>
                  <div className="mt-2 space-y-2">
                    {sortOptions.map((option) => (
                      <RadioGroup.Option
                        key={option.id}
                        value={option.id}
                        className={({ checked }) =>
                          clsx(
                            'flex cursor-pointer items-center justify-between rounded-xl border px-3 py-3 text-sm transition focus-visible:ring-2 focus-visible:ring-primary',
                            checked ? 'border-primary bg-primary/10 text-primary' : 'border-dark/10 text-dark'
                          )
                        }
                      >
                        {({ checked }) => (
                          <>
                            <span>{option.name}</span>
                            {checked ? (
                              <SparklesIcon className="h-5 w-5 text-primary" aria-hidden="true" />
                            ) : (
                              <span className="sr-only">Not selected</span>
                            )}
                          </>
                        )}
                      </RadioGroup.Option>
                    ))}
                  </div>
                </RadioGroup>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-dark/80">Light needs</h3>
                <select
                  className="mt-2 w-full rounded-xl border border-dark/10 bg-accent py-2 px-3 text-sm text-dark"
                  value={lightFilter}
                  onChange={(event) => setLightFilter(event.target.value as typeof lightFilter)}
                  aria-label="Filter by light requirements"
                >
                  <option value="All">All light conditions</option>
                  <option value="Full Sun">Full sun</option>
                  <option value="Partial Shade">Partial shade</option>
                  <option value="Shade">Shade</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="in-stock"
                  type="checkbox"
                  className="h-5 w-5 rounded border-dark/20 text-primary focus:ring-primary"
                  checked={onlyInStock}
                  onChange={(event) => setOnlyInStock(event.target.checked)}
                />
                <label htmlFor="in-stock" className="text-sm text-dark">
                  Show only in-stock plants
                </label>
              </div>
            </div>
          </aside>
          <div className="flex-1">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3" role="list">
              <AnimatePresence mode="popLayout">
                {filtered.map((product) => (
                  <motion.article
                    layout
                    key={product.id}
                    role="listitem"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-dark/5 bg-accent shadow-sm focus-within:ring-2 focus-within:ring-primary"
                  >
                    <div className="relative h-56">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-dark">
                        {product.light}
                      </div>
                      {!product.inStock && (
                        <div className="absolute inset-0 flex items-center justify-center bg-dark/70 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
                          Waitlist
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div>
                        <h3 className="text-lg font-semibold text-dark">{product.name}</h3>
                        <p className="mt-1 text-sm text-dark/70">{product.description}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <p className="text-lg font-bold text-primary">€{product.price}</p>
                        <p className="text-xs font-medium text-dark/70" aria-label={`${product.rating} stars based on ${product.reviews} reviews`}>
                          ⭐ {product.rating} ({product.reviews})
                        </p>
                      </div>
                      <button
                        type="button"
                        className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-secondary disabled:bg-dark/30"
                        disabled={!product.inStock}
                        aria-disabled={!product.inStock}
                      >
                        {product.inStock ? 'Add to cart' : 'Join waitlist'}
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
