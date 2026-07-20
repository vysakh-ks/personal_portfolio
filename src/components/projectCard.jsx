import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";

export default function ProjectCard({ project }) {
  return (
    <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300">

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-4">
          {project.title}
        </h3>

        <p className="text-gray-400 mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="bg-violet-600 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>
    </div>
  );
}