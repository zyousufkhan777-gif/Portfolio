
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaLaptopCode,
  FaRocket,
  FaLightbulb,
  FaArrowUpRightFromSquare,
  FaGraduationCap,
  FaCss3Alt,
  FaKey,
} from "react-icons/fa6";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiHtml5,
  SiGit,
  SiGithub,
  SiFirebase,
} from "react-icons/si";

import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const highlights = [
    {
      icon: FaCode,
      title: "Frontend Development",
      description:
        "Building responsive, interactive, and modern user interfaces with React, JavaScript, TypeScript, and Tailwind CSS.",
    },
    {
      icon: FaServer,
      title: "Backend Development",
      description:
        "Developing backend applications, REST APIs, authentication systems, and server-side functionality with Node.js and Express.js.",
    },
    {
      icon: FaDatabase,
      title: "Database Management",
      description:
        "Working with MongoDB and PostgreSQL to build structured, reliable, and efficient data-driven applications.",
    },
    {
      icon: FaLaptopCode,
      title: "Full-Stack Solutions",
      description:
        "Connecting frontend, backend, and databases to create complete web applications using MERN and PERN architectures.",
    },
  ];

  const skillGroups = [
    {
      title: "Frontend Development",
      subtitle: "Building modern user interfaces",
      skills: [
        { name: "HTML5", icon: SiHtml5 },
        { name: "CSS3", icon: FaCss3Alt },
        { name: "JavaScript", icon: SiJavascript },
        { name: "TypeScript", icon: SiTypescript },
        { name: "React.js", icon: SiReact },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
    },
    {
      title: "Backend Development",
      subtitle: "Building server-side applications",
      skills: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Express.js", icon: SiExpress },
        { name: "REST APIs", icon: FaServer },
        { name: "JWT", icon: FaKey },
      ],
    },
    {
      title: "Databases",
      subtitle: "Managing application data",
      skills: [
        { name: "MongoDB", icon: SiMongodb },
        { name: "PostgreSQL", icon: SiPostgresql },
      ],
    },
    {
      title: "Tools & Platforms",
      subtitle: "Development workflow",
      skills: [
        { name: "Git", icon: SiGit },
        { name: "GitHub", icon: SiGithub },
        { name: "Firebase", icon: SiFirebase },
      ],
    },
  ];

  return (
    <section
      id="about"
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
            Get To Know Me
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            About <span className="text-lime-400">Me.</span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7">
            I'm a Full-Stack Developer passionate about building
            modern web applications, solving real-world problems,
            and transforming ideas into meaningful digital products.
          </p>

          <div className="w-20 h-1 bg-lime-400 rounded-full mx-auto mt-8" />
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left - Introduction */}
          <div data-aos="fade-right" className="space-y-8">
            <div>
              <span className="text-lime-400 text-sm font-semibold tracking-widest uppercase">
                Who I Am
              </span>

              <h3 className="text-3xl sm:text-4xl font-bold mt-4 leading-tight">
                Turning Ideas Into
                <span className="block text-lime-400 mt-2">
                  Digital Experiences.
                </span>
              </h3>
            </div>

            <p className="text-gray-400 text-base leading-8">
              My name is{" "}
              <span className="text-white font-semibold">
                Yousuf Omarzai
              </span>
              . I'm a developer focused on creating modern,
              responsive, and scalable web applications.
              I enjoy working across both frontend and backend
              development, bringing complete digital solutions
              to life.
            </p>

            <p className="text-gray-400 text-base leading-8">
              I work with both the{" "}
              <span className="text-lime-400 font-semibold">
                MERN Stack
              </span>{" "}
              and{" "}
              <span className="text-lime-400 font-semibold">
                PERN Stack
              </span>
              , using MongoDB and PostgreSQL alongside React,
              Node.js, and Express.js to develop full-stack
              applications.
            </p>

            <p className="text-gray-400 text-base leading-8">
              My journey in software development is driven by
              continuous learning, practical projects, and the
              ambition to become a skilled software engineer.
              I believe in writing clean code, understanding
              problems deeply, and building solutions that
              deliver real value.
            </p>

            {/* Personal Details */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center text-lime-400 text-xl">
                  <FaGraduationCap />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Professional Focus
                  </p>

                  <p className="font-semibold text-sm mt-1">
                    Software Development
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center text-lime-400 text-xl">
                  <FaRocket />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Development Approach
                  </p>

                  <p className="font-semibold text-sm mt-1">
                    Learn & Build
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/projects")}
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300 hover:-translate-y-1 transition duration-300"
            >
              Explore My Projects
              <FaArrowUpRightFromSquare className="text-sm group-hover:translate-x-1 transition" />
            </button>
          </div>

          {/* Right - Highlights */}
          <div data-aos="fade-left" className="space-y-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex gap-5 p-6 rounded-2xl border border-white/10 bg-white/[0.025] hover:bg-lime-400/[0.04] hover:border-lime-400/30 transition duration-500"
                >
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-lime-400/10 flex items-center justify-center text-lime-400 text-2xl group-hover:bg-lime-400 group-hover:text-black transition duration-300">
                    <Icon />
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-gray-600">
                        0{index + 1}
                      </span>

                      <h4 className="text-lg font-bold text-white">
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-gray-400 text-sm leading-7">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Technical Skills */}
        <div data-aos="fade-up" className="mt-32">
          <div className="text-center mb-16">
            <span className="text-lime-400 text-sm font-bold uppercase tracking-[0.3em]">
              My Technical Expertise
            </span>

            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-5">
              Technologies I{" "}
              <span className="text-lime-400">Work With.</span>
            </h3>

            <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-8">
              A collection of technologies and tools I use
              to build modern full-stack applications.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                className="p-7 sm:p-8 rounded-2xl border border-white/10 bg-white/[0.025] hover:border-lime-400/30 transition duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xl font-bold">
                    {group.title}
                  </h4>

                  <span className="text-xs text-lime-400 font-mono">
                    0{index + 1}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mb-7">
                  {group.subtitle}
                </p>

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-[#080a09] text-gray-300 hover:text-lime-400 hover:border-lime-400/40 transition duration-300"
                      >
                        <Icon className="text-lg" />

                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MERN & PERN */}
        <div data-aos="fade-up" className="mt-24">
          <div className="text-center mb-12">
            <span className="text-lime-400 text-sm font-bold uppercase tracking-[0.3em]">
              Full-Stack Ecosystems
            </span>

            <h3 className="text-3xl sm:text-4xl font-bold mt-5">
              MERN <span className="text-lime-400">&</span> PERN
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* MERN */}
            <div className="relative overflow-hidden p-8 rounded-3xl border border-white/10 bg-white/[0.025]">
              <div className="absolute top-0 right-0 w-40 h-40 bg-lime-400/5 blur-3xl rounded-full" />

              <h4 className="relative text-2xl font-bold text-lime-400">
                MERN Stack
              </h4>

              <p className="relative text-gray-400 text-sm mt-3 leading-7">
                Developing full-stack applications with a
                flexible NoSQL database architecture.
              </p>

              <div className="relative flex flex-wrap gap-3 mt-8">
                {["MongoDB", "Express.js", "React.js", "Node.js"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* PERN */}
            <div className="relative overflow-hidden p-8 rounded-3xl border border-white/10 bg-white/[0.025]">
              <div className="absolute top-0 right-0 w-40 h-40 bg-lime-400/5 blur-3xl rounded-full" />

              <h4 className="relative text-2xl font-bold text-lime-400">
                PERN Stack
              </h4>

              <p className="relative text-gray-400 text-sm mt-3 leading-7">
                Building data-driven applications with
                PostgreSQL and relational database systems.
              </p>

              <div className="relative flex flex-wrap gap-3 mt-8">
                {["PostgreSQL", "Express.js", "React.js", "Node.js"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          data-aos="fade-up"
          className="mt-24 p-8 sm:p-12 rounded-3xl border border-lime-400/20 bg-lime-400/[0.035] text-center"
        >
          <FaLightbulb className="text-4xl text-lime-400 mx-auto mb-6" />

          <h3 className="text-2xl sm:text-3xl font-bold">
            Have a Project in Mind?
          </h3>

          <p className="text-gray-400 max-w-xl mx-auto mt-4 leading-7">
            I'm always interested in exploring ideas,
            building useful applications, and creating
            meaningful digital experiences.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300 hover:-translate-y-1 transition duration-300"
          >
            Get In Touch
            <FaArrowUpRightFromSquare className="text-sm" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
