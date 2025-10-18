import Link from 'next/link';
import Image from 'next/image';

const highlights = [
  {
    id: 'delivery',
    title: '48h Delivery',
    description: 'Across Slovenia, Croatia, Serbia, Bosnia & Herzegovina, North Macedonia, and Montenegro.'
  },
  {
    id: 'sustainable',
    title: 'Sustainable Packaging',
    description: 'Reusable wooden crates and moisture-safe wraps keep your plants thriving.'
  },
  {
    id: 'support',
    title: 'Multilingual Support',
    description: 'Chat with horticulturists in Bosnian, Croatian, Serbian, Slovenian, and English.'
  }
];

export function Hero() {
  return (
    <section className="bg-hero-pattern bg-cover bg-center text-white" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Balkan Botanical Excellence</p>
          <h1 id="hero-heading" className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Lush nursery plants, curated for Balkan climates and delivered with care.
          </h1>
          <p className="mt-6 text-lg text-accent/90 sm:max-w-lg">
            From Adriatic balconies to city apartments, Balkan Bloom Nursery hand-selects resilient greens that
            thrive in our diverse microclimates. Discover your next statement plant with eco-conscious packaging
            and expert support.
          </p>
          <div className="mt-8 flex flex-wrap gap-4" role="group" aria-label="Primary actions">
            <Link
              href="#products"
              className="rounded-full bg-secondary px-8 py-3 text-base font-semibold text-dark transition hover:-translate-y-1 hover:bg-white focus-visible:bg-white"
            >
              Shop Now
            </Link>
            <Link
              href="#categories"
              className="rounded-full border border-white/70 px-8 py-3 text-base font-semibold text-white transition hover:-translate-y-1 hover:bg-white hover:text-dark focus-visible:bg-white focus-visible:text-dark"
            >
              Explore Collections
            </Link>
          </div>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3" aria-label="Key benefits">
            {highlights.map((highlight) => (
              <div key={highlight.id} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <dt className="text-sm font-semibold uppercase tracking-wide text-secondary">
                  {highlight.title}
                </dt>
                <dd className="mt-2 text-sm text-accent/90">{highlight.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative hidden min-h-[24rem] overflow-hidden rounded-3xl shadow-2xl shadow-dark/40 md:block" aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1465400325222-20891cb86f6c?auto=format&fit=crop&w=1200&q=80"
            alt="Selection of lush green nursery plants"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
