import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle, Loader2, ArrowRight, Clock, MessageSquare, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import { ContactSocialLinks } from "@/components/contact/ContactSocialLinks";
import { ContactEmailDisplay } from "@/components/contact/ContactEmailDisplay";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email must be less than 255 characters"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

const conversationStarters = [
  "I have a project idea I'd like to discuss",
  "Let's collaborate on something cool",
  "I'd love to connect over tech & startups",
];

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach(error => {
        if (error.path[0]) newErrors[error.path[0] as string] = error.message;
      });
      setErrors(newErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const { error: dbError } = await supabase.from("contact_messages").insert({
        name: result.data.name, email: result.data.email, message: result.data.message,
      });
      if (dbError) throw dbError;
      const { error: emailError } = await supabase.functions.invoke("send-contact-email", {
        body: { name: result.data.name, email: result.data.email, message: result.data.message },
      });
      if (emailError) console.error("Email sending failed:", emailError);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      toast({ title: "Message sent!", description: "Thank you for reaching out. I'll get back to you soon." });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch {
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen py-20 sm:py-32 relative overflow-hidden">
      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
            Get In <span className="gradient-text text-glow">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Got an idea, a question, or just want to say hey? I'm always up for a good conversation.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              
              <form onSubmit={handleSubmit} className="relative glass-strong rounded-3xl p-8 sm:p-10 space-y-6">
                {/* Conversation starters */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider font-medium">Quick starters</p>
                  <div className="flex flex-wrap gap-2">
                    {conversationStarters.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, message: starter }))}
                        className="text-xs px-3 py-1.5 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2 text-foreground">Your Name</label>
                  <Input
                    id="name" name="name" value={formData.name} onChange={handleChange}
                    placeholder="What should I call you?"
                    className={`bg-secondary/50 border-border/50 focus:border-primary h-12 text-base ${errors.name ? "border-destructive" : ""}`}
                  />
                  {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2 text-foreground">Your Email</label>
                  <Input
                    id="email" name="email" type="email" value={formData.email} onChange={handleChange}
                    placeholder="Where can I reach you?"
                    className={`bg-secondary/50 border-border/50 focus:border-primary h-12 text-base ${errors.email ? "border-destructive" : ""}`}
                  />
                  {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2 text-foreground">Your Message</label>
                  <Textarea
                    id="message" name="message" value={formData.message} onChange={handleChange}
                    placeholder="Tell me about your idea, project, or just say hello..."
                    rows={5}
                    className={`bg-secondary/50 border-border/50 focus:border-primary resize-none text-base ${errors.message ? "border-destructive" : ""}`}
                  />
                  {errors.message && <p className="text-sm text-destructive mt-1">{errors.message}</p>}
                </div>

                <Button
                  type="submit" disabled={isSubmitting || isSubmitted}
                  className="w-full py-7 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 glow-lg transition-all duration-500 rounded-xl disabled:opacity-50 group/btn"
                >
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Sending...</>
                  ) : isSubmitted ? (
                    <><CheckCircle className="w-5 h-5 mr-2" />Message Sent!</>
                  ) : (
                    <><Send className="w-5 h-5 mr-2" />Send Message<ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" /></>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Right side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Connect card */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/15 to-accent/10 rounded-3xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative glass-strong rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Let's Connect</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Whether it's a project collaboration, a tech discussion, or an opportunity — I'm always open to connecting with like-minded people.
                </p>
                <ContactSocialLinks />
              </div>
            </div>

            <ContactEmailDisplay />

            {/* What to expect */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative glass-strong rounded-3xl p-8 space-y-4">
                <h3 className="text-lg font-bold mb-2">What to Expect</h3>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">I reply within 24–48 hours. For anything urgent, LinkedIn is fastest.</p>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">I read every message — no bots, no auto-replies.</p>
                </div>
                <div className="flex items-start gap-3">
                  <Coffee className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">If you're in Bangalore, happy to catch up over coffee.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
