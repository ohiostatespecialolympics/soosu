import { Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background mt-auto" role="contentinfo">
      <div className="px-5 sm:px-8 md:px-12 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          <div>
            <h3 className="font-display text-2xl font-medium tracking-tight mb-4">
              Special Olympics at OSU
            </h3>
            <p className="font-montserrat text-sm text-background/70 leading-relaxed">
              A student chapter of Special Olympics Ohio — practices, competitions, and showing up.
            </p>
          </div>

          <div>
            <h4 className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-background/45 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 font-montserrat text-sm">
              {[
                { to: "/get-involved", label: "Get involved" },
                { to: "/events", label: "Events" },
                { to: "/polar-plunge", label: "Polar Plunge" },
                { to: "/become-a-sponsor", label: "Become a sponsor" },
                { to: "/app", label: "My Club" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-background/75 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-background/45 mb-4">
              Connect
            </h4>
            <div className="flex space-x-4 mb-4">
              <a
                href="https://instagram.com/osuspecialolympics"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Visit our Instagram page"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/company/soosu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                aria-label="Visit our LinkedIn page"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@soosu.org"
                className="hover:text-primary transition-colors"
                aria-label="Email us"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <a
              href="mailto:contact@soosu.org"
              className="font-montserrat text-sm text-background/75 hover:text-primary transition-colors"
            >
              contact@soosu.org
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-5xl border-t border-background/15 mt-12 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-montserrat text-xs text-background/50">
            © {new Date().getFullYear()} Special Olympics at The Ohio State University. Part of{" "}
            <a
              href="https://www.specialolympics.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-background/80"
            >
              Special Olympics International
            </a>
            .
          </p>
          <div className="flex gap-4">
            <Link
              to="/privacy"
              className="font-montserrat text-xs text-background/50 hover:text-background/80 underline underline-offset-2"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="font-montserrat text-xs text-background/50 hover:text-background/80 underline underline-offset-2"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
