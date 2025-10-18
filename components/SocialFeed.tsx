import Image from 'next/image';

const socials = [
  {
    id: 'instagram-1',
    platform: 'Instagram',
    handle: '@balkanbloom',
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80',
    description: 'Greenhouse tour in Novi Sad with new monstera arrivals.'
  },
  {
    id: 'instagram-2',
    platform: 'Instagram',
    handle: '@balkanbloom',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
    description: 'Sustainable packaging station ready for weekend deliveries.'
  },
  {
    id: 'tiktok-1',
    platform: 'TikTok',
    handle: '@balkanbloom',
    image:
      'https://images.unsplash.com/photo-1456274964480-754d0f3f1321?auto=format&fit=crop&w=600&q=80',
    description: 'Quick tip: watering schedule for Mediterranean herbs.'
  }
];

export function SocialFeed() {
  return (
    <section className="bg-white py-16" aria-labelledby="social-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Community</p>
            <h2 id="social-heading" className="mt-2 text-3xl font-bold text-dark sm:text-4xl">
              Follow our greenhouse stories.
            </h2>
          </div>
          <a
            href="https://instagram.com"
            className="text-sm font-semibold text-primary hover:text-dark"
            aria-label="Follow Balkan Bloom Nursery on Instagram"
          >
            @balkanbloom
          </a>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3" role="list">
          {socials.map((social) => (
            <article
              key={social.id}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-dark/5 bg-accent"
              role="listitem"
            >
              <div className="relative h-56">
                <Image src={social.image} alt={social.description} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-dark/60">{social.platform}</span>
                <p className="text-sm text-dark/80">{social.description}</p>
                <span className="mt-auto text-sm font-semibold text-primary">{social.handle}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
