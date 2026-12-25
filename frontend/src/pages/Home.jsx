import React from "react";
import {
  FaGithub,
  FaArrowDown,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { BiLogoInstagramAlt } from "react-icons/bi";
import { MdEmail } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import yousufimg from "../assets/yousuf.jpg";

const Home = () => {
  const navigate = useNavigate();

  const socials = [
    {
      icon: FaGithub,
      link: "https://github.com/zyousufkhan777-gif",
      label: "GitHub",
    },
    {
      icon: BiLogoInstagramAlt,
      link: "https://instagram.com/yousuf_omarzai",
      label: "Instagram",
    },
    {
      icon: MdEmail,
      link: "mailto:z.yousufkhan777@gmail.com",
      label: "Email",
    },
    {
      icon: IoLogoWhatsapp,
      link: "https://wa.me/5511922056698",
      label: "WhatsApp",
    },
  ];

  const technologies = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080a09] text-white flex items-center">

      {/* Background Effects */}
      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-lime-400/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-[-150px] right-[-100px] w-[400px] h-[400px] bg-lime-400/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 py-28">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-10 items-center">

          {/* LEFT CONTENT */}
          <div
            data-aos="fade-right"
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >

            {/* Introduction Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-lime-400/20 bg-lime-400/5 mb-8">

              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime-400" />
              </span>

              <span className="text-xs sm:text-sm font-medium tracking-wide text-gray-300">
                Building Modern Digital Experiences
              </span>

            </div>

            {/* Name */}
            <p className="text-gray-400 text-lg font-medium mb-3">
              Hello, I'm
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-[82px] font-bold tracking-tight leading-[1.05]">
              Yousuf
              <span className="block text-lime-400 mt-2">
                Omarzai.
              </span>
            </h1>

            {/* Professional Title */}
            <h2 className="mt-7 text-xl sm:text-2xl md:text-3xl font-semibold text-gray-200">
              Full-Stack Developer
            </h2>

            <p className="mt-2 text-sm sm:text-base tracking-[0.25em] uppercase text-lime-400 font-medium">
              Self-Made Software Engineer
            </p>

            {/* Description */}
            <p className="mt-7 max-w-xl text-gray-400 text-base sm:text-lg leading-8">
              I design and develop modern, scalable, and user-friendly
              web applications using the MERN and PERN stacks.
              I build complete digital solutions, from intuitive
              frontend interfaces to powerful backend systems and
              database architectures.
            </p>

            {/* Stack Cards */}
            <div className="grid grid-cols-2 gap-3 mt-7 w-full max-w-xl">

              {/* MERN */}
              <div className="group p-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-lime-400/40 transition duration-300">

                <p className="text-lime-400 text-sm font-bold tracking-widest">
                  MERN STACK
                </p>

                <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-6">
                  MongoDB · Express.js
                  <br />
                  React.js · Node.js
                </p>

              </div>

              {/* PERN */}
              <div className="group p-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-lime-400/40 transition duration-300">

                <p className="text-lime-400 text-sm font-bold tracking-widest">
                  PERN STACK
                </p>

                <p className="text-gray-400 text-xs sm:text-sm mt-2 leading-6">
                  PostgreSQL · Express.js
                  <br />
                  React.js · Node.js
                </p>

              </div>

            </div>

            {/* Technologies */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-5">

              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-2 rounded-lg text-xs sm:text-sm text-gray-300 border border-white/10 bg-white/[0.03] hover:border-lime-400/50 hover:text-lime-400 transition duration-300"
                >
                  {tech}
                </span>
              ))}

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto">

              <button
                onClick={() => navigate("/projects")}
                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300 hover:-translate-y-1 transition duration-300 shadow-lg shadow-lime-400/10"
              >
                Explore My Work

                <FaArrowUpRightFromSquare className="text-sm group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-white/15 bg-white/[0.03] text-white font-semibold hover:border-lime-400 hover:text-lime-400 hover:-translate-y-1 transition duration-300"
              >
                Let's Connect
              </button>

            </div>

            {/* Social Links */}
            <div className="flex items-center flex-wrap justify-center lg:justify-start gap-5 mt-12">

              <span className="text-xs uppercase tracking-widest text-gray-500">
                Find me on
              </span>

              <div className="h-px w-8 bg-gray-700" />

              {socials.map(({ icon: Icon, link, label }) => (
                <a
                  key={label}
                  href={link}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="text-gray-400 text-2xl hover:text-lime-400 hover:-translate-y-1 transition duration-300"
                >
                  <Icon />
                </a>
              ))}

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div
            data-aos="fade-left"
            className="relative flex justify-center lg:justify-end"
          >

            {/* Decorative Circles */}
            <div className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[470px] lg:h-[470px] border border-lime-400/10 rounded-full" />

            <div className="absolute w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] border border-dashed border-lime-400/20 rounded-full animate-[spin_40s_linear_infinite]" />

            {/* Profile Image */}
            <div className="relative z-10 p-3 rounded-[40px] border border-lime-400/20 bg-white/[0.03] backdrop-blur-sm shadow-2xl shadow-lime-400/5">

              <img
                src={yousufimg}
                alt="Yousuf Omarzai - Full-Stack Developer"
                loading="eager"
                fetchPriority="high"
                className="w-64 h-80 sm:w-80 sm:h-[400px] lg:w-[370px] lg:h-[460px] object-cover rounded-[30px] grayscale-[15%] hover:grayscale-0 transition duration-700"
              />

              {/* Image Information */}
              <div className="absolute bottom-7 left-7 right-7 p-4 rounded-2xl border border-white/10 bg-[#080a09]/85 backdrop-blur-xl">

                <p className="text-xs text-gray-400 tracking-widest uppercase">
                  Developer & Creator
                </p>

                <p className="text-lg font-bold mt-1">
                  Yousuf Omarzai
                </p>

                <div className="flex items-center gap-2 mt-2">

                  <span className="w-2 h-2 rounded-full bg-lime-400" />

                  <span className="text-xs text-gray-400">
                    Turning Ideas Into Reality
                  </span>

                </div>

              </div>

            </div>

            {/* Floating Code Card */}
            <div className="hidden sm:block absolute -left-4 lg:-left-10 top-16 z-20 p-4 rounded-2xl border border-white/10 bg-[#111411]/90 backdrop-blur-xl shadow-xl">

              <div className="flex gap-1.5 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-lime-400" />
              </div>

              <p className="text-xs text-gray-500 font-mono">
                developer.js
              </p>

              <p className="mt-2 text-sm font-mono">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">dream</span>{" "}
                ={" "}
                <span className="text-lime-400">"Build"</span>;
              </p>

              <p className="text-sm font-mono mt-1">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">future</span>{" "}
                ={" "}
                <span className="text-lime-400">"Create"</span>;
              </p>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="hidden lg:flex justify-center mt-20">

          <button
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="flex items-center gap-3 text-gray-500 hover:text-lime-400 transition duration-300"
          >
            <FaArrowDown className="animate-bounce" />

            <span className="text-xs uppercase tracking-[0.25em]">
              Scroll to Explore
            </span>

          </button>

        </div>

      </div>
    </section>
  );
};

export default Home;
