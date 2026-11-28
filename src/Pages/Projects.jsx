import artsokImage from "../assets/artsok.jpg";
import portfolioImage from "../assets/devjames-portfolio.png";

const projects = [
  {
    name: "Artsok",
    description:
      "An art showcase platform where artists can display and share their creative work.",
    technologies: ["React", "Tailwind CSS"],
    link: "https://artsok-web.vercel.app/",
    image: artsokImage,
  },
  {
  name: "Dev/James Portfolio",
  description:
    "A personal developer portfolio showcasing my professional profile, skills, experience, and software development projects.",
  technologies: ["React", "Tailwind CSS", "React Router"],
  link: "YOUR_PORTFOLIO_WEBSITE_LINK",
  github: "YOUR_GITHUB_REPOSITORY_LINK",
  image:  portfolioImage,
 },
  {
    name: "Project Three",
    description: "Add your project description here.",
    technologies: ["Add Technologies"],
    link: "",
    image: null,
  },
  {
    name: "Project Four",
    description: "Add your project description here.",
    technologies: ["Add Technologies"],
    link: "",
    image: null,
  },
  {
    name: "Project Five",
    description: "Add your project description here.",
    technologies: ["Add Technologies"],
    link: "",
    image: null,
  },
  {
    name: "Project Six",
    description: "Add your project description here.",
    technologies: ["Add Technologies"],
    link: "",
    image: null,
  },
];

function Portfolio() {
  return (
    <main className="min-h-screen bg-[#1C2534] px-6 py-20 text-white sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            My <span className="text-[#D868E8]">Portfolio</span>
          </h1>

          <p className="mx-auto max-w-2xl text-gray-300">
            Explore some of my projects and work in software development.
          </p>
        </div>

        {/* Projects */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-[#70E7D5]/30 bg-[#192A3A] transition duration-300 hover:-translate-y-2 hover:border-[#D868E8]"
            >
              {/* Project Image */}
              <div className="h-52 overflow-hidden bg-[#111C29]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-500">
                    Project Image {index + 1}
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h2 className="mb-3 text-xl font-bold text-[#70E7D5]">
                  {project.name}
                </h2>

                <p className="mb-5 text-sm leading-6 text-gray-300">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="rounded-full border border-[#70E7D5]/30 px-3 py-1 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Live Demo */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-[#70E7D5] px-5 py-2 font-semibold text-[#192A3A] transition hover:bg-[#D868E8] hover:text-white"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Portfolio;
