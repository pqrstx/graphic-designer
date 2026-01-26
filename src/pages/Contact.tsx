import { motion } from "motion/react";
import { Mail, Phone, MessageSquare } from "lucide-react";
import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioFooter from "@/components/PortfolioFooter";
import SEO from "@/components/SEO";

const Contact = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const }
  };

  const contactLinks = [
    { icon: <Mail className="w-6 h-6" />, label: "Email", value: "enochmanwari001@gmail.com", href: "mailto:enochmanwari001@gmail.com" },
    { icon: <Phone className="w-6 h-6" />, label: "Phone", value: "+254 741 043 078", href: "tel:+254741043078" },
    { icon: <MessageSquare className="w-6 h-6" />, label: "WhatsApp", value: "Chat with me", href: "https://wa.me/254741043078", external: true }
  ];

  return (
    <>
      <SEO title="Contact - ENOC" description="Get in touch for design inquiries." canonicalUrl="/contact" />
      <PortfolioHeader activeCategory="" />
      
      <main className="min-h-screen flex items-center justify-center">
        <section className="max-w-2xl mx-auto px-4 md:px-6 py-24 md:py-32">
          <motion.div {...fadeInUp} className="text-center space-y-4 mb-16">
            <p className="text-caps">CONTACT</p>
            <h1 className="heading-h1">Let's Connect</h1>
            <p className="text-body max-w-md mx-auto">
              Have a project in mind? I'd love to hear from you. Reach out through any of the channels below.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="space-y-6">
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-5 p-5 rounded-2xl border border-border/40 bg-foreground/[0.02] hover:bg-foreground/[0.05] hover:border-border/60 transition-all duration-300 group"
              >
                <div className="p-4 rounded-xl bg-foreground/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="text-caps !text-[9px] !tracking-widest mb-1">{item.label}</p>
                  <p className="text-body font-bold">{item.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="mt-12 p-6 rounded-3xl bg-foreground/[0.03] border border-border/40 text-center">
            <p className="text-body italic">
              "Good design is obvious. Great design is transparent." — Currently available for select projects starting Q1 2026.
            </p>
          </motion.div>
        </section>
      </main>

      <PortfolioFooter />
    </>
  );
};

export default Contact;
