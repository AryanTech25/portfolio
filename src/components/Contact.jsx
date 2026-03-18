import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="relative py-32 px-4 min-h-screen flex items-center bg-[#050505] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-full max-h-lg bg-blue-600/10 rounded-full blur-[200px] pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
            Let's Connect
          </h2>
          <p className="text-gray-400 text-lg md:text-xl font-light">
            Feel free to reach out for collaborations or just a friendly hello
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* GitHub Box */}
          <motion.a
            href="https://github.com/AryanTech25"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex flex-col items-center justify-center p-10 rounded-3xl glass border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all group"
          >
            <div className="w-20 h-20 rounded-2xl bg-gray-800/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 mb-6 border border-gray-700/50">
              <Github className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">GitHub</h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Check out my repos</p>
          </motion.a>

          {/* LinkedIn Box */}
          <motion.a
            href="https://www.linkedin.com/in/aryan-parmar-7961382b8"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col items-center justify-center p-10 rounded-3xl glass border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group"
          >
            <div className="w-20 h-20 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 mb-6 border border-blue-500/20">
              <Linkedin className="w-10 h-10 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">LinkedIn</h3>
            <p className="text-gray-400 group-hover:text-blue-300 transition-colors">Let's connect</p>
          </motion.a>

          {/* Contact Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col items-center justify-center p-10 rounded-3xl glass border border-white/5 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all group"
          >
            <div className="w-20 h-20 rounded-2xl bg-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 mb-6 border border-purple-500/20">
              <Mail className="w-10 h-10 text-purple-400" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-6">Contact Me</h3>
            
            <div className="flex flex-col gap-4 w-full">
              <a href="mailto:aryan25.parmar@gmail.com" className="bg-white/5 p-3 rounded-xl border border-white/5 text-gray-300 hover:text-purple-400 hover:border-purple-500/30 transition-all flex items-center justify-center gap-3">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium tracking-wide">Email Me</span>
              </a>
              
              <a href="tel:+919727804230" className="bg-white/5 p-3 rounded-xl border border-white/5 text-gray-300 hover:text-purple-400 hover:border-purple-500/30 transition-all flex items-center justify-center gap-3">
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium tracking-wide">+91 9727804230</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
