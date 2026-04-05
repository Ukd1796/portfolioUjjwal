"use client";

import { motion } from "framer-motion";
import { ExternalLink, Quote } from "lucide-react";
import { papers } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function Research() {
  const hasRealPapers = papers.some((p) => p.title !== "Your Paper Title Here");

  return (
    <section id="research" className="section-padding">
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
            Research
          </motion.p>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
          >
            Publications
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/50 max-w-xl">
            My research focuses on federated learning — training machine learning
            models across distributed devices without centralising raw data.
          </motion.p>
        </motion.div>

        {/* Federated learning context card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 rounded-xl border border-violet-500/20 bg-violet-500/[0.06] p-6 flex gap-4"
        >
          <Quote className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-white/75 text-sm leading-relaxed">
              Federated Learning enables collaborative model training across
              decentralised data sources — preserving privacy while still
              benefiting from scale. My work explores algorithms, frameworks, and
              real-world applications of FL in heterogeneous environments.
            </p>
            <a
              href="https://scholar.google.com/citations?user=ik1tDK0AAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-xs text-violet-400 hover:text-violet-300 transition-colors"
            >
              View on Google Scholar <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>

        {/* Papers */}
        {hasRealPapers ? (
          <div className="grid gap-4">
            {papers.map((paper, i) => (
              <motion.a
                key={paper.id}
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group block rounded-xl border border-white/[0.07] bg-[#0e0e1c] p-6 hover:border-violet-500/30 hover:bg-[#10102a] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white group-hover:text-violet-300 transition-colors mb-2 leading-snug">
                      {paper.title}
                    </h3>
                    <p className="text-sm text-white/45 mb-3">{paper.authors}</p>
                    <p className="text-sm text-white/55 leading-relaxed mb-4 line-clamp-2">
                      {paper.abstract}
                    </p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-xs px-2.5 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400">
                        {paper.venue}
                      </span>
                      <span className="text-xs text-white/35">{paper.year}</span>
                      {paper.citations !== undefined && paper.citations > 0 && (
                        <span className="text-xs text-white/35">
                          {paper.citations} citation{paper.citations !== 1 ? "s" : ""}
                        </span>
                      )}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-violet-400 transition-colors shrink-0 mt-1" />
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          /* Placeholder state — shown until real papers are added */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-dashed border-white/10 p-10 text-center"
          >
            <p className="text-white/35 text-sm mb-2">
              Research papers coming soon
            </p>
            <a
              href="https://scholar.google.com/citations?user=ik1tDK0AAAAJ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-violet-400 hover:text-violet-300 transition-colors"
            >
              View on Google Scholar <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
