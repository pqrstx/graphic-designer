import { useState } from "react";
import PortfolioHeader from "@/components/PortfolioHeader";
import PhotographerBio from "@/components/PhotographerBio";
import PortfolioFooter from "@/components/PortfolioFooter";
import MasonryGallery from "@/components/MasonryGallery";
import Lightbox from "@/components/Lightbox";
import SEO from "@/components/SEO";
import { useProjects } from "@/hooks/useProjects";

const Index = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  const { data: projects, isLoading, error } = useProjects();

  // Transform projects to gallery format
  const displayImages = projects?.map((project) => ({
    src: project.thumbnail_url || '',
    alt: project.title,
    width: 800,
    height: 600,
    photographer: project.title,
    client: project.category?.name || '',
  })) || [];

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Your Name",
    "jobTitle": "Graphic Designer",
    "description": "Creative graphic designer specializing in branding, UI/UX, print design, and illustration. Crafting visual stories that connect brands with their audiences.",
    "url": "https://yourname.com",
    "sameAs": [
      "https://instagram.com/yourdesign",
      "https://dribbble.com/yourname"
    ],
    "knowsAbout": [
      "Branding & Logos",
      "UI/UX Design",
      "Print Design",
      "Illustration"
    ]
  };

  return (
    <>
      <SEO
        title="Your Name - Graphic Designer"
        description="Creative graphic designer specializing in branding, UI/UX, print design, and illustration. Crafting visual stories that connect brands with their audiences."
        canonicalUrl="/"
        ogType="profile"
        jsonLd={jsonLd}
      />

      <PortfolioHeader activeCategory="" />
      
      <main>
        <PhotographerBio />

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
          <MasonryGallery
            images={displayImages}
            onImageClick={handleImageClick}
          />
        )}

        {!isLoading && !error && displayImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No projects yet. Add some from the admin dashboard!</p>
          </div>
        )}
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
