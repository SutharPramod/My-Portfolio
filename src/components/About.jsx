
import { FaCode, FaLaptopCode, FaLightbulb, FaTerminal } from "react-icons/fa6";
import useReveal from "../hooks/useReveal";

export default function About({ onVisible }) {
  const [ref, visible] = useReveal((isVisible) => {
    if (isVisible && onVisible) onVisible();
  });

  const interests = [
    "Full-Stack Development",
    "MERN Stack",
    "Problem Solving",
    "Creative Coding",
    "Building Web Applications",
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-transparent text-white py-28 px-6 md:px-12"
    >
            <div className="absolute top-20 right-0 w-72 h-72 bg-purple-500/[0.06] blur-[120px] rounded-full pointer-events-none" />

      <div
        className={`relative z-10 max-w-7xl mx-auto transition-all duration-1000 ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex items-center gap-4 mb-16">
          <span className="text-lime-400 text-sm tracking-widest font-mono">
            01 /
          </span>
          <div className="h-px w-12 bg-lime-400/50" />
          <span className="text-gray-500 uppercase text-xs tracking-[0.3em]">
            Get to know me
          </span>
        </div>

        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              A little
              <br />
              about <span className="text-lime-400">myself.</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mt-10 max-w-2xl">
              I'm <span className="text-white font-medium">Pramod</span>, a 
              full-stack developer passionate about building
              meaningful digital experiences. I enjoy transforming ideas into
              clean, responsive, and user-friendly web applications.
            </p>

            <p className="text-gray-400 leading-relaxed mt-6 max-w-2xl">
              My primary focus is full-stack web development using{" "}
              <span className="text-white">
                React.js, Node.js, Express.js, and MongoDB
              </span>.
              I also work with JavaScript, HTML, CSS, and Tailwind CSS to
              create modern interfaces and engaging web experiences.
            </p>

            <p className="text-gray-400 leading-relaxed mt-6 max-w-2xl">
              Alongside the MERN stack, I have experience with{" "}
              <span className="text-white">
                PHP, MySQL, Python, C++, C, and Java
              </span>.
              I'm interested in backend development, database management,
              problem-solving, and continuously exploring new technologies
              to become a better developer.
            </p>

            <div className="mt-10">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-4">
                Things I enjoy
              </p>

              <div className="flex flex-wrap gap-3">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 border border-white/10 text-sm text-gray-300 bg-white/[0.02] hover:border-lime-400/50 hover:text-lime-400 transition-all duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative md:mt-20">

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

            <div className="border border-white/10 bg-[#111114] p-7 md:p-8 relative">

              <div className="flex justify-between items-center border-b border-white/10 pb-5">
                <div className="flex items-center gap-2">
                  <FaTerminal className="text-lime-400" />
                  <span className="text-xs uppercase tracking-widest text-gray-400">
                    Developer Profile
                  </span>
                </div>

              </div>

              <div className="space-y-7 mt-8">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                    Name
                  </p>
                  <p className="text-xl font-semibold">Pramod Suthar</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                    Primary focus
                  </p>
                  <p className="text-gray-300">Full-Stack Web Development</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                    Core technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "React.js",
                      "Node.js",
                      "Express.js",
                      "MongoDB",
                      "JavaScript",
                      "MySQL",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1.5 bg-lime-400/10 text-lime-400 border border-lime-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                    Mindset
                  </p>
                  <p className="text-gray-300">
                    Learn. Build. Experiment. Repeat.
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-gray-500 font-mono">
                  PROFILE_STATUS
                </span>
                <span className="flex items-center gap-2 text-xs text-lime-400">
                  <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
                  ACTIVE
                </span>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 w-14 h-14 bg-lime-400 text-black flex items-center justify-center text-xl shadow-[0_0_30px_rgba(163,230,53,0.15)]">
              <FaCode />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-24 pt-10 border-t border-white/10">

          <div className="flex gap-4 items-start">
            <FaLaptopCode className="text-lime-400 text-xl mt-1" />
            <div>
              <p className="font-medium">Build</p>
              <p className="text-sm text-gray-500 mt-1">
                Creating responsive frontend interfaces and functional
                full-stack web applications.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <FaLightbulb className="text-lime-400 text-xl mt-1" />
            <div>
              <p className="font-medium">Explore</p>
              <p className="text-sm text-gray-500 mt-1">
                Exploring modern frameworks, backend technologies,
                databases, and creative ideas.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <FaCode className="text-lime-400 text-xl mt-1" />
            <div>
              <p className="font-medium">Improve</p>
              <p className="text-sm text-gray-500 mt-1">
                Strengthening programming skills through continuous
                learning, experimentation, and problem-solving.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
