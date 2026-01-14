import { Instagram, Mail } from "lucide-react";

const PortfolioFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/30 bg-background/50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Socials */}
          <div className="flex items-center gap-8">
            <a
              href="https://instagram.com/enoc.design"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:opacity-70 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:enochmanwari001@gmail.com"
              className="text-foreground hover:opacity-70 transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Contact & Copyright */}
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-[0.3em] font-inter text-foreground">
              <a
                href="mailto:enochmanwari001@gmail.com"
                className="hover:opacity-70 transition-opacity duration-300"
              >
                enochmanwari001@gmail.com
              </a>
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] font-inter text-foreground">
              © {currentYear} ENOC. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PortfolioFooter;
