import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-20 pt-16 pb-8 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-black tracking-tight text-white mb-2">
              Aryan Parmar
            </h3>
            <p className="text-sm text-gray-400 font-light">
              Crafting premium digital experiences.
            </p>
          </motion.div>
        </div>

        <div className="flex gap-4 items-center">
          {[
            { icon: Github, href: "https://github.com/", color: "hover:text-white" },
            { icon: Linkedin, href: "https://linkedin.com/", color: "hover:text-blue-400" },
            { icon: Mail, href: "mailto:aryan25.parmar@gmail.com", color: "hover:text-purple-400" },
          ].map(({ icon: Icon, href, color }, idx) => (
            <motion.a
              key={idx}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              className={`text-gray-500 transition-colors ${color}`}
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}
        </div>

        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -5, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 flex items-center justify-center rounded-full glass border border-white/10 hover:border-white/30 text-gray-400 hover:text-white shadow-lg transition-colors group"
        >
          <ArrowUp className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        </motion.button>
      </div>

      <div className="mt-16 text-center border-t border-white/5 pt-8 mx-auto max-w-7xl">
        <p className="text-xs text-gray-600 tracking-wider">
          &copy; {new Date().getFullYear()} ARYAN PARMAR. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};
