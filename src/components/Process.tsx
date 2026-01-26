import { motion } from "motion/react";
import { Search, PenTool, Rocket } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: <Search className="w-5 h-5" />,
      title: "Discovery",
      description: "Understanding your brand values, target audience, and project goals to build a solid foundation.",
    },
    {
      icon: <PenTool className="w-5 h-5" />,
      title: "Design",
      description: "Iterative design process where concepts are explored and refined until the perfect solution emerges.",
    },
    {
      icon: <Rocket className="w-5 h-5" />,
      title: "Delivery",
      description: "Finalizing all assets and ensuring a seamless handoff for implementation across all platforms.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 md:px-6 py-24 bg-foreground/[0.02] border-y border-border/30">
      <div className="text-center space-y-4 mb-20">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-caps"
        >
          HOW I WORK
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading-h2"
        >
          The Design Process
        </motion.h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto relative">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ 
              duration: 0.7, 
              delay: index * 0.2,
              ease: [0.21, 0.47, 0.32, 0.98] 
            }}
            whileHover={{ y: -10 }}
            className="group relative flex flex-col items-center text-center space-y-6 p-6 md:p-8 rounded-3xl bg-background border border-border/50 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-foreground/5 hover:border-foreground/20"
          >
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-12 h-12 rounded-xl bg-foreground/5 border border-border/50 flex items-center justify-center text-foreground transition-colors group-hover:bg-foreground group-hover:text-background"
            >
              {step.icon}
            </motion.div>
            
            <div className="space-y-3">
              <h3 className="heading-h3">{step.title}</h3>
              <p className="text-body max-w-[280px] mx-auto">
                {step.description}
              </p>
            </div>

            {/* Step Number Decoration */}
            <span className="absolute top-6 right-8 text-[40px] font-playfair italic text-foreground/[0.03] select-none group-hover:text-foreground/[0.08] transition-colors">
              0{index + 1}
            </span>
          </motion.div>
        ))}

        {/* Connecting Line Decoration (Desktop) */}
        <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-border/50 to-transparent -z-10" />
      </div>
    </section>
  );
};

export default Process;
