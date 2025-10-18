const cities = ['Ljubljana', 'Zagreb', 'Belgrade', 'Sarajevo', 'Podgorica', 'Skopje', 'Pristina'];

export function DeliveryMap() {
  return (
    <section className="bg-accent py-16" aria-labelledby="delivery-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">Delivery network</p>
            <h2 id="delivery-heading" className="mt-2 text-3xl font-bold text-dark sm:text-4xl">
              Sustainable deliveries across the Balkans.
            </h2>
            <p className="mt-4 text-sm text-dark/70">
              Climate-controlled vans covering major cities twice weekly. Rural deliveries coordinated through local
              partner nurseries to reduce transit stress.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" role="list">
              {cities.map((city) => (
                <span
                  key={city}
                  role="listitem"
                  className="inline-flex items-center rounded-full border border-primary/40 bg-white px-4 py-1 text-xs font-semibold text-dark"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-dark/5 shadow-sm">
            <iframe
              title="Balkan delivery coverage map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=12.0%2C39.5%2C27.0%2C46.8&layer=mapnik&marker=43.9%2C19.9"
              className="h-[400px] w-full"
              aria-label="Map showing delivery coverage across the Balkan region"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
