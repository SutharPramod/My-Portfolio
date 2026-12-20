
import { useState } from "react";
import {
  FaArrowUpRightFromSquare,
  FaCopy,
  FaCheck,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa6";
import useReveal from "../hooks/useReveal";

export default function Contact({ onVisible }) {
  const [ref, visible] = useReveal((isVisible) => {
    if (isVisible && onVisible) onVisible();
  });

  const [copied, setCopied] = useState(false);

  const email = "pramod01010107@gmail.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-transparent text-white py-28 px-6 md:px-12"
    >
            <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-lime-400/[0.06] blur-[130px] rounded-full pointer-events-none" />

      <div
        className={`relative z-10 max-w-7xl mx-auto transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex items-center gap-4 mb-16">
          <span className="text-lime-400 text-sm tracking-widest font-mono">
            05 /
          </span>
          <div className="h-px w-12 bg-lime-400/50" />
          <span className="text-gray-500 uppercase text-xs tracking-[0.3em]">
            Let's connect
          </span>
        </div>

        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <div>
            <p className="text-gray-500 uppercase tracking-[0.2em] text-xs mb-6">
              Have a project in mind?
            </p>

            <h2 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tight">
              LET'S
              <br />
              MAKE
              <br />
              <span className="text-lime-400">IT HAPPEN.</span>
            </h2>

            <p className="mt-8 text-gray-400 text-lg leading-relaxed max-w-lg">
              I'm always interested in connecting with people, exploring
              opportunities, and discussing interesting ideas.
              Have something in mind? Let's talk.
            </p>

            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-4 mt-10 px-7 py-4 bg-lime-400 text-black font-semibold hover:bg-lime-300 hover:-translate-y-1 transition-all duration-300"
            >
              Start a conversation
              <FaArrowUpRightFromSquare className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="relative">

            <div className="absolute -top-5 -right-5 grid grid-cols-4 gap-1 w-12 h-12 rotate-12">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    [0, 3, 5, 6, 9, 12, 15].includes(i)
                      ? "bg-lime-400"
                      : "bg-white/10"
                  }
                />
              ))}
            </div>

            <div className="border border-white/10 bg-[#111114] p-7 md:p-9">

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-lime-400" />
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    Contact terminal
                  </span>
                </div>

                <span className="text-xs text-lime-400">ONLINE</span>
              </div>

              <div className="mt-9">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
                  Send me an email
                </p>

                <a
                  href={`mailto:${email}`}
                  className="block break-all text-lg md:text-xl font-medium text-white hover:text-lime-400 transition-colors"
                >
                  {email}
                </a>

                <button
                  onClick={handleCopy}
                  className="mt-5 flex items-center gap-3 text-sm text-gray-400 hover:text-lime-400 transition-colors"
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                  {copied ? "Copied to clipboard!" : "Copy email address"}
                </button>
              </div>

              <div className="mt-10 pt-7 border-t border-white/10">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-5">
                  Find me elsewhere
                </p>

                <div className="flex flex-col gap-4">

                  <a
                    href="https://github.com/SutharPramod"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between text-gray-300 hover:text-lime-400 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <FaGithub />
                      GitHub
                    </span>
                    <FaArrowRight className="text-xs opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>

                  <a
                    href="https://linkedin.com/in/sutharpramod"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between text-gray-300 hover:text-lime-400 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <FaLinkedin />
                      LinkedIn
                    </span>
                    <FaArrowRight className="text-xs opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>

                </div>
              </div>

              <div className="mt-10 pt-5 border-t border-white/10 flex justify-between items-center">
                <span className="text-[10px] text-gray-600 tracking-widest">
                  CONNECTION_STATUS
                </span>

                <span className="flex items-center gap-2 text-xs text-lime-400">
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                  READY
                </span>
              </div>

            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-gray-500">
            Have a good idea? I'd love to hear about it.
          </p>

        </div>
      </div>
    </section>
  );
}
