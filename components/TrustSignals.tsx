const badges = [
  {
    id: 'secure-payment',
    label: 'Secure Payments',
    description: 'Verified Visa, Mastercard, and PayPal with 256-bit encryption.'
  },
  {
    id: 'certified',
    label: 'Certified Nurseries',
    description: 'Sourced from EU-certified growers complying with phytosanitary rules.'
  },
  {
    id: 'carbon-neutral',
    label: 'Carbon Neutral Delivery',
    description: 'Offset deliveries using regional reforestation projects.'
  }
];

export function TrustSignals() {
  return (
    <section className="bg-dark py-12 text-accent" aria-label="Trust and certifications">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        {badges.map((badge) => (
          <div key={badge.id} className="flex flex-1 flex-col gap-2 text-center sm:text-left">
            <span className="text-lg font-semibold text-white">{badge.label}</span>
            <p className="text-sm text-accent/80">{badge.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
