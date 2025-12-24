import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-slate-950 px-4 py-16 text-slate-50 sm:py-20 lg:py-24"
    >
      <div className="container grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
          >
            Ready to{" "}
            <span className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
              start your next chapter
            </span>
            ?
          </h2>
          <p className="max-w-xl text-sm text-slate-300/90 sm:text-base">
            Share a few details about what you&apos;re looking for and our team
            will respond within one business day with curated options and a
            clear next step.
          </p>

          <div className="grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4">
              <p className="text-xs font-semibold text-slate-400">Email</p>
              <a
                href="mailto:hello@dreamhomes.studio"
                className="mt-1 inline-block text-sm font-medium text-sky-200 hover:text-sky-100"
              >
                hello@dreamhomes.studio
              </a>
            </div>
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4">
              <p className="text-xs font-semibold text-slate-400">Phone</p>
              <a
                href="tel:+11234567890"
                className="mt-1 inline-block text-sm font-medium text-sky-200 hover:text-sky-100"
              >
                +1 (123) 456-7890
              </a>
            </div>
          </div>
        </div>

        <form
          className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-xl shadow-slate-950/70"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor="name"
                className="block text-xs font-medium text-slate-200"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className="block w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-400/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/70"
                placeholder="Alex Johnson"
              />
            </div>
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor="email"
                className="block text-xs font-medium text-slate-200"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="block w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-400/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/70"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-sm">
            <label
              htmlFor="budget"
              className="block text-xs font-medium text-slate-200"
            >
              Approximate budget
            </label>
            <input
              id="budget"
              name="budget"
              type="text"
              className="block w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-400/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/70"
              placeholder="$400,000 – $600,000"
            />
          </div>

          <div className="space-y-1.5 text-sm">
            <label
              htmlFor="message"
              className="block text-xs font-medium text-slate-200"
            >
              How can we help?
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="block w-full resize-none rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-sky-400/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/70"
              placeholder="Tell us about your ideal home, location preferences, and timing."
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/40 transition hover:bg-sky-400"
            >
              Send message
            </button>
            <p className="text-[11px] text-slate-400 sm:max-w-xs">
              By submitting this form you agree to our processing your
              information in line with our privacy policy.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;


