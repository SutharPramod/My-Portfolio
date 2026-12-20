
import useReveal from "../hooks/useReveal";
import { FaGraduationCap, FaArrowRight } from "react-icons/fa6";

export default function Education({ onVisible }) {
  const [ref, visible] = useReveal((isVisible) => {
    if (isVisible && onVisible) onVisible();
  });

  const education = [
    {
      year: "2024 — 2027",
      status: "IN PROGRESS",
      title: "Bachelor of Computer Applications",
      short: "BCA",
      institute:
        "Dolat-Usha Institute of Applied Sciences and Dhiru-Sarla Institute of Management and Commerce, VNSGU",
      desc:
        "Focused on programming fundamentals, data structures, problem-solving, and modern web development.",
      number: "01",
      current: true,
    },
    {
      year: "2023 — 2024",
      status: "COMPLETED",
      title: "Higher Secondary — Commerce",
      short: "12th Grade",
      institute: "Shree Swaminarayan Vidhyalay",
      desc:
        "Studied Accountancy, Business Studies, Economics, and Statistics, developing analytical and logical reasoning skills.",
      number: "02",
      current: false,
    },
    {
      year: "2021 — 2022",
      status: "COMPLETED",
      title: "Secondary School",
      short: "10th Grade",
      institute: "Rastriya Hindi Shikshan Mandal",
      desc:
        "Built a foundation in logical thinking, problem-solving, and academic learning.",
      number: "03",
      current: false,
    },
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="relative overflow-hidden bg-transparent text-white py-28 px-6 md:px-12"
    >
            <div className="absolute top-1/3 right-0 w-80 h-80 bg-lime-400/[0.05] blur-[120px] rounded-full pointer-events-none" />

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
              04 /
            </span>
            <div className="h-px w-12 bg-lime-400/50" />
            <span className="text-gray-500 uppercase text-xs tracking-[0.3em]">
              My background
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-end mb-20">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              The journey
              <br />
              <span className="text-lime-400">so far.</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-md md:ml-auto">
              Every step has shaped the way I think, learn, and approach
              problems. Here's a look at my academic journey.
            </p>
          </div>
        </div>

        <div className="relative">

          <div className="absolute left-[15px] md:left-[155px] top-0 bottom-0 w-px bg-white/10" />

          <div
            className={`absolute left-[15px] md:left-[155px] top-0 w-px bg-lime-400 transition-all duration-[1800ms] ease-out ${
              visible ? "h-full" : "h-0"
            }`}
          />

          <div className="space-y-12 md:space-y-16">

            {education.map((edu, i) => (
              <div
                key={edu.number}
                style={{ transitionDelay: `${i * 180}ms` }}
                className={`relative grid grid-cols-[35px_1fr] md:grid-cols-[130px_50px_1fr] gap-5 md:gap-0 transition-all duration-1000 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >

                <div className="hidden md:block pt-2 text-right pr-7">
                  <span className="text-sm font-mono text-gray-500">
                    {edu.year}
                  </span>
                </div>

                <div className="relative flex justify-center">
                  <div
                    className={`relative z-10 w-8 h-8 flex items-center justify-center border ${
                      edu.current
                        ? "border-lime-400 bg-lime-400 text-black"
                        : "border-white/20 bg-[#09090b] text-gray-400"
                    }`}
                  >
                    <FaGraduationCap size={14} />
                  </div>
                </div>

                <div className="pb-2 md:pl-8">
                  <div className="group relative p-6 md:p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-lime-400/40 transition-all duration-500">

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

                      <span className="text-xs font-mono text-lime-400 tracking-widest">
                        {edu.number} / EDUCATION
                      </span>

                      <span
                        className={`text-[10px] tracking-widest px-3 py-1 border ${
                          edu.current
                            ? "text-lime-400 border-lime-400/30 bg-lime-400/5"
                            : "text-gray-500 border-white/10"
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>

                    <p className="md:hidden text-sm text-gray-500 font-mono mb-3">
                      {edu.year}
                    </p>

                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white group-hover:text-lime-400 transition-colors">
                        {edu.title}
                      </h3>

                      <span className="text-sm text-gray-600">
                        ({edu.short})
                      </span>
                    </div>

                    <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                      {edu.institute}
                    </p>

                    <p className="text-gray-500 text-sm leading-relaxed mt-5 max-w-2xl">
                      {edu.desc}
                    </p>

                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-gray-500">
            Always learning. Always evolving.
          </p>

          <span className="text-xs text-lime-400 tracking-widest font-mono">
            END OF TIMELINE ✳
          </span>
        </div>

      </div>
    </section>
  );
}
