import { useState } from "react";
import { motion } from "motion/react";
import PortfolioHeader from "@/components/PortfolioHeader";
import DesignerBio from "@/components/DesignerBio";
import PortfolioFooter from "@/components/PortfolioFooter";
import MasonryGallery from "@/components/MasonryGallery";
import Lightbox from "@/components/Lightbox";
import SEO from "@/components/SEO";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import { useProjects, useCategories } from "@/hooks/useProjects";

const Index = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const { data: projects, isLoading, error } = useProjects();
  const { data: categories } = useCategories();

  const filteredProjects =
    projects?.filter((project) =>
      selectedCategory ? project.category?.slug === selectedCategory : true,
    ) || [];

  const displayImages = filteredProjects.map((project) => ({
    src: project.thumbnail_url || "",
    alt: project.title,
    width: 800,
    height: 600,
    designer: project.title,
    client: project.category?.name || "",
  }));

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "ENOC",
    "jobTitle": "Graphic Designer",
    "description": "Creative graphic designer specializing in branding, UI/UX, print design, and illustration. Crafting visual stories that connect brands with their audiences.",
    "url": "https://enoc.design",
    "sameAs": [
      "https://instagram.com/enoc.design",
      "https://dribbble.com/enoc"
    ],
    "knowsAbout": [
      "Branding & Logos",
      "UI/UX Design",
      "Print Design",
      "Illustration"
    ]
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const }
  };

  return (
    <>
      <SEO
        title="ENOC - Graphic Designer"
        description="Creative graphic designer specializing in branding, UI/UX, print design, and illustration. Crafting visual stories that connect brands with their audiences."
        canonicalUrl="/"
        ogType="profile"
        jsonLd={jsonLd}
      />

      <PortfolioHeader activeCategory="" />
      
      <main>
        <motion.div {...fadeInUp}>
          <DesignerBio />
        </motion.div>

        <section
          id="projects"
          className="max-w-[1600px] mx-auto px-3 md:px-5 pb-8 md:pb-12"
          aria-labelledby="projects-heading"
        >
          <motion.div 
            {...fadeInUp}
            className="text-center mb-8"
          >
            <h2
              id="projects-heading"
              className="heading-h2 mb-4"
            >
              Selected Projects
            </h2>
            {categories && categories.length > 0 && (
              <nav
                aria-label="Project filters"
                className="flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-full border text-[11px] uppercase tracking-[0.2em] font-inter transition-all duration-200 ${
                    selectedCategory === null
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-foreground border-border hover:bg-foreground/5 hover:text-foreground"
                  }`}
                  aria-pressed={selectedCategory === null}
                >
                  All
                </button>
                {categories.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`px-4 py-2 rounded-full border text-[11px] uppercase tracking-[0.2em] font-inter transition-all duration-200 ${
                      selectedCategory === category.slug
                        ? "bg-foreground text-background border-foreground"
                        : "bg-background text-foreground border-border hover:bg-foreground/5 hover:text-foreground"
                    }`}
                    aria-pressed={selectedCategory === category.slug}
                  >
                    {category.name}
                  </button>
                ))}
              </nav>
            )}
          </motion.div>

          {error && (
            <div className="text-center py-20">
              <p className="text-destructive">Failed to load projects. Please try again later.</p>
            </div>
          )}

          {isLoading && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">Loading projects...</p>
            </div>
          )}

          {!error && !isLoading && displayImages.length > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <MasonryGallery
                images={displayImages}
                onImageClick={handleImageClick}
              />
            </motion.div>
          )}

          {!isLoading && !error && displayImages.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No projects yet. Add some from the admin dashboard!</p>
            </div>
          )}
        </section>

        <section
          id="tools"
          className="max-w-6xl mx-auto px-4 md:px-6 pb-8 md:pb-12"
          aria-labelledby="tools-heading"
        >
          <motion.div 
            {...fadeInUp}
            className="text-center space-y-4 mb-10"
          >
            <p className="text-caps">
              Tools
            </p>
            <h2
              id="tools-heading"
              className="heading-h2"
            >
              Design tools I use
            </h2>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            <motion.div
              className="group rounded-3xl border border-border/70 bg-background/80 p-6 flex flex-col items-center text-center shadow-sm shadow-background/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              whileHover={{ y: -6, boxShadow: "0 18px 45px rgba(0,0,0,0.18)" }}
            >
              <div className="mb-4 h-10 flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg"
                  alt="Adobe Photoshop logo"
                  className="h-8 w-8 object-contain"
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-inter font-bold text-foreground mb-1">
                Photo Editing
              </p>
              <h3 className="text-xs font-inter tracking-[0.1em] uppercase font-bold text-foreground mb-2">
                Adobe Photoshop
              </h3>
              <p className="text-body !text-[13px]">
                High-end retouching, compositing, and detailed visual polish for
                campaign-ready artwork.
              </p>
            </motion.div>

            <motion.div
              className="group rounded-3xl border border-border/70 bg-background/80 p-6 flex flex-col items-center text-center shadow-sm shadow-background/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
              whileHover={{ y: -6, boxShadow: "0 18px 45px rgba(0,0,0,0.18)" }}
            >
              <div className="mb-4 h-10 flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/74/Canva_Logo.png"
                  alt="Canva logo"
                  className="h-6 object-contain"
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-inter font-bold text-foreground mb-1">
                Content Design
              </p>
              <h3 className="text-xs font-inter tracking-[0.1em] uppercase font-bold text-foreground mb-2">
                Canva
              </h3>
              <p className="text-body !text-[13px]">
                Fast, on-brand layouts for social media, digital campaigns, and
                marketing materials.
              </p>
            </motion.div>

            <motion.div
              className="group rounded-3xl border border-border/70 bg-background/80 p-6 flex flex-col items-center text-center shadow-sm shadow-background/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 18px 45px rgba(0,0,0,0.18)" }}
            >
              <div className="mb-4 h-10 flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
                  alt="Figma logo"
                  className="h-7 w-7 object-contain"
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-inter font-bold text-foreground mb-1">
                UI/UX & Prototyping
              </p>
              <h3 className="text-xs font-inter tracking-[0.1em] uppercase font-bold text-foreground mb-2">
                Figma
              </h3>
              <p className="text-body !text-[13px]">
                Collaborative interface design, interactive prototyping, and
                design systems for digital products.
              </p>
            </motion.div>
          </div>
        </section>

        <Process />

        <Testimonials />
      </main>

      {lightboxOpen && displayImages.length > 0 && (
        <Lightbox
          images={displayImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}

      <PortfolioFooter />
    </>
  );
};

export default Index;
