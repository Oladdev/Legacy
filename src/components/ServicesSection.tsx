import { ScrollReveal } from "@/components/ScrollReveal";
import { SERVICES } from "@/config/services";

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
          {SERVICES.map((service, i) => (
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
