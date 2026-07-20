import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaReact, FaDocker, FaPython } from "react-icons/fa"
import { SiSpringboot, SiPostgresql, SiMysql, SiMongodb } from "react-icons/si"
import Button from "./button"
import resume from "../assets/vysakh-resume-2026 .pdf";

export default function Hero() {
  const techs = [
    { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
    { name: "Python", icon: <FaPython className="text-blue-500" /> },
    { name: "React", icon: <FaReact className="text-blue-500" /> },
    { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-blue-500" /> },
    
  ]

  const downloadResume = () => {
    console.log("Downloading resume...");
    const link = document.createElement("a");
    link.href = resume;
    link.download = "vysakh-resume-2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0B1120] text-white"
    >
      {/* Background Gradients */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute top-1/2 -right-32 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-8">
        <div className="grid w-full gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="mb-4 inline-flex w-fit items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              👋 Available for opportunities
            </span>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Hi I'm <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
                Vysakh
              </span>
              <br />
            </h1>
              <p className="bg-gradient-to-r text-3xl mt-4 mb-2 from-violet-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
                Senior Backend Developer
              </p>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
            I'm a Senior Backend Developer specializing in Python and backend architecture. 
            Passionate about building scalable solutions, 
            I'm currently enhancing my expertise in React and Java to become a well-rounded Full Stack Developer capable of delivering complete web applications.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-full text-white font-semibold">
                View Projects
              </a>

              <Button onClick={downloadResume} className="border border-violet-500 bg-transparent hover:bg-violet-500/10">
                Download Resume
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-2xl text-gray-300">
              <a href="https://github.com" className="hover:text-violet-400">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" className="hover:text-violet-400">
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <div className="grid w-full max-w-md gap-5">
              {techs.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-800/70 p-5 backdrop-blur"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{tech.icon}</div>
                    <div>
                      <p className="font-semibold">{tech.name}</p>
                      <p className="text-sm text-gray-400">Production ready</p>
                    </div>
                  </div>

                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
                    ✓
                  </span>
                </motion.div>
              ))}

              <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-sky-500/10 p-6">
                <p className="text-sm text-gray-400">Latest Focus</p>
                <h3 className="mt-2 text-2xl font-bold">
                  React Web Applications
                </h3>
                <p className="mt-2 text-gray-300">
                  Building intelligent web applications with React and Spring Boot
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}