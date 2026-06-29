import Link from "next/link";
// import { Github, Linkedin, Mail, ExternalLink, Zap } from "lucide-react";
import { Github, Linkedin, Mail, ExternalLink, Zap } from "lucide-react";
import { personalInfo } from "@/lib/data";

const socialLinks = [
  { label: "GitHub", href: personalInfo.github, icon: Github },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${personalInfo.email}`, icon: Mail },
];

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0D1117] border-t border-white/[0.06] overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main footer content */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-heading font-bold tracking-tight">
                <span className="gradient-text-static">{personalInfo.firstName}</span>
                <span className="text-white/30">.</span>
              </span>
            </Link>
            <p className="text-sm text-white/40 max-w-xs leading-relaxed">
              {personalInfo.bioShort}
            </p>
            <div className="flex items-center gap-1 mt-6 p-2 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse ml-1" />
              <span className="text-xs font-mono text-[#10B981] pr-2">Open to opportunities</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/30 mb-6">
              Navigation
            </h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-white/50 hover:text-white transition-colors text-sm w-fit"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/30 mb-6">
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 text-white/50 hover:text-white transition-colors text-sm group w-fit"
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  {href.startsWith("http") && (
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Circuit divider */}
        <div className="circuit-divider" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30 font-mono">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/20 font-mono">
            Built with Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
