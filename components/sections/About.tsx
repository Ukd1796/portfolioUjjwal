"use client";

import { motion } from "framer-motion";

const interests = [
  "Federated Learning",
  "Autonomous Systems",
  "AI Research",
  "Data Infrastructure",
  "Entrepreneurship",
  "Capital Markets",
  "Python",
  "TypeScript",
  "LLMs",
  "Privacy-Preserving ML",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function About() {
  return (
    <section id="about" className="section-padding max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid md:grid-cols-2 gap-12 md:gap-20 items-start"
      >
        {/* Left — bio */}
        <div>
          <motion.p
            custom={0}
            variants={fadeUp}
            className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4"
          >
            About
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight"
          >
            Builder first.
            <br />
            <span className="gradient-text">Researcher always.</span>
          </motion.h2>
          <motion.div
            custom={2}
            variants={fadeUp}
            className="space-y-4 text-white/60 text-base leading-relaxed"
          >
            <p>
              I&apos;m Ujjwal Kumar — a Computer Engineering graduate and
              Software Engineer at JPMorgan, passionate about bridging research
              and real-world applications in machine learning and data science.
            </p>
            <p>
              My recent work spans federated learning and privacy-preserving AI,
              with papers published at ICML and IEEE venues. Outside research,
              I&apos;m building Tactiq — an autonomous capital allocation engine
              for Indian equities that backtests regime-aware trading strategies
              across 150 NSE stocks, with an LLM-based meta-selector in the
              works to dynamically weight strategies by market conditions.
            </p>
            <p>
              Outside of work, you&apos;ll find me reading, playing guitar,
              cycling, or travelling — anything that fuels creativity and
              perspective.
            </p>
          </motion.div>
        </div>

        {/* Right — interests */}
        <div>
          <motion.p
            custom={0}
            variants={fadeUp}
            className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4"
          >
            Interests & Skills
          </motion.p>
          <div className="flex flex-wrap gap-2.5">
            {interests.map((tag, i) => (
              <motion.span
                key={tag}
                custom={i + 1}
                variants={fadeUp}
                className="px-3.5 py-1.5 text-sm rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:border-violet-500/40 hover:text-white/90 hover:bg-violet-500/10 transition-all duration-200 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Quick stats */}
          <motion.div
            custom={interests.length + 2}
            variants={fadeUp}
            className="mt-10 grid grid-cols-3 gap-4"
          >
            {[
              { value: "5+", label: "Projects shipped" },
              { value: "FL", label: "Core research" },
              { value: "2+", label: "Products live" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 text-center"
              >
                <div className="text-2xl font-bold gradient-text">{value}</div>
                <div className="text-xs text-white/40 mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
