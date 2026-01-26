interface DesignerBioProps {
  showWhatsApp?: boolean;
}

const DesignerBio = ({ showWhatsApp = true }: DesignerBioProps) => {
  return (
    <section className="max-w-6xl mx-auto px-4 md:px-6 pt-16 pb-8 md:pt-20 md:pb-12">
      <div className="space-y-6 text-center">
        <h2 className="heading-h1">
          ENOC
        </h2>
        <p className="text-caps">
          GRAPHIC DESIGNER
        </p>
        <p className="text-body max-w-2xl mx-auto">
          Creative graphic designer specializing in branding, UI/UX, print design, and illustration.
          Crafting visual stories that connect brands with their audiences through thoughtful design.
        </p>

        {showWhatsApp && (
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/254741043078"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-8 py-3.5 text-[11px] uppercase tracking-[0.28em] font-inter shadow-lg shadow-foreground/20 transition-all duration-300 hover:-translate-y-[2px] hover:shadow-xl hover:scale-[1.02]"
            >
              Let&apos;s talk on WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default DesignerBio;
