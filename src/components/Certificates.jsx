import { motion } from "framer-motion";

const certificates = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Aug 2024",
  },
  {
    title: "Python 101 for Data Science",
    issuer: "IBM Cognitive Class",
    date: "May 2023",
  },
  {
    title: "Machine Learning A-Z",
    issuer: "Udemy",
    date: "Nov 2023",
  },
];

export const Certificates = () => {
  return (
    <section className="relative py-32 px-4 shadow-inner bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl blur opacity-20 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative glass p-8 rounded-2xl border border-white/10 group-hover:border-amber-500/50 transition-colors bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-gray-400 font-medium">{cert.issuer}</p>
                </div>
                <div className="mt-8 flex justify-between items-center">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-200/50">
                    {cert.date}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
