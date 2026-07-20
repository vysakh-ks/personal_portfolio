import { motion } from "framer-motion";
import projects from "../data/projects";
import ProjectCard from "./projectCard";
 
 export default function Projects() {
    return (
        <section id="projects" className="bg-[#0F172A] text-white py-24">

            <div className="max-w-7xl mx-auto px-8">

                <h2 className="text-5xl text-center font-bold mb-4" >
                    Projects
                </h2>
                <p className="text-2xl text-center text-gray-400 mb-16">
                    Here are some of the projects I have worked on
                </p>

                <div>
                    <motion.div
                        key={projects.id}
                        whileHover={{ scale: 1.05 }}
                    >
                        {
                            projects.map((project) => (
                                <ProjectCard project={project} />
                            ))
                        }
                    </motion.div>
                </div>
            </div>

        </section>
    )
}