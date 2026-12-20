import { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa6";

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  const active =
    navLinks.find((link) => link.href === activeSection)?.name ?? "Home";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`
          fixed top-4 left-1/2 -translate-x-1/2
          w-[94%] max-w-7xl z-50
          border border-white/10
          transition-all duration-300
          ${
            scrolled
              ? "bg-[#09090b]/95 backdrop-blur-xl shadow-2xl"
              : "bg-[#09090b]/70 backdrop-blur-lg"
          }
        `}
      >
        <div className="flex justify-between items-center px-5 md:px-8 py-4">
          <a
            href="#hero"
            onClick={closeMenu}
            className="text-2xl font-bold tracking-tight text-white group"
          >
            Pramod<span className="text-lime-400 group-hover:text-white transition-colors">.</span>
          </a>

          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => {
              const isActive = active === link.name;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`
                    relative py-2 text-sm font-medium
                    transition-colors duration-300
                    ${
                      isActive
                        ? "text-lime-400"
                        : "text-gray-400 hover:text-white"
                    }
                  `}
                >
                  {link.name}
                  <span
                    className={`
                      absolute left-0 -bottom-1 h-[2px]
                      bg-lime-400 transition-all duration-300
                      ${isActive ? "w-full" : "w-0"}
                    `}
                  />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="md:hidden w-10 h-10 flex items-center justify-center
                       border border-white/10 text-white
                       hover:text-lime-400 hover:border-lime-400/50
                       transition-all duration-300"
          >
            <FaBars size={18} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`
          fixed inset-0 z-40 bg-[#09090b]/[0.98] backdrop-blur-2xl
          flex flex-col justify-center px-10
          transition-all duration-500 md:hidden
          ${
            menuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
      >
        <div className="flex items-center gap-3 mb-10">
          <span className="w-2 h-2 bg-lime-400" />
          <span className="text-xs text-gray-500 tracking-[0.3em] uppercase">
            Navigation
          </span>
        </div>

        <div className="flex flex-col gap-5">
          {navLinks.map((link, i) => {
            const isActive = active === link.name;

            return (
              <a
                key={link.name}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={closeMenu}
                aria-current={isActive ? "location" : undefined}
                className={`
                  flex items-center gap-5
                  text-4xl sm:text-5xl font-bold tracking-tight
                  transition-all duration-300
                  ${
                    isActive
                      ? "text-lime-400"
                      : "text-white hover:text-lime-400"
                  }
                  ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }
                `}
                style={{ transitionDelay: menuOpen ? `${i * 70}ms` : "0ms" }}
              >
                <span className="text-xs text-gray-600 font-mono">
                  0{i + 1}
                </span>
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center border-t border-white/10 pt-5">
          <span className="text-xs text-gray-600 tracking-widest">
            PRAMOD.DEV
          </span>

          <span className="text-xs text-lime-400 font-mono">
            LET'S CONNECT ✳
          </span>
        </div>
      </div>
    </>
  );
}
