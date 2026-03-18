import { motion, useMotionValue, useTransform } from "framer-motion";

const projects = [
  {
    title: "AI-Powered Student Focus & Fatigue Monitoring System",
    description: "OpenCV + MediaPipe system detecting fatigue during study sessions.",
    techStack: ["OpenCV", "MediaPipe", "Python"],
  },
  {
    title: "GSFC University Syllabus Management Portal",
    description: "Full-stack Django system for managing university course syllabi.",
    techStack: ["Django", "Python", "SQLite", "HTML", "CSS"],
  },
  {
    title: "AI Mental Health Awareness Tool",
    description: "Machine learning app predicting stress levels using FastAPI.",
    techStack: ["FastAPI", "Python", "Machine Learning"],
  },
  {
    title: "AI Code Review Bot",
    description: "AI system using Google Gemini API that reviews code and suggests improvements.",
    techStack: ["Gemini API", "Node.js", "AI"],
  },
  {
    title: "HopeBank",
    description: "Donation platform connecting donors with NGOs and social causes.",
    techStack: ["React", "Express", "Node.js", "MongoDB"],
  },
];

const ProjectCard = ({ project }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  // Lighting overlay calculations
  const lightX = useTransform(x, [-100, 100], [100, 0]);
  const lightY = useTransform(y, [-100, 100], [100, 0]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const currentX = e.clientX - rect.left - rect.width / 2;
    const currentY = e.clientY - rect.top - rect.height / 2;
    x.set(currentX);
    y.set(currentY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ perspective: 1200 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-3xl cursor-pointer"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full glass rounded-3xl p-8 border border-white/10 relative overflow-hidden group shadow-2xl bg-gradient-to-br from-[#111] to-[#0a0a0a]"
      >
        {/* Dynamic Light Reflection Reflection */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 60%)`,
            x: useTransform(x, [-100, 100], [-50, 50]),
            y: useTransform(y, [-100, 100], [-50, 50]),
          }}
        />

        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
              {project.title}
            </h3>
            <p className="text-gray-400 leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          <div className="mt-auto">
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium tracking-wide bg-white/5 text-purple-200 rounded-full border border-white/10 group-hover:border-purple-500/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="relative py-32 px-4 min-h-screen bg-[#050505]">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={index === 0 || index === 3 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
