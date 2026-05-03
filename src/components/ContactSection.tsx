import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

// TODO: Replace with your actual WhatsApp number (with country code, no spaces/dashes)
const WHATSAPP_NUMBER = "2348000000000";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hi, I'm *${form.name}*\nEmail: ${form.email}\n\n${form.message}`;
    const encoded = encodeURIComponent(text);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    window.open(url, "_blank", "noopener,noreferrer");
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
              className="w-full bg-[#25D366] text-white hover:bg-[#1ebe57] transition-colors font-semibold text-base py-3 gap-2"
              size="lg"
            >
              <MessageCircle size={20} />
              Send via WhatsApp
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;
