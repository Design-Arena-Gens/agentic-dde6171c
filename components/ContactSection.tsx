'use client';

import { useForm } from 'react-hook-form';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
  deliveryCity: string;
}

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm<ContactFormData>({ mode: 'onBlur' });

  const onSubmit = (data: ContactFormData) => {
    console.log('Contact form submission', data);
    reset();
  };

  return (
    <section id="contact" className="bg-white py-16" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">We are here to help</p>
          <h2 id="contact-heading" className="mt-2 text-3xl font-bold text-dark sm:text-4xl">
            Let’s plan your next green corner.
          </h2>
          <p className="mt-4 text-sm text-dark/70">
            Ask about availability, bespoke arrangements, or corporate gifting. Response guaranteed within one
            business day.
          </p>
          <div className="mt-8 space-y-4 text-sm text-dark/80" aria-label="Contact details">
            <p>
              <span className="font-semibold">Phone:</span> +381 62 123 4567 (Viber & WhatsApp)
            </p>
            <p>
              <span className="font-semibold">Email:</span> hello@balkanbloom.com
            </p>
            <p>
              <span className="font-semibold">Warehouse:</span> Ljubljana, Slovenia · Belgrade, Serbia
            </p>
          </div>
          <div className="mt-8 rounded-3xl bg-accent p-6" role="status" aria-live="polite">
            {isSubmitSuccessful ? (
              <p className="text-sm font-semibold text-primary">Thank you! We will reach out shortly.</p>
            ) : (
              <p className="text-sm text-dark/70">
                Orders over €120 qualify for complimentary repotting and soil mix tailored to your city’s climate.
              </p>
            )}
          </div>
        </div>
        <form
          className="space-y-6 rounded-3xl border border-dark/5 bg-accent p-6 shadow-sm"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-describedby="contact-form-description"
        >
          <p id="contact-form-description" className="text-sm text-dark/70">
            Fields marked with * are required.
          </p>
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-dark">
              Full name *
            </label>
            <input
              id="name"
              type="text"
              {...register('name', { required: 'Name is required.' })}
              className="mt-2 w-full rounded-xl border border-dark/10 bg-white py-3 px-4 text-sm text-dark"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p role="alert" className="mt-1 text-xs text-secondary">
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-dark">
              Email *
            </label>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'Email is required.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address.'
                }
              })}
              className="mt-2 w-full rounded-xl border border-dark/10 bg-white py-3 px-4 text-sm text-dark"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs text-secondary">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="deliveryCity" className="text-sm font-semibold text-dark">
              Delivery city *
            </label>
            <input
              id="deliveryCity"
              type="text"
              {...register('deliveryCity', { required: 'Delivery city is required.' })}
              className="mt-2 w-full rounded-xl border border-dark/10 bg-white py-3 px-4 text-sm text-dark"
              aria-invalid={Boolean(errors.deliveryCity)}
            />
            {errors.deliveryCity && (
              <p role="alert" className="mt-1 text-xs text-secondary">
                {errors.deliveryCity.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-semibold text-dark">
              How can we help? *
            </label>
            <textarea
              id="message"
              rows={4}
              {...register('message', { required: 'Please share a message.' })}
              className="mt-2 w-full rounded-xl border border-dark/10 bg-white py-3 px-4 text-sm text-dark"
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && (
              <p role="alert" className="mt-1 text-xs text-secondary">
                {errors.message.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white transition hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-secondary"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
