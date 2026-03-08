import { useState } from "react";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "We'll get back to you soon." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 max-w-xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Get In <span className="text-accent">Touch</span>
            </h2>
            <div className="w-16 h-1 bg-accent rounded mx-auto mb-4" />
            <p className="text-muted-foreground">Have a project in mind? Let's talk.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay="100ms">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <Input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <Textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors font-semibold text-base py-3"
              size="lg"
            >
              Send Message
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;
