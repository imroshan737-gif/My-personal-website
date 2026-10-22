import { Linkedin, Github, Instagram } from "lucide-react";

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/roshan-gowda",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/imroshan737-gif",
    label: "GitHub",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/roshan.gowda1?igsh=MXd1ZzhzcTdodDl0Yw==",
    label: "Instagram",
  },
];

export const ContactSocialLinks = () => {
  return (
    <div className="flex gap-4">
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/icon relative p-4 rounded-2xl bg-secondary/50 text-muted-foreground hover:text-primary transition-all duration-300 border border-border/50 hover:border-primary/40 hover:glow-sm"
          aria-label={link.label}
        >
          <link.icon className="w-6 h-6 group-hover/icon:scale-110 transition-transform duration-300" />
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap">
            {link.label}
          </span>
        </a>
      ))}
    </div>
  );
};
