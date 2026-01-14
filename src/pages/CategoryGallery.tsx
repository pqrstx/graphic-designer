import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import PortfolioHeader from "@/components/PortfolioHeader";
import PhotographerBio from "@/components/PhotographerBio";
import PortfolioFooter from "@/components/PortfolioFooter";
import MasonryGallery from "@/components/MasonryGallery";
import Lightbox from "@/components/Lightbox";
import SEO from "@/components/SEO";
import { useProjects, useCategories } from "@/hooks/useProjects";

const CategoryGallery = () => {
  const { category } = useParams<{ category: string }>();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const { data: categories } = useCategories();
  const { data: projects, isLoading, error } = useProjects(category);

  // Validate category exists
  const validCategory = categories?.find((c) => c.slug === category);
  if (categories && !validCategory) {
    return <Navigate to="/" replace />;
  }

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

  const getCategoryTitle = () => {
    return validCategory?.name || 'Gallery';
  };

  const getCategoryDescription = () => {
    const descriptions: Record<string, string> = {
      'branding': 'Logo design, brand identity systems, and visual branding for businesses of all sizes.',
      'ui-ux': 'User interface and experience design for web and mobile applications.',
      'print': 'Print design including posters, brochures, packaging, and marketing materials.',
      'illustration': 'Custom illustrations, digital art, and creative visual storytelling.',
    };
    return descriptions[category || ''] || 'Explore the collection';
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${getCategoryTitle()} - Your Name`,
    "description": getCategoryDescription(),
    "url": `https://yourname.com/category/${category}`,
    "creator": {
      "@type": "Person",
      "name": "Your Name"
    }
  };

  return (
    <>
      <SEO
        title={`${getCategoryTitle()} - Your Name`}
        description={getCategoryDescription()}
        canonicalUrl={`/category/${category}`}
        jsonLd={jsonLd}
      />

      <PortfolioHeader activeCategory={category || ''} />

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
            <p className="text-muted-foreground">No projects in this category yet.</p>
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

export default CategoryGallery;
