import { Mail, BookOpen } from "lucide-react";
import GitHubIcon from "@/components/ui/github-icon";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/Ukd1796",
    icon: GitHubIcon,
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=ik1tDK0AAAAJ",
    icon: BookOpen,
  },
  {
    label: "Email",
    href: "mailto:ujjwalkumar1796@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/[0.06] mt-8">
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col items-center gap-8">
        {/* Tagline */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-3">
            Get in touch
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Let&apos;s build something together.
          </h2>
          <p className="text-white/45 text-sm max-w-sm mx-auto">
            Open to research collaborations, project conversations, and
            interesting ideas.
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-4">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-white/50 hover:text-white hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 text-sm"
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="text-center text-white/20 text-xs">
          <p>© {new Date().getFullYear()} Ujjwal Kumar. Built with Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
