import React from "react";
import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";

const projects = [
  { name: "Project One", description: "React + Tailwind project", link: "#" },
  { name: "Project Two", description: "React Native app", link: "#" },
  { name: "Project Three", description: "Full-stack app with Node.js", link: "#" },
];

const Projects = () => {
  return (
    <FadeInSection>
      <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800 text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-900 p-6 rounded shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{project.name}</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
              <a href={project.link} className="text-blue-500 hover:underline">View Project</a>
            </motion.div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
};

export default Projects;
