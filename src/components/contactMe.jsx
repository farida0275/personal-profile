import React from "react";

const ContactMe= () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-purple-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
            Contact Me
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            I’d love to collaborate and bring creative ideas to life. Whether it’s
            for a website, app, or digital design — feel free to reach out and let’s
            build something meaningful together!
          </p>

          <ul className="space-y-3 text-gray-700 text-sm md:text-base">
            <li>
              <i className="fas fa-envelope text-purple-600 mr-2"></i>
              galuhfaridasihmawardi@gmail.com
            </li>
            <li>
              <i className="fas fa-phone text-purple-600 mr-2"></i>
              +62 858-5453-6417
            </li>
          </ul>

          <div className="flex justify-center md:justify-start space-x-5 mt-8">
            <a
              href="https://www.instagram.com/galuh_fa02/"
              className="text-gray-600 hover:text-pink-500 transition text-2xl"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://github.com/farida0275"
              className="text-gray-600 hover:text-gray-900 transition text-2xl"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/galuh-farida-sihmawardi-a5aa0b374?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              className="text-gray-600 hover:text-blue-700 transition text-2xl"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>

        <form className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-1 font-medium">Message</label>
            <textarea
              placeholder="Type your message..."
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:opacity-90 transition-all"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactMe;