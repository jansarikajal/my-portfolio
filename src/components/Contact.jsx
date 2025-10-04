import React from "react";
import FadeInSection from "./FadeInSection";

const Contact = () => {
  return (
    <FadeInSection>
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800 text-center text-gray-900 dark:text-white">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <p className="mb-6">Email: <a href="mailto:kajal@example.com" className="text-blue-500 hover:underline">kajal@example.com</a></p>
        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input type="text" placeholder="Your Name" className="p-3 border rounded dark:bg-gray-700 dark:border-gray-600" />
          <input type="email" placeholder="Your Email" className="p-3 border rounded dark:bg-gray-700 dark:border-gray-600" />
          <textarea placeholder="Your Message" className="p-3 border rounded dark:bg-gray-700 dark:border-gray-600"></textarea>
          <button className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600">Send Message</button>
        </form>
      </section>
    </FadeInSection>
  );
};

export default Contact;
