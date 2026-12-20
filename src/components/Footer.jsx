
import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-transparent text-white border-t border-white/10">

            <div className="absolute bottom-0 left-1/4 w-72 h-40 bg-lime-400/[0.04] blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">

          <div className="max-w-md">
            <a
              href="#hero"
              className="inline-block text-3xl font-bold tracking-tight hover:text-lime-400 transition-colors"
            >
              Pramod<span className="text-lime-400">.</span>
            </a>

            <p className="text-gray-500 text-sm mt-4 leading-relaxed max-w-sm">
              Building ideas into digital experiences.
              Always curious, always learning, always creating.
            </p>

            <div className="flex items-center gap-2 mt-6">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
              <span className="text-xs text-gray-500 tracking-widest uppercase">
                Designed & developed with curiosity
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6 w-full md:w-auto">

            <div className="flex items-center gap-4">
              <span className="text-xs text-gray-600 tracking-widest uppercase mr-2">
                Find me
              </span>

              <a
                href="https://github.com/SutharPramod"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-11 h-11 flex items-center justify-center border border-white/10 text-gray-400 hover:text-lime-400 hover:border-lime-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://linkedin.com/in/sutharpramod"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 flex items-center justify-center border border-white/10 text-gray-400 hover:text-lime-400 hover:border-lime-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <FaLinkedin size={18} />
              </a>
            </div>

            <a
              href="#hero"
              className="group flex items-center justify-between gap-8 border-b border-white/20 pb-3 text-sm text-gray-400 hover:text-lime-400 hover:border-lime-400 transition-all"
            >
              Back to top
              <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="flex items-center mt-16 mb-8">
          <div className="h-1 flex-1 bg-white/100" />
          
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-xs text-gray-300">
          
          <p className="font-mono tracking-wider self-center">
            MADE WITH <span className="text-lime-400">♥</span> & CODE
          </p>
        </div>

      </div>
    </footer>
  );
}
