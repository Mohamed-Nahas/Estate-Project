import React from "react";

const projects = [
  {
    id: 1,
    title: "Skyline Loft Collection",
    location: "Downtown District 3",
    image: "/project_img_1.jpg",
    tag: "Urban living",
  },
  {
    id: 2,
    title: "Courtyard Residences",
    location: "North Garden Quarter",
    image: "/project_img_2.jpg",
    tag: "Family homes",
  },
  {
    id: 3,
    title: "Aurora Towers",
    location: "East Riverfront",
    image: "/project_img_3.jpg",
    tag: "High-rise luxury",
  },
  {
    id: 4,
    title: "Harborline Villas",
    location: "Bayfront Promenade",
    image: "/project_img_4.jpg",
    tag: "Waterfront",
  },
  {
    id: 5,
    title: "Studio+ Microhomes",
    location: "Creative District",
    image: "/project_img_5.jpg",
    tag: "Compact living",
  },
  {
    id: 6,
    title: "Horizon Park Homes",
    location: "Westside Greenbelt",
    image: "/project_img_6.jpg",
    tag: "Parks & greens",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-slate-950 px-4 py-16 text-slate-50 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
            >
              Spaces that feel considered from{" "}
              <span className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
                every angle
              </span>
              .
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-300/90 sm:text-base">
              A curated selection of current and recent work, ranging from
              boutique developments to large-scale residential communities.
            </p>
          </div>

          <button className="inline-flex w-max items-center justify-center rounded-full border border-slate-600 px-4 py-2 text-xs font-medium text-slate-100 transition hover:border-sky-400 hover:text-sky-100">
            Download portfolio
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-lg shadow-slate-950/70 transition hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-xl hover:shadow-sky-900/60"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-60"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-sky-200 ring-1 ring-slate-700/80 backdrop-blur">
                  {project.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 px-4 pb-4 pt-3 text-sm sm:px-5 sm:pb-5">
                <h3 className="text-base font-semibold text-slate-50">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 sm:text-sm">
                  {project.location}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-300/90">
                  <p>Move-in ready · Smart layouts</p>
                  <button className="rounded-full px-3 py-1 text-[11px] font-medium text-sky-300 transition hover:bg-slate-800/80">
                    View details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;


