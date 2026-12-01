import { FiGithub, FiLinkedin, FiInstagram, FiHeart } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import { useLanguage } from "../i18n/LanguageContext";

export default function Footer() {
  const { copy } = useLanguage();

  const quickLinks = [
    { name: copy.nav.home, href: "#hero" },
    { name: copy.nav.about, href: "#about" },
    { name: copy.nav.technologies, href: "#skills" },
    { name: copy.nav.education, href: "#education" },
    { name: copy.nav.projects, href: "#projects" },
    { name: copy.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold font-mono text-gradient mb-3">
              {`<${personalInfo.name.split(" ")[0]} />`}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              {copy.footer.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-4 font-semibold">
              {copy.footer.quickLinks}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-4 font-semibold">
              {copy.footer.contact}
            </h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>{personalInfo.email}</li>
              <li>{copy.profile.location}</li>
            </ul>

            <div className="flex gap-3 mt-4">
              {[
                { icon: FiGithub, href: personalInfo.social.github },
                { icon: FiLinkedin, href: personalInfo.social.linkedin },
                { icon: FiInstagram, href: personalInfo.social.instagram },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} {personalInfo.name}. {copy.footer.rights}
          </p>
          <p className="text-xs text-gray-600 flex items-center gap-1">
            {copy.footer.madeWith} <FiHeart className="text-accent" size={12} /> {copy.footer.by} {personalInfo.name.split(" ")[0]}
          </p>
        </div>
      </div>
    </footer>
  );
}
