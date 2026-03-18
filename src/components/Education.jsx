import { motion } from "framer-motion";

const educationData = [
  {
    title: "Bachelor’s in Computer Engineering",
    institution: "GSFC University",
    date: "2025 – Present",
  },
  {
    title: "Diploma in Computer Engineering",
    institution: "Polytechnic, MSU",
    date: "2022 – 2025",
  },
  {
    title: "SSC",
    institution: "MS University Experimental School",
    date: "March 2022",
  },
];

export const Education = () => {
  return (
    <section className="relative py-32 px-4 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Animated path line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-8 md:left-1/2 -ml-px w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-transparent z-0"
          ></motion.div>

          <div className="space-y-16">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center md:justify-between flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Glowing Node */}
                <div className="absolute left-8 md:left-1/2 -ml-3 md:-ml-3 w-6 h-6 rounded-full border-4 border-[#0a0a0a] bg-blue-500 shadow-[0_0_15px_3px_rgba(59,130,246,0.5)] z-10 top-0 md:top-1/2 md:-translate-y-1/2"></div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ml-20 md:ml-0 glass p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-colors duration-300 relative group`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur-md -z-10"></div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-lg text-gray-400 mb-4">{item.institution}</p>
                  <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-white/5 text-purple-300 border border-white/10">
                    {item.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
