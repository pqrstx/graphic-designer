import { useState } from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MessageSquare } from "lucide-react";
import PortfolioHeader from "@/components/PortfolioHeader";
import PortfolioFooter from "@/components/PortfolioFooter";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().trim().min(1, { message: "Name is required" }).max(100),
  email: z.string().trim().email({ message: "Invalid email" }).max(255),
  message: z.string().trim().min(1, { message: "Message is required" }).max(1000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      toast({ title: "Message sent", description: "I'll get back to you soon." });
      form.reset();
      setIsSubmitting(false);
    }, 1000);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const }
  };

  return (
    <>
      <SEO title="Contact - ENOC" description="Get in touch for design inquiries." canonicalUrl="/contact" />
      <PortfolioHeader activeCategory="" />
      
      <main className="min-h-screen">
        <section className="max-w-6xl mx-auto px-4 md:px-6 pt-24 pb-16 md:pt-32 md:pb-20">
          <motion.div {...fadeInUp} className="text-center space-y-4 mb-12">
            <p className="text-caps">CONTACT</p>
            <h1 className="heading-h1">Let's Connect</h1>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Quick Links */}
            <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="space-y-8">
              <div className="grid gap-6">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "Email", val: "enochmanwari001@gmail.com", href: "mailto:enochmanwari001@gmail.com" },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", val: "+254 741 043 078", href: "tel:+254741043078" },
                  { icon: <MessageSquare className="w-5 h-5" />, label: "WhatsApp", val: "Chat with me", href: "https://wa.me/254741043078" }
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 group">
                    <div className="p-3 rounded-2xl bg-foreground/5 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-caps !text-[9px] !tracking-widest">{item.label}</p>
                      <a href={item.href} target={item.label === 'WhatsApp' ? "_blank" : undefined} className="text-body font-bold hover:opacity-70 transition-opacity">{item.val}</a>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-6 rounded-3xl bg-foreground/[0.03] border border-border/40">
                <p className="text-body italic">
                  "Good design is obvious. Great design is transparent." — Currently available for select projects starting Q1 2026.
                </p>
              </div>
            </motion.div>

            {/* Compact Form */}
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-background border border-border/60 rounded-[2rem] p-8 shadow-sm">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-caps !text-[9px] !tracking-widest">Name</FormLabel>
                      <FormControl><Input placeholder="Your name" className="h-10 bg-transparent border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-foreground" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-caps !text-[9px] !tracking-widest">Email</FormLabel>
                      <FormControl><Input type="email" placeholder="hello@example.com" className="h-10 bg-transparent border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-foreground" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-caps !text-[9px] !tracking-widest">Message</FormLabel>
                      <FormControl><Textarea placeholder="Tell me about your vision..." className="min-h-[100px] bg-transparent border-0 border-b border-border rounded-none px-0 focus-visible:ring-0 focus-visible:border-foreground resize-none" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" disabled={isSubmitting} className="w-full h-12 rounded-full bg-foreground text-background text-caps !text-[10px] hover:opacity-90 transition-opacity">
                    {isSubmitting ? "Sending..." : "Send Inquiry"}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </section>
      </main>

      <PortfolioFooter />
    </>
  );
};

export default Contact;
