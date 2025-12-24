import React from "react";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-slate-950 px-4 py-16 text-slate-50 sm:py-20 lg:py-24"
    >
      <div className="container flex flex-col gap-12 md:flex-row md:items-center">
        <div className="relative mx-auto max-w-md md:max-w-none md:w-1/2">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-linear-to-tr from-sky-500/10 via-indigo-500/5 to-emerald-400/5 blur-3xl" />
          <div className="overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-2xl shadow-slate-950/80">
            <img
              src="/brand_img.png"
              alt="Interior detail showcasing the DreamHomes design language"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>

        <div className="mx-auto max-w-xl space-y-6 md:w-1/2">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              About us
            </p>
            <h2
              id="about-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
            >
              Crafting spaces that feel{" "}
              <span className="bg-linear-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                effortless
              </span>{" "}
              to live in.
            </h2>
            <p className="text-sm text-slate-300/90 sm:text-base">
              We blend architecture, interior design, and technology to create
              homes that are as intuitive as they are beautiful. From the first
              sketch to the final key handover, our team obsesses over every
              detail so you never have to.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-6 text-sm text-slate-200 sm:gap-8">
            <div>
              <dt className="text-3xl font-semibold text-sky-300 sm:text-4xl">
                10+
              </dt>
              <dd className="mt-1 text-slate-400">Years of excellence</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold text-sky-300 sm:text-4xl">
                25+
              </dt>
              <dd className="mt-1 text-slate-400">Ongoing projects</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold text-sky-300 sm:text-4xl">
                20M+
              </dt>
              <dd className="mt-1 text-slate-400">Sq. ft. delivered</dd>
            </div>
            <div>
              <dt className="text-3xl font-semibold text-sky-300 sm:text-4xl">
                4.9
              </dt>
              <dd className="mt-1 text-slate-400">Average client rating</dd>
            </div>
          </dl>

          <p className="text-sm text-slate-300/90 sm:text-base">
            Whether it&apos;s a compact city studio or a sprawling family
            retreat, we approach every space with the same mindset: it should
            feel like it was designed just for you — because it is.
          </p>

          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-slate-100 px-5 py-2 font-semibold text-slate-950 shadow-sm shadow-slate-900/40 transition hover:bg-sky-100"
            >
              Browse our work
            </a>
            <button className="inline-flex items-center justify-center rounded-full border border-slate-600 px-5 py-2 font-medium text-slate-100 transition hover:border-sky-400 hover:text-sky-100">
              Learn more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
