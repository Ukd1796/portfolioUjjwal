"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import GitHubIcon from "@/components/ui/github-icon";
import { Badge } from "@/components/ui/badge";
import { featuredProjects, otherProjects } from "@/lib/data";
import { Project } from "@/lib/types";

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: "easeOut" }}
      className="relative rounded-2xl border border-white/[0.08] bg-[#0e0e1c] overflow-hidden group hover:border-violet-500/30 transition-all duration-500"
      style={{
        boxShadow: isLeft
          ? "0 0 80px rgba(59,130,246,0.07)"
          : "0 0 80px rgba(139,92,246,0.07)",
      }}
    >
      {/* Glow top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60"
        style={{
          background: isLeft
            ? "linear-gradient(90deg, transparent, #3b82f6, transparent)"
            : "linear-gradient(90deg, transparent, #8b5cf6, transparent)",
        }}
      />

      <div className="p-8 md:p-10">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.wip && <Badge variant="wip">Work in Progress</Badge>}
          {project.liveUrl && !project.wip && (
            <Badge variant="live">Live</Badge>
          )}
          {project.liveUrl && project.wip && (
            <Badge variant="live">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
              Live at {new URL(project.liveUrl).hostname}
            </Badge>
          )}
          {project.org && (
            <Badge variant="gradient">{project.org}</Badge>
          )}
        </div>

        <h3 className="text-2xl font-bold text-white mb-3 group-hover:gradient-text transition-all">
          {project.title}
        </h3>
        <p className="text-white/55 text-base leading-relaxed mb-6 max-w-xl">
          {project.description}
        </p>


        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-white/50"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white border border-white/10 hover:border-white/20 rounded-lg px-4 py-2 transition-all duration-200 hover:bg-white/5"
            >
              <GitHubIcon className="w-4 h-4" />
              Source
            </a>
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white border border-white/10 hover:border-red-500/30 hover:bg-red-500/5 rounded-lg px-4 py-2 transition-all duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Demo
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white border border-violet-500/40 bg-violet-500/10 hover:bg-violet-500/20 rounded-lg px-4 py-2 transition-all duration-200"
            >
              <ExternalLink className="w-4 h-4" />
              Visit Site
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function OtherCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="group rounded-xl border border-white/[0.07] bg-[#0e0e1c] p-6 hover:border-violet-500/25 hover:bg-[#0f0f20] transition-all duration-300"
    >
      <h3 className="font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-white/50 leading-relaxed mb-5">
        {project.tagline}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.slice(0, 3).map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-0.5 rounded border border-white/10 bg-white/[0.04] text-white/40"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub`}
            className="text-white/30 hover:text-white transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live site`}
            className="text-white/30 hover:text-violet-400 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-4">
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Things I&apos;ve built
          </h2>
          <p className="text-white/50 max-w-xl">
            From research frameworks to deployed products — shipped with care,
            curiosity, and a preference for systems that scale.
          </p>
        </motion.div>

        {/* Featured */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-white/[0.06]" />
          <span className="text-xs text-white/25 tracking-wider uppercase">
            More projects
          </span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>

        {/* Secondary grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project, i) => (
            <OtherCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
