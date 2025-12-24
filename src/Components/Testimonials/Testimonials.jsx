import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Thompson",
    role: "Product Lead, UrbanGrid",
    avatar: "/profile_img_1.png",
    quote:
      "From our very first walkthrough, we could tell every inch of space had been thought through. It feels custom-made for how we live and work.",
  },
  {
    id: 2,
    name: "James Park",
    role: "Founder, Northline Studio",
    avatar: "/profile_img_2.png",
    quote:
      "The team translated a long wish list into a home that feels calm, intentional, and flexible — exactly what we needed.",
  },
  {
    id: 3,
    name: "Elena Martinez",
    role: "Design Director, Lumina",
    avatar: "/profile_img_3.png",
    quote:
      "Every project update was thoughtful and clear. The result is a space our friends and clients constantly compliment.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-slate-950 px-4 py-16 text-slate-50 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
          >
            What our{" "}
            <span className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
              residents
            </span>{" "}
            are saying.
          </h2>
          <p className="mt-3 text-sm text-slate-300/90 sm:text-base">
            We measure success by how people feel in their homes — grounded,
            inspired, and completely at ease.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex h-full flex-col justify-between rounded-3xl border border-slate-800/80 bg-slate-900/60 p-5 text-sm text-slate-200 shadow-lg shadow-slate-950/70"
            >
              <blockquote className="text-sm text-slate-200/90 sm:text-[15px]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-700/80"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-50">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


