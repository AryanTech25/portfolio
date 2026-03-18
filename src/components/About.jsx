import { motion } from "framer-motion";

export const About = () => {
  return (
    <section className="relative py-32 px-4 flex items-center justify-center min-h-screen">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -translate-y-1/2 -z-10"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16"
      >
        <motion.div
          whileHover={{ y: -10 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-3xl opacity-50 blur-2xl z-0"></div>
          <div className="relative z-10 w-full h-full glass rounded-3xl overflow-hidden border border-white/20 p-2">
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-80" />
            </div>
          </div>
        </motion.div>

        <div className="flex-1 space-y-8 glass p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg md:text-xl text-gray-300 leading-relaxed font-light"
          >
            Looking to establish a career in computer science engineering and
            work in a growth-oriented organization where I can contribute to
            development while enhancing my skills and expertise.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};
