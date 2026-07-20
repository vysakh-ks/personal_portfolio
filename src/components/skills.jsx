import { motion } from "framer-motion";
import {
  FaReact,
  FaJava,
  FaGitAlt,
  FaDocker,
  FaGithub,
  FaPython,
  FaBitbucket,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiHtml5,
  SiRedis,
  SiDjango,
  SiFlask,
  SiFastapi,
  SiVsco,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

export default function Skills() {

    const skillGroups = [
            {
                title: "Frontend",
                skills: [
                { name: "React", icon: <FaReact className="text-sky-400" /> },
                { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
                { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
                { name: "HTML:", icon: <SiHtml5 className="text-cyan-400" /> },

                ],
            },
            {
                title: "Backend",
                skills: [
                { name: "Python", icon: <FaPython className="text-sky-400" /> },
                { name: "Django", icon: <SiDjango className="text-sky-400" /> },
                { name: "Flask", icon: <SiFlask className="text-sky-400" /> },
                { name: "FastAPI", icon: <SiFastapi className="text-sky-400" /> },
                { name: "Java", icon: <FaJava className="text-red-500" /> },
                { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
                { name: "REST APIs", icon: "🌐" },
                ],
            },
            {
                title: "Database",
                skills: [
                { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
                { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
                ],
            },
            {
                title: "Tools",
                skills: [
                { name: "Git", icon: <FaGitAlt className="text-orange-500" /> },
                { name: "GitHub", icon: <FaGithub /> },
                { name: "Bitbucket", icon: <FaBitbucket className="text-green-400" /> },
                { name: "Docker", icon: <FaDocker className="text-blue-400" /> },
                { name: "Redis", icon: <SiRedis  className="text-red-400" /> },
                { name: "VS Code",icon: <VscVscode className="text-blue-500" />,},
                { name: "Postman",icon: <SiPostman className="text-orange-500" />,},
                ],
            },
            ];

    return (
        <section id="skills"
        className = "bg-[#0B1120] text-white py-24"
        >
            <div className="w-max-7xl mx-auto px-8">
                <h2 className="text-5xl font-bold text-center mb-4">
                    Skills
                </h2>
                <p className="text-gray-400 text-center mb-16">
                    Here are some of the technologies I've worked with:
                </p>

                <div className="flex flex-wrap justify-center gap-8">
                    {skillGroups.map((item) => (
                        <motion.div
                            key = {item.title}
                            whileHover={{ y: -8 }}
                            className="bg-slate-800 rounded-2xl p-4 w-300 items-center"
                        >
                            <h3 className="text-2xl font-semibold mb-6 text-violet-400">
                                {item.title}
                            </h3>

                            <div>
                                {
                                item.skills.map((skill) => (
                                    <div
                                    key = "skill.name"
                                    className = "flex items-center gap-3 bg-slate-700 rounded-lg p-3"
                                    >
                                        <span className="text-2xl">{skill.icon}</span>
                                        <span>{skill.name}</span>
                                    </div>

                                ))
                                }
                            </div>

                        </motion.div>
                    ))}
   
                </div>
            </div>
        </section>
    )
}