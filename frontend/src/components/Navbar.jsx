import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navigation Links
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Navigation Link Styles
  const navStyle = ({ isActive }) =>
    `relative text-sm font-medium transition-all duration-300 group ${isActive
      ? "text-lime-400"
      : "text-gray-400 hover:text-white"
    }`;

  return (
    <header
      data-aos="fade-down"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-[#080a09]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-[#080a09]/70 backdrop-blur-md border-b border-white/5"
        }`}
    >

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">

        <div className="h-20 flex justify-between items-center">

          {/* LOGO */}
          <button
            onClick={() => navigate("/")}
            aria-label="Go to homepage"
            className="flex items-center gap-3 group"
          >

            <div className="relative w-11 h-11 rounded-xl bg-lime-400 flex items-center justify-center shadow-lg shadow-lime-400/10 group-hover:rotate-6 transition duration-300">

              <span className="text-black text-lg font-black tracking-tighter">
                YO
              </span>

            </div>

            <div className="hidden sm:flex flex-col items-start">

              <span className="text-white font-bold text-base tracking-wide">
                Yousuf Omarzai
              </span>

              <span className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">
                Full-Stack Developer
              </span>

            </div>

          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-9">

            {links.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={navStyle}
              >
                {({ isActive }) => (
                  <span className="relative py-2">

                    {item.name}

                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-lime-400 transition-all duration-300 ${isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                        }`}
                    />

                  </span>
                )}
              </NavLink>
            ))}

          </nav>

          {/* DESKTOP CONTACT BUTTON */}
          <button
            onClick={() => navigate("/contact")}
            className="hidden md:flex items-center gap-3 px-5 py-3 rounded-xl bg-lime-400 text-black text-sm font-bold hover:bg-lime-300 hover:-translate-y-1 transition duration-300 shadow-lg shadow-lime-400/10"
          >
            Let's Talk

            <FaArrowUpRightFromSquare className="text-xs" />

          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white text-2xl hover:border-lime-400/50 hover:text-lime-400 transition duration-300"
          >

            {open ? <HiX /> : <HiMenuAlt3 />}

          </button>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${open
            ? "max-h-[400px] opacity-100 border-t border-white/10"
            : "max-h-0 opacity-0"
          }`}
      >

        <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-2">

          {links.map((item, index) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-5 py-4 rounded-xl transition-all duration-300 ${isActive
                  ? "bg-lime-400/10 text-lime-400 border border-lime-400/20"
                  : "text-gray-400 hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >

              <span className="flex items-center gap-4">

                <span className="text-xs text-gray-600 font-mono">
                  0{index + 1}
                </span>

                <span className="font-medium">
                  {item.name}
                </span>

              </span>

              <FaArrowUpRightFromSquare className="text-xs opacity-50" />

            </NavLink>
          ))}

          {/* Mobile Contact Button */}
          <button
            onClick={() => navigate("/contact")}
            className="mt-4 flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-lime-400 text-black font-bold hover:bg-lime-300 transition duration-300"
          >

            Let's Talk

            <FaArrowUpRightFromSquare className="text-xs" />

          </button>

        </nav>

      </div>

    </header>
  );
};

export default Navbar;
