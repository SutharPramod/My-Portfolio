
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import useReveal from "../hooks/useReveal";

import portfolioImg from "/projects/portfolio.webp";
import ecommerceImg from "/projects/ecommerce.webp";
import jobsphereImg from "/projects/jobsphere.webp";

const projects = [
  {
    number: "01",
    name: "Portfolio Website",
    category: "PERSONAL WEBSITE",
    description:
      "A personal portfolio built with React, Vite, and Tailwind CSS to showcase my skills, projects, and development journey.",
    github: "https://github.com/SutharPramod/My-Portfolio",
    live: "https://sutharpramod.github.io/My-Portfolio/",
    tech: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "React Icons",
      "Lucide React",
      "Vite",
    ],
    image: portfolioImg,
    featured: true,
  },
  {
    number: "02",
    name: "E-Commerce Website",
    category: "WEB DEVELOPMENT",
    description:
      "A simple static online store built with HTML, CSS, and JavaScript, featuring a clean shopping interface.",
    github: "https://github.com/SutharPramod/E-Commerce-Website",
    live: "https://sutharpramod.github.io/E-Commerce-Website/",
    tech: ["HTML", "CSS", "JavaScript"],
    image: ecommerceImg,
    featured: false,
  },
  {
    number: "03",
    name: "JobSphere",
    category: "JOB BOARD APPLICATION",
    description:
      "A modern and responsive tech job board application designed to make browsing job opportunities easier.",
    github: "https://github.com/SutharPramod/JobSphere-Your-Tech-Job-Board",
    live: "https://sutharpramod.github.io/JobSphere-Your-Tech-Job-Board/",
    tech: ["React", "Lucide React", "Tailwind CSS", "Vite"],
    image: jobsphereImg,
    featured: false,
  },
];

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-3 mt-7">
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-3 text-sm border border-white/10 text-gray-300 hover:text-lime-400 hover:border-lime-400/40 transition-all duration-300"
      >
        <FaGithub size={16} />
        Source Code
      </a>

      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-3 text-sm bg-lime-400 text-black font-semibold hover:bg-lime-300 transition-all duration-300"
      >
        Live Preview
        <FaArrowUpRightFromSquare size={13} />
      </a>
    </div>
  );
}

export default function Projects({ onVisible }) {
  const [ref, visible] = useReveal((isVisible) => {
    if (isVisible && onVisible) onVisible();
  });

  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative overflow-hidden bg-transparent text-white py-28 px-6 md:px-12"
    >
            <div className="absolute top-1/4 left-0 w-80 h-80 bg-lime-400/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        <div
          className={`transition-all duration-1000 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="text-lime-400 text-sm tracking-widest font-mono">
              03 /
            </span>
            <div className="h-px w-12 bg-lime-400/50" />
            <span className="text-gray-500 uppercase text-xs tracking-[0.3em]">
              Things I've built
            </span>
          </div>

          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Selected
              <br />
              <span className="text-lime-400">works.</span>
            </h2>

            <p className="text-gray-400 leading-relaxed max-w-sm md:pb-3">
              A collection of projects where I turn ideas into functional
              digital experiences while learning and experimenting with
              different technologies.
            </p>
          </div>
        </div>

        {/* Featured project */}
        <article
          style={{ transitionDelay: "150ms" }}
          className={`group grid lg:grid-cols-[1.25fr_0.75fr] border border-white/10 bg-white/[0.02] hover:border-lime-400/30 transition-all duration-700 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          <div className="relative min-h-[260px] md:min-h-[420px] overflow-hidden">
            <img
              src={featuredProject.image}
              alt={`${featuredProject.name} screenshot`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            <span className="absolute top-5 left-5 px-3 py-2 bg-black/70 backdrop-blur-md text-xs text-lime-400 font-mono tracking-widest">
              FEATURED PROJECT
            </span>

            <span className="absolute bottom-5 right-5 text-white/70 text-xs font-mono">
              01 / 03
            </span>
          </div>

          <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
            <span className="text-xs text-lime-400 tracking-[0.25em] font-mono mb-5">
              {featuredProject.category}
            </span>

            <h3 className="text-3xl md:text-4xl font-bold tracking-tight group-hover:text-lime-400 transition-colors">
              {featuredProject.name}
            </h3>

            <p className="text-gray-400 leading-relaxed mt-5 text-sm md:text-base">
              {featuredProject.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-7">
              {featuredProject.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] uppercase tracking-wider px-3 py-2 border border-white/10 text-gray-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinks project={featuredProject} />
          </div>
        </article>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {otherProjects.map((project, i) => (
            <article
              key={project.number}
              style={{ transitionDelay: `${300 + i * 150}ms` }}
              className={`group flex flex-col border border-white/10 bg-white/[0.02] hover:border-lime-400/30 transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />

                <span className="absolute top-5 left-5 text-xs font-mono tracking-widest bg-black/70 backdrop-blur-md text-lime-400 px-3 py-2">
                  {project.number}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-7">
                <span className="text-xs text-lime-400 tracking-[0.2em] font-mono">
                  {project.category}
                </span>

                <h3 className="text-2xl font-bold mt-4 group-hover:text-lime-400 transition-colors">
                  {project.name}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] uppercase tracking-wider px-3 py-2 border border-white/10 text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4 mt-16 pt-7 border-t border-white/10">
          <p className="text-sm text-gray-500">
            More ideas. More experiments. More projects ahead.
          </p>

          <a
            href="https://github.com/SutharPramod"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-lime-400 hover:text-lime-300 transition-colors"
          >
            Explore GitHub
            <FaArrowUpRightFromSquare size={12} />
          </a>
        </div>

      </div>
    </section>
  );
}
