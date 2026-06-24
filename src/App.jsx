function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-blue-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Avani P</h1>

        <div className="space-x-4">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 bg-blue-100">
        <img
          src="/profile.jpeg"
          alt="Profile"
          className="w-40 h-40 rounded-full mx-auto mb-6 object-cover"
        />

        <h1 className="text-5xl font-bold mb-4">
          Hi, I'm Avani P
        </h1>

        <p className="text-xl">
          B.Tech Computer Science (Data Science) Student
        </p>

        <p className="mt-4 max-w-2xl mx-auto">
          Passionate about Web Development, React, Tailwind CSS,
          JavaScript, Python and building innovative solutions.
        </p>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          About Me
        </h2>

        <p className="max-w-3xl mx-auto text-center text-lg">
          I am Avani P, a B.Tech Computer Science (Data Science)
          student. I enjoy learning new technologies and building
          projects that solve real-world problems. I have experience
          with HTML, CSS, JavaScript, React, Python, C and Linux.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-white py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          <span className="bg-blue-200 px-4 py-2 rounded">HTML</span>
          <span className="bg-blue-200 px-4 py-2 rounded">CSS</span>
          <span className="bg-blue-200 px-4 py-2 rounded">JavaScript</span>
          <span className="bg-blue-200 px-4 py-2 rounded">React</span>
          <span className="bg-blue-200 px-4 py-2 rounded">Tailwind CSS</span>
          <span className="bg-blue-200 px-4 py-2 rounded">Python</span>
          <span className="bg-blue-200 px-4 py-2 rounded">C</span>
          <span className="bg-blue-200 px-4 py-2 rounded">Linux</span>
          <span className="bg-blue-200 px-4 py-2 rounded">GitHub</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">
              React + Tailwind Demo
            </h3>

            <p>
              A responsive web application built using React and
              Tailwind CSS showcasing modern UI design and reusable
              components.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-3">
              Automatic Goalkeeper System
            </h3>

            <p>
              A smart automation project designed to detect ball
              movement and automatically react to block shots using
              sensor-based technology.
            </p>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          Contact Me
        </h2>

        <form className="max-w-md mx-auto flex flex-col gap-4">

          <input
            type="text"
            placeholder="Enter your name"
            className="border p-3 rounded"
          />

          <input
            type="email"
            placeholder="Enter your email"
            className="border p-3 rounded"
          />

          <textarea
            rows="5"
            placeholder="Enter your message"
            className="border p-3 rounded"
          ></textarea>

          <button
            className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center p-4">
        © 2026 Avani P | Built with React & Tailwind CSS
      </footer>

    </div>
  );
}

export default App;