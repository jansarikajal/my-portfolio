import React from "react";
import FadeInSection from "./FadeInSection";

const skills = ["React.js", "React Native", "JavaScript", "Tailwind CSS", "Node.js", "Git/GitHub"];

const Skills = () => {
  return (
    <FadeInSection>
      <section id="skills" className="py-20 bg-white dark:bg-gray-900 text-center text-gray-900 dark:text-white">
        <h2 className="text-3xl font-bold mb-6">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <span key={index} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded">{skill}</span>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
};

export default Skills;
