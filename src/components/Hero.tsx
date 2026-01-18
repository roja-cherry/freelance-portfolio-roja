import FadeIn from "./FadeIn";

const Hero = () => {
  return (
    <FadeIn>
      <section
        id="home"
        className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-6 max-w-6xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          I build scalable web & data-driven applications
        </h1>

        <p className="text-gray-400 max-w-2xl mb-8 text-lg">
          Entry-level full-stack developer with experience in React and Spring
          Boot, and a background in Machine Learning and Data Science. I enjoy
          building clean, functional, and reliable web applications for real use
          cases.
        </p>

        <div className="flex gap-4">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/20"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-gray-700 hover:border-gray-500 px-7 py-3 rounded-xl font-semibold"
          >
            Contact Me
          </a>
        </div>
      </section>
    </FadeIn>
  );
};

export default Hero;
