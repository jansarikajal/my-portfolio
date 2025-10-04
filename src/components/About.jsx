import React from "react";
import FadeInSection from "./FadeInSection";

const About = () => {
  return (
    <FadeInSection>
      <section id="about" className="py-20 bg-white dark:bg-gray-800 text-center text-gray-900 dark:text-white">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="max-w-xl mx-auto text-gray-700 dark:text-gray-300">
          I am a passionate frontend developer with 10 years of experience in React.js, React Native, and building interactive web & mobile applications. I love turning ideas into functional, beautiful user experiences.
        </p>
      </section>
    </FadeInSection>
  );
};

export default About;
