import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Elizabeth Kivuva",
    company: "Fundate Safaris",
    rating: 5,
    content: "ENOC's attention to detail and creative vision for our safari branding was exceptional. The final designs perfectly captured our adventurous spirit.",
  },
  {
    name: "John Mutua",
    company: "Zindua Tech",
    rating: 5,
    content: "A professional who understands the intersection of technology and design perfectly. Our platform's UI/UX has never looked better.",
  },
  {
    name: "Sarah Njeri",
    company: "Kikwetu Designs",
    rating: 5,
    content: "The visual identity created for our fashion house exceeded all our expectations. It's clean, modern, and very professional.",
  },
  {
    name: "David Otieno",
    company: "Lakeside Ventures",
    rating: 5,
    content: "Transformative design work that helped our brand stand out in a competitive market. Highly recommended for any branding project.",
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-[1600px] mx-auto px-3 md:px-5 py-12 md:py-16 overflow-hidden">
      <div className="text-center space-y-4 mb-10">
        <p className="text-[10px] uppercase tracking-widest text-foreground font-inter">
          Testimonials
        </p>
        <h2 className="font-playfair text-2xl md:text-3xl text-foreground">
          What my clients say
        </h2>
      </div>

      <div className="relative group">
        <motion.div
          className="flex gap-6 whitespace-nowrap"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
          style={{ width: "max-content" }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {/* First set of testimonials */}
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="inline-block w-[300px] md:w-[400px] whitespace-normal bg-background/80 border border-border/70 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-foreground text-foreground" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-6 font-inter italic">
                &quot;{testimonial.content}&quot;
              </p>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-inter font-bold text-foreground">
                  {testimonial.name}
                </h4>
                <p className="text-[10px] uppercase tracking-wider text-foreground font-inter">
                  {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
        
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
      </div>
    </section>
  );
};

export default Testimonials;
