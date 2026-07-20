import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0B1120] text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">

          <p className="text-violet-500 font-semibold uppercase tracking-widest">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Let's Build Something Amazing
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
            I'm currently available for freelance work,
            full-time opportunities.
            Feel free to reach out anytime.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-20">

          {/* Email */}

          <a
            href="mailto:ksvysakh81@gmail.com"
            className="group bg-slate-800 rounded-3xl p-8 hover:bg-violet-600 transition duration-300"
          >
            <FaEnvelope className="text-5xl mb-6 text-violet-400 group-hover:text-white" />

            <h3 className="text-2xl font-semibold">
              Email Me
            </h3>

            <p className="text-gray-400 group-hover:text-white mt-3">
              ksvysakh81@gmail.com
            </p>
          </a>

          {/* Phone */}

          <a
            href="tel:+919645328017"
            className="group bg-slate-800 rounded-3xl p-8 hover:bg-violet-600 transition duration-300"
          >
            <FaPhone className="text-5xl mb-6 text-violet-400 group-hover:text-white" />

            <h3 className="text-2xl font-semibold">
              Call Me
            </h3>

            <p className="text-gray-400 group-hover:text-white mt-3">
              +91 9645328017 / 8075328017
            </p>
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/vysakh-ks-bb445a201"
            target="_blank"
            rel="noreferrer"
            className="group bg-slate-800 rounded-3xl p-8 hover:bg-violet-600 transition duration-300"
          >
            <FaLinkedin className="text-5xl mb-6 text-violet-400 group-hover:text-white" />

            <h3 className="text-2xl font-semibold">
              LinkedIn
            </h3>

            <p className="text-gray-400 group-hover:text-white mt-3">
              Let's connect professionally.
            </p>
          </a>

          {/* GitHub */}

          <a
            href="https://github.com/vysakh-ks"
            target="_blank"
            rel="noreferrer"
            className="group bg-slate-800 rounded-3xl p-8 hover:bg-violet-600 transition duration-300"
          >
            <FaGithub className="text-5xl mb-6 text-violet-400 group-hover:text-white" />

            <h3 className="text-2xl font-semibold">
              GitHub
            </h3>

            <p className="text-gray-400 group-hover:text-white mt-3">
              Explore my open-source projects.
            </p>
          </a>

        </div>

        {/* Availability Card */}

        <div className="mt-16 rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 p-10 text-center">

          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse"></span>

            <span className="font-semibold text-lg">
              Available for Work
            </span>
          </div>

          <p className="text-gray-100">
            Looking for exciting Python, Java, Spring Boot,
            Backend development opportunities.
          </p>

        </div>

      </div>
    </section>
  );
}