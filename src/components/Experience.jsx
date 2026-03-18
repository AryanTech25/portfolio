import { motion } from "framer-motion";

const experiences = [
  {
    title: "Syllabus Management Portal",
    company: "GSFC University",
    date: "Jan 2026 – Apr 2026",
    description:
      "Developing a full-stack web application using Django and PostgreSQL to manage and generate university course syllabi through a structured multi-step workflow. The system implements role-based access control for Admin and Faculty, enabling syllabus creation, subject management, and academic hierarchy handling across schools, programs, branches, and semesters. It also includes an automated PDF generation and merging system to produce individual subject syllabi and semester-wise syllabus books.",
    techStack: ["Python", "Django", "PostgreSQL", "HTML", "CSS", "JavaScript", "ReportLab", "xhtml2pdf"],
  },
  {
    title: "NOC Certificate Generator",
    company: "GSFC University",
    date: "Dec 2025 – Jan 2026",
    description:
      "Developed a Java desktop application that automates internship NOC certificate generation using Java Swing. Integrated Apache POI for Excel data processing and Apache PDFBox for dynamic PDF certificate generation.",
    techStack: ["Java", "Java Swing", "Apache POI", "Apache PDFBox", "Maven"],
  },
];

export const Experience = () => {
  return (
    <section className="relative py-32 px-4 min-h-screen flex items-center bg-[#0a0a0a]">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative left-4 md:left-0 border-l-2 md:border-l-0 md:border-t-2 border-white/10 md:pt-12 flex flex-col md:flex-row gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0 w-full"
            >
              <div className="absolute left-[-9px] md:left-1/2 md:-top-16 md:-ml-3 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.6)] z-10 md:hidden"></div>

              <div className="glass p-8 rounded-3xl border border-white/5 hover:border-cyan-500/50 transition-all duration-500 shadow-xl group">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-lg text-gray-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-block mt-2 md:mt-0 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/5 text-cyan-300 border border-white/10 w-max">
                    {exp.date}
                  </span>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6 font-light">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-white/5 text-gray-300 rounded-md border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
