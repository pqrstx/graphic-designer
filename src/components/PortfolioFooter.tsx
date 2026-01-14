const PortfolioFooter = () => {
  return (
    <footer className="max-w-[1600px] mx-auto px-3 md:px-5 pb-16">
      <div className="text-center text-[10px] uppercase tracking-widest font-inter text-muted-foreground">
        <a
          href="mailto:hello@yourname.com"
          className="hover:text-foreground transition-colors"
        >
          E: hello@yourname.com
        </a>
        <span className="mx-2">/</span>
        <a
          href="https://instagram.com/yourdesign"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          I: @yourdesign
        </a>
        <span className="mx-2">/</span>
        <a
          href="https://dribbble.com/yourname"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          D: yourname
        </a>
      </div>
    </footer>
  );
};

export default PortfolioFooter;
