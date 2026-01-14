import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import FocusTrap from "focus-trap-react";
import { TextRoll } from "@/components/ui/text-roll";

interface PortfolioHeaderProps {
  activeCategory: string;
}

const PortfolioHeader = ({ activeCategory }: PortfolioHeaderProps) => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/70">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="relative text-xl md:text-2xl uppercase tracking-[0.2em] text-foreground font-playfair font-bold whitespace-nowrap transition-all duration-300 hover:translate-y-[-1px]"
          onMouseEnter={() => setHoveredItem('name')}
          onMouseLeave={() => setHoveredItem(null)}
        >
          {hoveredItem === 'name' ? (
            <TextRoll duration={0.3} getEnterDelay={(i) => i * 0.02} getExitDelay={(i) => i * 0.02}>
              ENOC
            </TextRoll>
          ) : (
            "ENOC"
          )}
        </Link>

        <nav
          className="hidden md:flex flex-1 items-center justify-center"
          aria-label="Main navigation"
        >
          <div className="inline-flex items-center gap-4 rounded-full border border-border/70 bg-background/80 px-6 py-2 shadow-sm shadow-background/40">
            <Link
              to="/"
              className="relative px-2 py-1 text-sm uppercase tracking-[0.2em] font-inter font-bold whitespace-nowrap transition-all duration-300 text-foreground hover:opacity-70"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="relative px-2 py-1 text-sm uppercase tracking-[0.2em] font-inter font-bold whitespace-nowrap transition-all duration-300 text-foreground hover:opacity-70"
            >
              About
            </Link>
            <Link
              to="/services"
              className="relative px-2 py-1 text-sm uppercase tracking-[0.2em] font-inter font-bold whitespace-nowrap transition-all duration-300 text-foreground hover:opacity-70"
            >
              Services
            </Link>
            <Link
              to="/contact"
              className="relative px-2 py-1 text-sm uppercase tracking-[0.2em] font-inter font-bold whitespace-nowrap transition-all duration-300 text-foreground hover:opacity-70"
            >
              Contact
            </Link>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/254741043078"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-inter shadow-lg shadow-foreground/15 transition-transform transition-shadow duration-300 hover:-translate-y-[2px] hover:shadow-xl"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>

          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-full border border-border/60 bg-background/80 text-foreground hover:bg-background transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={20} />
          </button>
        </div>

        {mobileMenuOpen && (
          <FocusTrap>
            <div
              className="fixed inset-0 bg-background/95 backdrop-blur-md z-[60] md:hidden animate-in fade-in slide-in-from-top-4 duration-200"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="flex justify-between items-center px-5 pt-4">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl uppercase tracking-[0.2em] text-foreground font-playfair font-bold transition-colors"
                >
                  ENOC
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full border border-border/60 text-foreground hover:bg-background transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav
                className="flex flex-col items-center justify-center gap-8 px-8 pt-12"
                aria-label="Mobile navigation"
              >
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl uppercase tracking-[0.2em] font-inter font-bold text-foreground hover:opacity-70 transition-all"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl uppercase tracking-[0.2em] font-inter font-bold text-foreground hover:opacity-70 transition-all"
                >
                  About
                </Link>
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl uppercase tracking-[0.2em] font-inter font-bold text-foreground hover:opacity-70 transition-all"
                >
                  Services
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl uppercase tracking-[0.2em] font-inter font-bold text-foreground hover:opacity-70 transition-all"
                >
                  Contact
                </Link>
                <a
                  href="https://wa.me/254741043078"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-xs uppercase tracking-[0.28em] font-inter shadow-lg shadow-foreground/15 transition-transform transition-shadow duration-300 hover:-translate-y-[2px] hover:shadow-xl"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </nav>
            </div>
          </FocusTrap>
        )}
      </div>
    </header>
  );
};

export default PortfolioHeader;
