"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const experience = [
  {
    id: "jpmc",
    company: "JPMorganChase",
    location: "Mumbai, India · Hybrid",
    totalDuration: "2 yrs 4 mos",
    roles: [
      {
        title: "Software Engineer II",
        type: "Full-time",
        from: "Feb 2026",
        to: "Present",
        current: true,
      },
      {
        title: "Software Engineer",
        type: "Full-time",
        from: "Jul 2024",
        to: "Feb 2026",
        current: false,
      },
      {
        title: "SEP Intern",
        type: "Internship",
        from: "Jan 2024",
        to: "Jun 2024",
        current: false,
      },
      {
        title: "SEP Intern",
        type: "Internship",
        from: "Jun 2023",
        to: "Jul 2023",
        current: false,
      },
    ],
  },
  {
    id: "unocue",
    company: "UNOCUE",
    location: "Hybrid",
    totalDuration: "4 mos",
    roles: [
      {
        title: "Web Developer",
        type: "Internship",
        from: "Feb 2023",
        to: "May 2023",
        current: false,
        skills: ["PHP", "Node.js"],
      },
    ],
  },
  {
    id: "csi",
    company: "CSI – KJSCE Student's Chapter",
    location: "Mumbai, India",
    totalDuration: "1 yr 1 mo",
    roles: [
      {
        title: "Joint Financial Secretary",
        type: "Student Chapter",
        from: "Jun 2021",
        to: "Jun 2022",
        current: false,
      },
    ],
  },
];

const education = [
  {
    id: "kjsce",
    school: "KJ Somaiya College of Engineering, Vidyavihar",
    degree: "Bachelor of Technology — Computer Science",
    from: "2020",
    to: "2024",
    grade: "CGPA: 9.4",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12"
        >
          <motion.p
            custom={0}
            variants={fadeUp}
            className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4"
          >
            Career
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Experience & Education
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/50 max-w-xl">
            From building financial infrastructure at JPMorgan to shipping
            hackathon projects — a record of what I&apos;ve worked on and where
            I&apos;ve studied.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-[3fr_2fr] gap-8 items-start">
          {/* Work experience */}
          <div className="space-y-4">
            {experience.map((org, i) => (
              <motion.div
                key={org.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="rounded-xl border border-white/[0.07] bg-[#0e0e1c] p-6 hover:border-violet-500/20 transition-all duration-300"
              >
                {/* Company header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-semibold text-white text-base leading-snug">
                      {org.company}
                    </h3>
                    <div className="flex items-center gap-1 mt-1 text-xs text-white/35">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {org.location}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-white/30 mt-0.5">
                    {org.totalDuration}
                  </span>
                </div>

                {/* Roles */}
                <div className="space-y-0">
                  {org.roles.map((role, j) => (
                    <div
                      key={j}
                      className="relative pl-4 border-l border-white/[0.08] ml-1 pb-3 last:pb-0"
                    >
                      {/* Dot */}
                      <div
                        className={`absolute -left-[3px] top-1.5 w-1.5 h-1.5 rounded-full ${
                          role.current ? "bg-violet-400" : "bg-white/20"
                        }`}
                      />
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-sm text-white/80 font-medium">
                            {role.title}
                          </span>
                          <span className="ml-2 text-xs text-white/30">
                            · {role.type}
                          </span>
                          {"skills" in role && role.skills && (
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {role.skills.map((s) => (
                                <span
                                  key={s}
                                  className="text-xs px-1.5 py-0.5 rounded border border-white/10 bg-white/[0.04] text-white/40"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="shrink-0 text-xs text-white/30 whitespace-nowrap">
                          {role.from} – {role.to}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/25 mb-2">
              Education
            </p>
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                className="rounded-xl border border-white/[0.07] bg-[#0e0e1c] p-6 hover:border-violet-500/20 transition-all duration-300"
              >
                <div className="mb-3">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-3">
                    <span className="text-violet-400 font-bold text-sm">KJ</span>
                  </div>
                  <h3 className="font-semibold text-white text-sm leading-snug mb-1">
                    {edu.school}
                  </h3>
                  <p className="text-xs text-white/45">{edu.degree}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-white/30 pt-3 border-t border-white/[0.06]">
                  <span>
                    {edu.from} – {edu.to}
                  </span>
                  <span className="text-violet-400/70 font-medium">{edu.grade}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
