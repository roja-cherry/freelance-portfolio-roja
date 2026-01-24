const DataScience = () => {
  return (
    <section id="data-science" className="py-28 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          Machine Learning & Data Science
        </h2>

        <p className="text-gray-400 max-w-3xl mx-auto mb-12">
          Additionally I am having hands-on experience working with data, performing analysis,
          and building machine learning models using Python. I enjoy applying
          data-driven approaches to solve practical problems.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {[
            "Python",
            "Machine Learning",
            "Data Analysis",
            "Deep Learning",
            "TensorFlow / Keras",
            "Feature Engineering",
          ].map((skill) => (
            <span
              key={skill}
              className="bg-purple-600/10 text-purple-400 px-4 py-2 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DataScience
