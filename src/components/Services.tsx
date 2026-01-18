const services = [
  {
    title: "Frontend Development",
    desc: "Modern, responsive web apps using React, TypeScript, and Tailwind CSS.",
  },
  {
    title: "Backend Development",
    desc: "Secure, scalable APIs with Spring Boot, JWT authentication, and databases.",
  },
  {
    title: "Full-Stack Solutions",
    desc: "End-to-end applications from UI to backend, ready for production.",
  },
]

const Services = () => {
  return (
    <section id="services" className="py-20 px-6 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        What I Can Do For You
      </h2>

      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-700 transition"
          >
            <h3 className="text-xl font-semibold mb-3">
              {service.title}
            </h3>
            <p className="text-gray-400">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
