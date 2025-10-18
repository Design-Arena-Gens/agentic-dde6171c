import Image from 'next/image';
import { testimonials } from '@/data/testimonials';

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-accent py-16" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Trusted across the Balkans</p>
            <h2 id="testimonials-heading" className="mt-2 text-3xl font-bold text-dark sm:text-4xl">
              Loved by plant parents from Ljubljana to Skopje.
            </h2>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3" role="list">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="relative flex h-full flex-col gap-4 rounded-3xl border border-dark/5 bg-white p-6 shadow-sm"
              role="listitem"
            >
              <div className="flex items-center gap-3">
                <span className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-primary/40">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
                <figcaption className="flex flex-col">
                  <span className="text-base font-semibold text-dark">{testimonial.name}</span>
                  <span className="text-xs text-dark/70">{testimonial.location}</span>
                </figcaption>
              </div>
              <blockquote className="text-sm text-dark/80">“{testimonial.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
