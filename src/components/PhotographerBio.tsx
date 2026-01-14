const PhotographerBio = () => {
  return (
    <section className="max-w-[1600px] mx-auto px-3 md:px-5 pt-20 pb-12 md:pt-24 md:pb-16">
      <div className="space-y-4 text-center">
        <h2 className="font-playfair text-4xl md:text-5xl text-foreground">
          Your Name
        </h2>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-inter">
          GRAPHIC DESIGNER
        </p>
        <p className="text-sm text-foreground/80 max-w-2xl leading-relaxed mx-auto">
          Creative graphic designer specializing in branding, UI/UX, print design, and illustration.
          Crafting visual stories that connect brands with their audiences.
        </p>
      </div>
    </section>
  );
};

export default PhotographerBio;
