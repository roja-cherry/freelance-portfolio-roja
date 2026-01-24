const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 text-white bg-gray-950"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">
          Let’s Work Together
        </h2>

        <p className="text-gray-400 mb-10 text-lg">
          Have a project in mind or need help building a web application?
          Feel free to reach out — I usually respond within 24 hours.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="mailto:ambookenrohit@gmail.com"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            Email Me
          </a>

          <a
            href="https://wa.me/919947658410"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 hover:border-gray-400 px-8 py-4 rounded-xl font-semibold transition"
          >
            WhatsApp
          </a>
          <a
            href="https://www.linkedin.com/in/rohit-joseph-ambooken-45167a1b5"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 hover:border-gray-400 px-8 py-4 rounded-xl font-semibold transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
