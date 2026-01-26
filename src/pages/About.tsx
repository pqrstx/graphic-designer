import { motion } from "motion/react";
import { Link } from "react-router-dom";
import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioFooter from "@/components/PortfolioFooter";
import Testimonials from "@/components/Testimonials";
import SEO from "@/components/SEO";

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const }
  };

  return (
    <>
      <SEO
        title="About - ENOC"
        description="Learn about ENOC, a graphic designer specializing in branding, UI/UX, print design, and illustration."
        canonicalUrl="/about"
      />

      <PortfolioHeader activeCategory="" />
      
      <main className="min-h-screen">
        <section className="max-w-6xl mx-auto pt-24 pb-12 md:pt-32 md:pb-20 px-4 md:px-6">
          <motion.div 
            {...fadeInUp}
            className="text-center space-y-6 mb-16 px-3 md:px-5 max-w-3xl mx-auto"
          >
            <p className="text-caps">
              OUR STORY
            </p>
            <h1 className="heading-h1">
              Design with Purpose, <br /> Driven by Passion.
            </h1>
          </motion.div>

          {/* Philosophy Section */}
          <motion.div 
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.1 }}
            className="max-w-3xl mx-auto px-3 md:px-5 space-y-12 text-center text-foreground mb-24"
          >
            <div className="space-y-6">
              <p className="text-body !text-base md:!text-lg">
                I am a multidisciplinary designer dedicated to creating visual systems that are as functional as they are beautiful. My journey in design began with a simple curiosity about how visuals shape our perception of the world.
              </p>

              <p className="text-body !text-base md:!text-lg">
                Today, I collaborate with brands of all sizes to translate their unique values into compelling design languages. I believe that every pixel has a purpose and every choice should be intentional.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-12 border-t border-border/30">
              <div className="space-y-2">
                <p className="heading-h3 italic">5+</p>
                <p className="text-caps !text-[10px]">Years Experience</p>
              </div>
              <div className="space-y-2">
                <p className="heading-h3 italic">50+</p>
                <p className="text-caps !text-[10px]">Projects Completed</p>
              </div>
              <div className="space-y-2 col-span-2 md:col-span-1">
                <p className="heading-h3 italic">100%</p>
                <p className="text-caps !text-[10px]">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

          <section
            id="services-teaser"
            className="max-w-6xl mx-auto px-4 md:px-6 mb-20"
          >
            <motion.div 
              {...fadeInUp}
              className="text-center space-y-6 bg-foreground/5 py-20 rounded-[3rem] px-6"
            >
              <h2 className="heading-h2">
                Want to see what <br /> I can do for you?
              </h2>
              <p className="text-body">
                Explore my full range of services from branding to digital experiences.
              </p>
              <div className="pt-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-10 py-4 text-caps !text-[10px] shadow-lg transition-all duration-300 hover:-translate-y-[2px] hover:shadow-xl"
                >
                  View Services
                </Link>
              </div>
            </motion.div>
          </section>
        </section>

        <Testimonials />
      </main>

      <PortfolioFooter />
    </>
  );
};

export default About;
