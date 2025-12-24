import React from "react";

export const Hero = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[url('/header_img.png')] bg-cover bg-center"
    >
      <div className="absolute inset-0 bg-slate-950/70" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-20 pt-28 text-slate-50 sm:pt-32 md:flex-row md:items-center md:pb-24 lg:gap-16 lg:pt-36">
        <div className="space-y-6 md:w-1/2">
          <p className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-3 py-1 text-xs font-medium text-sky-200 ring-1 ring-slate-700/70 backdrop-blur">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
            Premium modern living made simple
          </p>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Explore homes that{" "}
              <span className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                fit your dreams
              </span>
            </h1>
            <p className="max-w-xl text-sm text-slate-200/80 sm:text-base">
              Discover curated spaces in the city&apos;s most vibrant
              neighborhoods. Thoughtfully designed, move-in ready, and tailored
              to how you actually live.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-2.5 font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-600 px-6 py-2.5 font-medium text-slate-50/90 transition hover:border-sky-400 hover:text-sky-100"
            >
              Book a call
            </a>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-4 text-xs text-slate-200/80 sm:text-sm md:mt-6">
            <div>
              <dt className="font-semibold text-slate-50">10+ years</dt>
              <dd className="text-slate-300/80">Designing elevated spaces</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-50">25+ projects</dt>
              <dd className="text-slate-300/80">Delivered across the city</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-50">4.9 rating</dt>
              <dd className="text-slate-300/80">Average client satisfaction</dd>
            </div>
          </dl>
        </div>

        <div className="md:w-1/2">
          <div className="relative mx-auto max-w-md rounded-3xl bg-slate-900/60 p-5 shadow-2xl shadow-slate-950/80 ring-1 ring-slate-800/80 backdrop-blur">
            <div className="mb-4 flex items-center justify-between text-xs text-slate-300/80">
              <span>Featured home</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-800/70 px-2 py-0.5 text-[11px] font-medium text-sky-200">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available now
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-800/90">
              <img
                src="/project_img_1.jpg"
                alt="Warm, modern living room with large windows and soft lighting"
                className="h-52 w-full object-cover sm:h-64"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 text-xs text-slate-200/80 sm:text-sm">
              <div>
                <p className="font-semibold text-slate-50">Skyline Loft, D3</p>
                <p className="text-slate-400">2 bed · 2 bath · 1280 sq ft</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-50">$480,000</p>
                <p className="text-slate-400">from $1,950 / month</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
