import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/data/categories';

export function CategorySection() {
  return (
    <section id="categories" className="bg-accent py-16" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Curated Collections</p>
            <h2 id="categories-heading" className="mt-2 text-3xl font-bold text-dark sm:text-4xl">
              Browse plants by lifestyle fit.
            </h2>
          </div>
          <Link href="#products" className="text-sm font-semibold text-primary hover:text-dark">
            View all plants <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" role="list">
          {categories.map((category) => (
            <article
              key={category.id}
              className="group relative overflow-hidden rounded-3xl border border-dark/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-primary"
              role="listitem"
            >
              <div className="relative h-48">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <h3 className="text-xl font-semibold text-dark">{category.name}</h3>
                <p className="text-sm text-dark/70">{category.description}</p>
                <Link
                  href="#products"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3"
                >
                  Shop collection <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
