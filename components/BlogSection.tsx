import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/data/blogPosts';

export function BlogSection() {
  return (
    <section id="blog" className="bg-accent py-16" aria-labelledby="blog-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Plant care wisdom</p>
            <h2 id="blog-heading" className="mt-2 text-3xl font-bold text-dark sm:text-4xl">
              Rooted in Balkan expertise.
            </h2>
          </div>
          <Link href="#" className="text-sm font-semibold text-primary hover:text-dark">
            View all tips <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3" role="list">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-dark/5 bg-white shadow-sm"
              role="listitem"
            >
              <div className="relative h-52">
                <Image src={post.image} alt={post.title} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-lg font-semibold text-dark">{post.title}</h3>
                <p className="text-sm text-dark/70">{post.excerpt}</p>
                <div className="mt-auto flex items-center justify-between text-xs text-dark/60">
                  <span>{post.readTime}</span>
                  <Link href={post.href} className="text-sm font-semibold text-primary hover:text-dark">
                    Keep reading →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
