import { Palette, FileImage, Globe, Smartphone, Code, Youtube, Layers } from "lucide-react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  { icon: Palette, title: "Logo Design", desc: "Memorable logos that define your brand identity." },
  { icon: FileImage, title: "Flyer Design", desc: "Eye-catching flyers for events and promotions." },
  { icon: Globe, title: "Web Design", desc: "Beautiful, responsive websites that convert." },
  { icon: Code, title: "Web Development", desc: "Clean, performant code that powers your site." },
  { icon: Smartphone, title: "App Design", desc: "Intuitive mobile app interfaces users love." },
  { icon: Youtube, title: "YouTube Thumbnails", desc: "Thumbnails that boost clicks and views." },
  { icon: Layers, title: "Branding", desc: "Complete brand identities from strategy to execution." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Our <span className="text-accent">Services</span>
            </h2>
            <div className="w-16 h-1 bg-accent rounded mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">
              We offer a full range of creative services to bring your vision to life.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={`${i * 80}ms`}>
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-accent">
                <service.icon className="text-accent mb-4" size={32} />
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
