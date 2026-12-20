import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaGithub,
  FaCode,
  FaLaptopCode,
  FaTools,
  FaPhp,
  FaDatabase,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiTailwindcss,
  SiGit,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiBootstrap,
  SiVite,
  SiPhpmyadmin,
  SiC,
} from "react-icons/si";

import useReveal from "../hooks/useReveal";

const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Building modern and responsive web interfaces",
    icon: <FaLaptopCode />,
    number: "01",
    skills: [
      {
        name: "HTML5",
        icon: <FaHtml5 />,
        color: "text-orange-500",
      },
      {
        name: "CSS3",
        icon: <FaCss3Alt />,
        color: "text-blue-500",
      },
      {
        name: "JavaScript",
        icon: <FaJs />,
        color: "text-yellow-400",
      },
      {
        name: "React.js",
        icon: <FaReact />,
        color: "text-sky-400",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-cyan-400",
      },
      {
        name: "Bootstrap",
        icon: <SiBootstrap />,
        color: "text-purple-400",
      },
      {
        name: "JSX",
        icon: <FaCode />,
        color: "text-sky-300",
      },
      {
        name: "Vite",
        icon: <SiVite />,
        color: "text-purple-400",
      },
    ],
  },
  {
    title: "Backend Development",
    subtitle: "Server-side development and database management",
    icon: <FaDatabase />,
    number: "02",
    skills: [
      {
        name: "Node.js",
        icon: <SiNodedotjs />,
        color: "text-green-500",
      },
      {
        name: "Express.js",
        icon: <SiExpress />,
        color: "text-gray-300",
      },
      {
        name: "MongoDB",
        icon: <SiMongodb />,
        color: "text-green-400",
      },
      {
        name: "PHP",
        icon: <FaPhp />,
        color: "text-indigo-400",
      },
      {
        name: "MySQL",
        icon: <SiMysql />,
        color: "text-sky-400",
      },
      {
        name: "MySQLi",
        icon: <FaDatabase />,
        color: "text-blue-400",
      },
      {
        name: "SQL",
        icon: <FaDatabase />,
        color: "text-cyan-400",
      },
      {
        name: "phpMyAdmin",
        icon: <SiPhpmyadmin />,
        color: "text-orange-400",
      },
    ],
  },
  {
    title: "Programming Languages",
    subtitle: "Logic, programming fundamentals and problem-solving",
    icon: <FaCode />,
    number: "03",
    skills: [
      {
        name: "C",
        icon: <SiC />,
        color: "text-blue-400",
      },
      {
        name: "C++",
        icon: <SiCplusplus />,
        color: "text-blue-500",
      },
      {
        name: "Python",
        icon: <FaPython />,
        color: "text-yellow-300",
      },
      {
        name: "Java",
        icon: <FaJava />,
        color: "text-red-400",
      },
    ],
  },
  {
    title: "Tools & Platforms",
    subtitle: "Development workflow, version control and collaboration",
    icon: <FaTools />,
    number: "04",
    skills: [
      {
        name: "Git",
        icon: <SiGit />,
        color: "text-orange-500",
      },
      {
        name: "GitHub",
        icon: <FaGithub />,
        color: "text-white",
      },
    ],
  },
];

export default function Skills({ onVisible }) {
  const [ref, visible] = useReveal((isVisible) => {
    if (isVisible && onVisible) onVisible();
  });

  let animationIndex = 0;

  return (
    <section
      id="skills"
      ref={ref}
      className="relative overflow-hidden bg-transparent text-white py-28 px-6 md:px-12"
    >
            <div className="absolute top-1/3 right-0 w-80 h-80 bg-lime-400/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="text-lime-400 text-sm tracking-widest font-mono">
              02 /
            </span>

            <div className="h-px w-12 bg-lime-400/50" />

            <span className="text-gray-500 uppercase text-xs tracking-[0.3em]">
              My toolkit
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-end mb-20">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Tools of
              <br />
              <span className="text-lime-400">the trade.</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-md md:ml-auto">
              Technologies and tools I use to build, experiment, solve problems,
              and bring digital ideas to life.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {skillGroups.map((group, groupIndex) => (
            <div
              key={group.number}
              style={{
                transitionDelay: `${groupIndex * 150}ms`,
              }}
              className={`grid lg:grid-cols-[0.75fr_1.25fr] border border-white/10 bg-white/[0.02] transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="p-7 md:p-9 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="flex items-center justify-between mb-10">
                  <span className="text-xs font-mono tracking-widest text-lime-400">
                    {group.number} / CATEGORY
                  </span>

                  <span className="text-2xl text-gray-600">{group.icon}</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  {group.title}
                </h3>

                <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                  {group.subtitle}
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span className="h-px w-8 bg-lime-400" />
                  <span className="text-xs text-gray-600 font-mono">
                    {String(group.skills.length).padStart(2, "0")} TECHNOLOGIES
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-9">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {group.skills.map((skill) => {
                    const index = animationIndex++;

                    return (
                    
                      <div
                        key={skill.name}
                        style={{
                          transitionDelay: `${index * 70}ms`,
                        }}
                        className={`transition-[opacity,transform] duration-700 ease-out ${
                          visible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-5"
                        }`}
                      >
                        {/* Inner card: hover animation only */}
                        <div
                          className="group flex items-center gap-3 p-4 min-h-[76px]
          border border-white/[0.07]
          bg-white/[0.02]
          hover:bg-lime-400/[0.06]
          hover:border-lime-400/40
          hover:-translate-y-1
          transition-[background-color,border-color,transform]
          duration-500 ease-in-out delay-100"
                        >
                          <span
                            className={`text-2xl ${skill.color}
            group-hover:scale-150
            transition-transform duration-200`}
                          >
                            {skill.icon}
                          </span>

                          <span className="text-sm text-gray-500 group-hover:text-white transition-colors duration-200">
                            {skill.name}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-7 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-sm text-gray-500">The learning never stops.</p>

          <span className="text-xs text-lime-400 font-mono tracking-widest">
            ALWAYS EXPLORING ✳
          </span>
        </div>
      </div>
    </section>
  );
}
