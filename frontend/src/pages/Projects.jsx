
import React from "react";
import {
  FaGithub,
  FaArrowUpRightFromSquare,
  FaCode,
  FaLayerGroup,
} from "react-icons/fa6";

const projects = [
  {
    id: 1,
    title: "EduHub LMS",
    category: "Learning Management System",
    stack: "MERN",
    description:
      "A full-stack Learning Management System featuring authentication, student dashboards, instructor panels, admin dashboard, and course management.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/zyousufkhan777-gif/EduHub-LMS",
    demo: "https://edu-hub-lms-7jkz.vercel.app/",
  },
  {
    id: 2,
    title: "Hospital Management",
    category: "Healthcare Management",
    stack: "MERN",
    description:
      "A hospital management platform with appointment booking, doctor dashboard, admin panel, patient management, authentication, and responsive design.",
    technologies: [
      "React",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/zyousufkhan777-gif/Hospital-booking-system",
    demo: "https://hospital-booking-system-cbrf.vercel.app",
  },
  {
    id: 3,
    title: "E-Commerce Website",
    category: "E-Commerce Platform",
    stack: "MERN",
    description:
      "A full-stack e-commerce platform where users can browse products, search categories, manage shopping carts, place orders, and complete checkout. Includes an admin dashboard for managing products, orders, and users.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Redux Toolkit",
      "Cloudinary",
    ],
    github:
      "https://github.com/zyousufkhan777-gif/E-commerce-website-project",
    demo:
      "https://e-commerce-website-project-eight.vercel.app/",
  },
  {
    id: 4,
    title: "Deniza Restaurant",
    category: "Restaurant Ordering Platform",
    stack: "MERN",
    description:
      "A restaurant ordering platform where customers can browse food, create accounts, manage carts, and place orders. Includes an admin dashboard for food, order, user, and contact management.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Axios",
      "Cloudinary",
    ],
    github: "",
    demo: "https://deniza-restaurant-oact.vercel.app/",
  },
  {
    id: 5,
    title: "JobHub",
    category: "Job Search & Recruitment",
    stack: "MERN",
    description:
      "A job search and recruitment platform where users can explore opportunities, filter jobs, view company profiles, save jobs, upload PDF resumes, and apply for positions.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Redux Toolkit",
      "Axios",
      "Cloudinary",
    ],
    github: "",
    demo: "https://job-hub-com.vercel.app/",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080a09] text-white py-24 sm:py-32"
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-[-150px] w-[350px] h-[350px] bg-lime-400/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-[-150px] w-[350px] h-[350px] bg-lime-400/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-lime-400 text-sm font-bold uppercase tracking-[0.3em] mb-5">
            My Portfolio
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Featured <span className="text-lime-400">Projects.</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7">
            A selection of applications and projects I've built
            using modern web technologies, focusing on practical
            solutions and full-stack development.
          </p>

          <div className="w-20 h-1 bg-lime-400 rounded-full mx-auto mt-8" />
        </div>

        {/* Project Count */}
        <div
          data-aos="fade-up"
          className="flex flex-wrap items-center justify-between gap-5 mb-10"
        >
          <div>
            <h2 className="text-2xl font-bold">Selected Work</h2>

            <p className="text-gray-500 text-sm mt-2">
              Projects built with passion and continuous learning.
            </p>
          </div>

          <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-lime-400/20 bg-lime-400/[0.05]">
            <FaLayerGroup className="text-lime-400" />

            <span className="text-sm text-gray-300">
              {projects.length} Projects
            </span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <article
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] hover:border-lime-400/40 hover:-translate-y-2 transition-all duration-500"
            >
              {/* Card Header */}
              <div className="relative p-7 pb-5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-lime-400/5 blur-3xl rounded-full pointer-events-none" />

                <div className="relative flex items-center justify-between gap-3 mb-7">
                  <span className="text-xs font-mono text-gray-600">
                    PROJECT / {String(project.id).padStart(2, "0")}
                  </span>

                  <span className="px-3 py-1.5 rounded-full border border-lime-400/20 bg-lime-400/[0.06] text-lime-400 text-xs font-semibold">
                    {project.stack} Stack
                  </span>
                </div>

                <div className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-lime-400/10 text-lime-400 text-xl mb-5 group-hover:bg-lime-400 group-hover:text-black transition duration-300">
                  <FaCode />
                </div>

                <p className="text-lime-400/80 text-xs font-semibold uppercase tracking-wider mb-3">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold text-white group-hover:text-lime-400 transition duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mt-4">
                  {project.description}
                </p>
              </div>

              {/* Technologies and Links */}
              <div className="px-7 pb-7 mt-auto">
                <div className="w-full h-px bg-white/10 mb-6" />

                <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-4">
                  Technologies
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 rounded-lg bg-[#080a09] border border-white/10 text-gray-300 text-xs font-medium hover:border-lime-400/30 hover:text-lime-400 transition duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                {(project.github || project.demo) && (
                  <div className="flex flex-wrap items-center gap-3 mt-7">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 text-gray-300 text-sm font-semibold hover:text-lime-400 hover:border-lime-400/40 transition duration-300"
                      >
                        <FaGithub className="text-lg" />
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} live demo`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-lime-400 text-black text-sm font-bold hover:bg-lime-300 transition duration-300"
                      >
                        Live Demo
                        <FaArrowUpRightFromSquare className="text-xs" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-lime-400 group-hover:w-full transition-all duration-500" />
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          data-aos="fade-up"
          className="mt-24 p-8 sm:p-12 rounded-3xl border border-lime-400/20 bg-lime-400/[0.035] text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold">
            Have an Idea for a Project?
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mt-4 leading-7">
            Let's turn ideas into useful digital experiences
            through modern web development.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300 hover:-translate-y-1 transition duration-300"
          >
            Let's Talk
            <FaArrowUpRightFromSquare className="text-sm" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
