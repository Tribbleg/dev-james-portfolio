import {
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiFlask,
  SiGit,
  SiGithub,
  SiMysql,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa6";
import aboutImage from "../assets/about-me.jpg";

function About() {
  const technologies = [
    { name: "HTML5", icon: <SiHtml5 />, color: "text-orange-500" },
    { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-500" },
    { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" },
    { name: "Python", icon: <SiPython />, color: "text-blue-400" },
    { name: "React", icon: <SiReact />, color: "text-cyan-400" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
    { name: "Flask", icon: <SiFlask />, color: "text-white" },
    { name: "Git", icon: <SiGit />, color: "text-orange-500" },
    { name: "GitHub", icon: <SiGithub />, color: "text-white" },
    { name: "MySQL", icon: <SiMysql />, color: "text-blue-400" },
  ];

  const stats = [
    { number: "3+", label: "Years Learning" },
    { number: "30+", label: "Projects Built" },
    { number: "10+", label: "Completed Websites" },
  ];

  return (
    <main className="min-h-screen bg-[#1C2534] px-4 py-16 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-14 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl md:text-6xl">
            About <span className="text-[#D868E8]">Me</span>
          </h1>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#70E7D5]"></div>
        </div>

        {/* Image and About Content */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* LEFT: Profile Image */}
          <div className="flex justify-center">
            <div className="h-[400px] w-full max-w-md overflow-hidden rounded-2xl border border-[#70E7D5]/40 bg-black shadow-[0_0_25px_rgba(112,231,213,0.15)] sm:h-[441px]">
              <img
                src={aboutImage}
                alt="Godwin James"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT: About Content */}
          <section>
            <h2 className="text-3xl font-bold sm:text-4xl">
              I am a passionate Full Stack{" "}
              <span className="text-[#70E7D5]">Web Developer</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Hello! I'm Godwin James, a Full-Stack Web Developer
              passionate about building modern, responsive and functional
              websites and web applications.
            </p>

            <p className="mt-4 leading-8 text-slate-300">
              With a background in Computing and Informatics, I enjoy
              transforming ideas into digital solutions. I'm continuously
              improving my skills, exploring new technologies and building
              projects that solve real-world problems.
            </p>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#70E7D5]/40 bg-[#192A3A] p-4 text-center shadow-[0_0_15px_rgba(112,231,213,0.15)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(112,231,213,0.35)]"
                >
                  <h3 className="text-3xl font-extrabold text-[#70E7D5]">
                    {stat.number}
                  </h3>

                  <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Technologies */}
            {/* Technologies */}
            <div className="mt-8">
              <h3 className="mb-5 text-xl font-bold">
                Technologies I've{" "}
                <span className="text-[#D868E8]">Worked With</span>
              </h3>

              <div className="flex flex-wrap items-center gap-4">
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    title={tech.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#70E7D5]/50 bg-[#192A3A] text-xl transition duration-300 hover:border-[#D868E8] hover:bg-[#D868E8]/10"
                  >
                    <span className={tech.color}>{tech.icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default About;
