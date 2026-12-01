import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCalendar,
  FiFolder,
  FiMapPin,
} from "react-icons/fi";
import { education, projects } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageContext";

export default function Education() {
  const { copy } = useLanguage();
  const edu = copy.education;

  return (
    <section id="education" className="py-20 md:py-32 relative">
      <div className="hero-glow bg-primary/10 top-1/4 right-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            {edu.title} <span>{edu.titleHighlight}</span>
          </h2>
          <p className="text-center text-gray-500 -mt-8 mb-12 text-sm">
            {edu.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="min-w-0 md:col-span-3 glass rounded-2xl p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-24 h-14 rounded-xl overflow-hidden border border-white/10 bg-white/5 shrink-0">
                  <img
                    src="/img/unip.jpeg"
                    alt="UNIP — Universidade Paulista"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {edu.status}
                </span>
              </div>

              <p className="text-primary font-mono text-xs uppercase tracking-wider mb-2">
                {edu.level}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4">
                {edu.degree}
              </h3>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400 mb-5">
                <span className="inline-flex items-center gap-2">
                  <FiBookOpen className="text-primary shrink-0" size={15} />
                  {education.institution}
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiCalendar className="text-primary shrink-0" size={15} />
                  {edu.period}
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiMapPin className="text-primary shrink-0" size={15} />
                  {education.location}
                </span>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {edu.description}
              </p>

              <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-3">
                {edu.competencies}
              </h4>
              <div className="flex flex-wrap gap-2">
                {edu.highlights.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="min-w-0 md:col-span-2 glass rounded-2xl p-6 flex flex-col"
          >
            <h3 className="text-white font-semibold">{edu.academicProjectsTitle}</h3>
            <p className="text-xs text-gray-500 mt-1 mb-5">
              {edu.academicProjectsSubtitle}
            </p>

            <div className="space-y-3">
              {education.academicProjects.map((item) => {
                const project = item.projectId
                  ? projects.find((p) => p.id === item.projectId)
                  : undefined;
                const href = project?.link ?? item.link ?? "#projects";
                const external = href.startsWith("http");

                return (
                  <a
                    key={item.id}
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-3 p-3 rounded-xl glass-light hover:border-primary/30 transition-all"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <FiFolder size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm text-gray-200 font-medium group-hover:text-primary transition-colors truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {edu.projectNotes[item.id]}
                      </div>
                    </div>
                    <FiArrowUpRight
                      className="ml-auto text-gray-600 group-hover:text-primary transition-colors shrink-0"
                      size={16}
                    />
                  </a>
                );
              })}
            </div>

            <a
              href="#projects"
              className="mt-auto pt-5 inline-flex items-center gap-2 text-sm text-primary hover:text-secondary transition-colors"
            >
              {edu.viewAllProjects}
              <FiArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
