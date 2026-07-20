import { motion } from "framer-motion";
import { FaLaptopCode, FaCode, FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";
import Button from "./button";
import resume from "../assets/vysakh-resume-2026 .pdf";

const downloadResume = () => {
    console.log("Downloading resume...");
    const link = document.createElement("a");
    link.href = resume;
    link.download = "vysakh-resume-2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
export default function About() {
  const cards = [
    {
      icon: <FaBriefcase />,
      title: "Experience",
      value: "4.5+ Years",
    },
    {
      icon: <FaCode />,
      title: "Projects",
      value: "10+",
    },
    {
      icon: <FaLaptopCode />,
      title: "Technologies",
      value: "Python • Spring Boot • React.js",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "India/Kerala",
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#0F172A] text-white py-24 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-5"
        >
          About Me
        </motion.h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          Passionate Backend Developer with a strong foundation in python, 
          Proficient in building robust and efficient APIs,
          Skilled in problem-solving and eager to contribute to dynamic projects.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left */}

          <div className="grid grid-cols-2 gap-5">

            {cards.map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ scale: 1.05 }}
                className="bg-slate-800 rounded-2xl p-6 shadow-lg"
              >
                <div className="text-4xl text-violet-500 mb-4">
                  {card.icon}
                </div>

                <h3 className="font-bold text-xl">
                  {card.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {card.value}
                </p>
              </motion.div>
            ))}

          </div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold mb-5">
              Who I Am
            </h3>

            <p className="text-gray-300 leading-8 mb-8">
              I'm a Senior Backend Developer with strong expertise in Python and experience building scalable, 
              reliable, and high-performance backend applications. 
              I'm currently expanding my full-stack development skills by learning React for modern frontend development and Java for enterprise application development.
              I enjoy solving complex problems, learning new technologies, 
              and building applications that deliver real-world value.
            </p>

            <Button onClick={downloadResume}>
              Download Resume
            </Button>

          </motion.div>

        </div>
      </div>
    </section>
  );
}