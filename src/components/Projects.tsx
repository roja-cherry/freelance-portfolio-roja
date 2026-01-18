import FadeIn from "./FadeIn";

const projects = [
  {
    title: "iMarket – E-commerce Platform",
    description:
      "A microservices-based e-commerce system with secure authentication, API Gateway, and scalable backend services.",
    tech: ["Spring Boot", "Microservices", "JWT", "React", "PostgreSQL"],
  },
  {
    title: "Quiz Web Application",
    description:
      "A full-stack quiz platform where admins upload quizzes via Excel and users participate with real-time leaderboard updates.",
    tech: ["Spring Boot", "React", "JWT", "PostgreSQL"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-28 px-6">
      <FadeIn>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Projects</h2>

          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            A few projects that reflect my experience in building real-world
            applications using modern technologies.
          </p>

          <div className="grid gap-10 md:grid-cols-2 ">
            {projects.map((project) => (
              <div
                key={project.title}
                className="
                bg-gray-800/70 
                backdrop-blur 
                rounded-2xl 
                p-8 
                border border-gray-700 
                hover:border-gray-500 
                transition hover:-translate-y-1 hover:shadow-xl transition-transform duration-300
              "
              >
                <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="
                      bg-blue-600/10 
                      text-blue-400 
                      px-3 
                      py-1 
                      rounded-full 
                      text-sm hover:-translate-y-1 hover:shadow-xl transition-transform duration-300
                    "
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default Projects;
