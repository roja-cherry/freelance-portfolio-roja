import FadeIn from "./FadeIn";

const DataScience = () => {
  return (
    <section id="data-science" className="py-28 px-6">
      <FadeIn>
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <h2 className="text-4xl font-bold text-center mb-4">
            Machine Learning & Data Science
          </h2>

          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Alongside web development, I have hands-on experience working with
            data, building machine learning models, and applying them to
            real-world problems.
          </p>

          {/* Content Grid */}
          <div className="grid gap-10 md:grid-cols-2 items-start hover:-translate-y-1">
            {/* Left: Experience Summary */}
            <div className="bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700 hover:-translate-y-1 hover:shadow-xl transition-transform duration-300">
              <h3 className="text-2xl font-semibold mb-4">My Experience</h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                I have worked on data preprocessing, exploratory data analysis,
                and machine learning model development using Python. My focus
                has been on understanding data, choosing the right approach, and
                evaluating models effectively.
              </p>

              <div className="flex flex-wrap gap-2 hover:-translate-y-1 hover:shadow-xl transition-transform duration-300">
                {[
                  "Python",
                  "Machine Learning",
                  "Data Analysis",
                  "Deep Learning",
                  "TensorFlow / Keras",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="bg-purple-600/10 text-purple-400 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Project Card */}
            <div className="bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700 hover:-translate-y-1 hover:shadow-xl transition-transform duration-300">
              <h3 className="text-2xl font-semibold mb-4">
                Music Genre Classification
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                Developed a machine learning model to classify music tracks into
                different genres based on audio features. The project involved
                preprocessing audio data, training a neural network, and
                evaluating model performance.
              </p>

              <ul className="list-disc list-inside text-gray-400 space-y-2 mb-6">
                <li>Worked with audio datasets and extracted features</li>
                <li>Built and trained a Recurrent Neural Network (RNN)</li>
                <li>Evaluated performance using accuracy and loss metrics</li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {["RNN", "Python", "TensorFlow", "Data Preprocessing"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="bg-blue-600/10 text-blue-400 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ),
                )}
                <div className="mt-8">
                  <a
                    href="https://github.com/roja-cherry/music-genre-classifier_roja.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
      inline-block
      border border-gray-600
      hover:border-gray-400
      px-6 py-2
      rounded-lg
      font-medium
      transition
    "
                  >
                    View Code on GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default DataScience;
