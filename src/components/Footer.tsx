import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-navy-gradient text-primary-foreground/70">
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-heading text-xl text-primary-foreground mb-3">MANIT</h3>
          <p className="text-sm leading-relaxed">
            International Academy of New Information Technologies — advancing science, innovation, and global collaboration.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg text-primary-foreground mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Catalogs", path: "/catalogs" },
              { label: "Commercial Projects", path: "/commercial" },
              { label: "News", path: "/news" },
              { label: "Contact Us", path: "/contacts" },
            ].map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="hover:text-accent transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-lg text-primary-foreground mb-3">Contact</h4>
          <p className="text-sm leading-relaxed">info@manit-academy.org</p>
          <p className="text-sm leading-relaxed mt-1">+1 (555) 000-0000</p>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-navy-light/20 text-center text-xs">
        © {new Date().getFullYear()} MANIT International Academy. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
