import React, { useEffect, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
// Correct imports:
// Currently incorrect in your App.jsx:
import restImg from './rest.png' 
import shopImg from './shop.png' 
import tradeImg from './trade.png' 


const Portfolio = () => {
  const projects = [
    { title: "Restaurant site landing page", desc: "Creative web experience", image: restImg },
    { title: "dropship store", desc: "Amazing design project", image: shopImg },
    { title: "Auto gold automated trade bot", desc: "Interactive app design", image: tradeImg },
  ];

  const skills = [
    { name: "React", level: 90 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Framer Motion", level: 70 },
    { name: "JavaScript", level: 95 },
    { name: "html", level: 95 },
      { name: "python", level: 75 },
  ];

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  const heroControls = useAnimation();
  const aboutControls = useAnimation();
  const skillsControls = useAnimation();
  const projectsControls = useAnimation();
  const contactControls = useAnimation();

  const sectionRefs = {
    hero: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    contact: useRef(null),
  };

  const handleScrollAnimation = () => {
    const scrollY = window.scrollY + window.innerHeight / 1.3;

    Object.entries(sectionRefs).forEach(([key, ref]) => {
      if (ref.current && scrollY > ref.current.offsetTop) {
        switch (key) {
          case "hero": heroControls.start("visible"); break;
          case "about": aboutControls.start("visible"); break;
          case "skills": skillsControls.start("visible"); break;
          case "projects": projectsControls.start("visible"); break;
          case "contact": contactControls.start("visible"); break;
        }
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScrollAnimation);
    handleScrollAnimation();
    return () => window.removeEventListener("scroll", handleScrollAnimation);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.5 } },
  };

  return (
    <div className="bg-gradient-to-b from-purple-900 via-indigo-900 to-black text-white font-sans scroll-smooth">

      {/* HERO SECTION */}
      <section ref={sectionRefs.hero} className="h-screen relative flex flex-col justify-center items-center text-center overflow-hidden">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={{
            background: { color: { value: "transparent" } },
            fpsLimit: 60,
            interactivity: { events: { onHover: { enable: true, mode: "repulse" } } },
            particles: {
              color: { value: "#8b5cf6" },
              links: { enable: true, color: "#8b5cf6", distance: 150 },
              move: { enable: true, speed: 1 },
              number: { value: 50 },
              size: { value: { min: 2, max: 5 } },
            },
          }}
        />

        <motion.h1
          initial="hidden"
          animate={heroControls}
          variants={fadeInUp}
          className="text-6xl md:text-7xl font-bold mb-4 z-10"
        >
          Hi, I'm <span className="text-indigo-400">Egbo Charles</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate={heroControls}
          variants={fadeIn}
          className="text-xl max-w-xl z-10"
        >
          I craft modern, interactive web experiences with impressive animations and stunning designs.
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          href="#projects"
          className="mt-8 inline-block bg-indigo-500 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-indigo-400 transition-all z-10"
        >
          Explore My Work
        </motion.a>
      </section>

      {/* ABOUT SECTION */}
      <section ref={sectionRefs.about} id="about" className="py-20 px-8 text-center">
        <motion.h2
          initial="hidden"
          animate={aboutControls}
          variants={fadeInUp}
          className="text-4xl font-bold mb-8"
        >
          About Me
        </motion.h2>
        <motion.p
          initial="hidden"
          animate={aboutControls}
          variants={fadeIn}
          className="max-w-3xl mx-auto text-gray-300 text-lg"
        >
         I am a passionate developer at the intersection of creativity and technology.
          My expertise is in architecting captivating, functional, robust, and interactive digital platforms.
           I specialize in building unique solutions, merging technical precision with creative flair. 
           The core goal of every project is to deliver a unique service and leave a lasting impression.
        </motion.p>
      </section>

      {/* SKILLS SECTION */}
      <section ref={sectionRefs.skills} id="skills" className="py-20 px-8 bg-black/30">
        <h2 className="text-4xl font-bold text-center mb-12">Skills</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial="hidden"
              animate={skillsControls}
              variants={fadeInUp}
              transition={{ delay: index * 0.2 }}
              className="bg-white/10 p-5 rounded-xl shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
              <div className="w-full h-4 bg-white/20 rounded-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: index * 0.2 }}
                  className="h-4 bg-indigo-500 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section ref={sectionRefs.projects} id="projects" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial="hidden"
              animate={projectsControls}
              variants={fadeInUp}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 rounded-xl shadow-lg overflow-hidden cursor-pointer"
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-gray-300">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section ref={sectionRefs.contact} id="contact" className="py-20 px-8 bg-black/20 text-center">
        <h2 className="text-4xl font-bold mb-8">Contact Me</h2>
        <motion.form
          initial="hidden"
          animate={contactControls}
          variants={fadeIn}
          className="max-w-2xl mx-auto flex flex-col gap-6"
        >
          <input type="text" placeholder="Name" className="p-4 rounded-xl bg-white/10 focus:bg-white/20 outline-none" />
          <input type="email" placeholder="Email" className="p-4 rounded-xl bg-white/10 focus:bg-white/20 outline-none" />
          <textarea placeholder="Message" className="p-4 rounded-xl bg-white/10 focus:bg-white/20 outline-none" rows="5"></textarea>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-500 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-indigo-400 transition-all"
          >
            Send Message
          </motion.button>
        </motion.form>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center bg-black/30">
        <p className="text-gray-400">© 2025 Egbocharles. All Rights Reserved.</p>
        <div className="flex justify-center gap-6 mt-4">
          
          <a href="https://github.com/charlesegbo631-code/goldbot" className="hover:text-indigo-400 transition">GitHub</a>
   
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
