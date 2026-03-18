import { motion, useMotionValue, useTransform } from "framer-motion";

const techSkills = [
  "HTML", "CSS", "JavaScript", "PHP", "C", "C++", "Python", "Java",
  "DBMS", "Node.js", "Express", "React", "MongoDB", "PostgreSQL", "Django"
];

const softSkills = [
  "Leadership", "Communication", "Teamwork", "Detail Oriented",
  "Time Management", "Problem Solving", "Creative Thinking"
];

// Reusable 3D Tilt Card
const TiltCard = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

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
      style={{ perspective: 1000 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "tween", ease: "easeOut" }}
      className={`relative rounded-xl ${className}`}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full glass border border-white/10 rounded-xl flex items-center justify-center relative overflow-hidden group shadow-lg"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
        <div className="relative z-10 px-6 py-4 text-center text-sm md:text-base font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Skills = () => {
  return (
    <section className="relative py-32 px-4 min-h-screen flex items-center bg-[#050505]">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-16">
          <div>
            <h3 className="text-2xl font-semibold text-white/80 mb-8 pl-2 border-l-4 border-blue-500">
              Technical Skills
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {techSkills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <TiltCard>{skill}</TiltCard>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-white/80 mb-8 pl-2 border-l-4 border-purple-500">
              Soft Skills
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {softSkills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <TiltCard className="bg-gradient-to-br from-white/5 to-transparent">{skill}</TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
