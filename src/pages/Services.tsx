import { motion } from "motion/react";
import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioFooter from "@/components/PortfolioFooter";
import Testimonials from "@/components/Testimonials";
import SEO from "@/components/SEO";
import { PenTool, Layers, Layout, Monitor } from "lucide-react";

const Services = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const }
  };

  const services = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Brand Identity",
      description: "Building cohesive visual systems that capture your brand's essence. From logo design to full brand guidelines, I ensure your identity is consistent and memorable.",
      features: ["Logo Design", "Typography Systems", "Color Palettes", "Brand Guidelines"]
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "UI/UX Design",
      description: "Creating intuitive digital experiences that put users first. I design clean, functional interfaces for web and mobile that solve problems and look beautiful.",
      features: ["Web Design", "Mobile App UI", "Prototyping", "User Research"]
    },
    {
      icon: <PenTool className="w-6 h-6" />,
      title: "Illustration",
      description: "Custom digital illustrations that add a unique personality to your brand. I create vector art and digital drawings tailored to your specific project needs.",
      features: ["Vector Illustration", "Icon Sets", "Character Design", "Editorial Art"]
    },
    {
      icon: <Layout className="w-6 h-6" />,
      title: "Print & Editorial",
      description: "Tangible design solutions for the physical world. I specialize in layouts for posters, brochures, packaging, and marketing collateral.",
      features: ["Poster Design", "Packaging", "Brochures", "Stationery"]
    }
  ];

  return (
    <>
      <SEO
        title="Services - ENOC"
        description="Comprehensive graphic design services including branding, UI/UX, illustration, and print design. Elevate your brand with thoughtful visual solutions."
        canonicalUrl="/services"
      />

      <PortfolioHeader activeCategory="" />
      
      <main className="min-h-screen">
        <section className="max-w-6xl mx-auto pt-24 pb-12 md:pt-32 md:pb-20 px-4 md:px-6">
          <motion.div 
            {...fadeInUp}
            className="text-center space-y-6 mb-20 max-w-3xl mx-auto"
          >
            <p className="text-caps">
              CAPABILITIES
            </p>
            <h1 className="heading-h1">
              Visual Solutions for <br /> Modern Brands
            </h1>
            <p className="text-body">
              I partner with forward-thinking clients to build visual stories that resonate. 
              My approach blends strategy with artistic intuition to deliver design that 
              not only looks stunning but drives results.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                {...fadeInUp}
                transition={{ ...fadeInUp.transition, delay: index * 0.1 }}
                className="group p-6 md:p-8 rounded-[2rem] border border-border/60 bg-background/50 hover:bg-background hover:border-foreground/20 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-foreground/5"
              >
                <div className="flex flex-col h-full space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-foreground/5 border border-border/50 flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-colors duration-500">
                    {service.icon}
                  </div>
                  
                  <div className="space-y-3 flex-1">
                    <h2 className="heading-h3">
                      {service.title}
                    </h2>
                    <p className="text-body">
                      {service.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-2 gap-y-2 pt-4 border-t border-border/30">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-caps !text-[8px] !tracking-[0.15em]">
                        <span className="w-1 h-1 rounded-full bg-foreground" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <Testimonials />
      </main>

      <PortfolioFooter />
    </>
  );
};

export default Services;
