import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS } from "@/config/portfolio";

const PortfolioSection = () => {
  // Show only the first 4 projects as a preview on the landing page
  const preview = PROJECTS.slice(0, 4);

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Our <span className="text-accent">Portfolio</span>
            </h2>
            <div className="w-16 h-1 bg-accent rounded mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">
              A glimpse at some of our recent work.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {preview.map((project, i) => (
            <ScrollReveal key={project.title} delay={`${i * 100}ms`}>
              <div className="group relative rounded-xl overflow-hidden shadow-md cursor-pointer">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold text-lg">{project.title}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* View All link */}
        <ScrollReveal>
          <div className="text-center mt-12">
            <a
              href="/portfolio"
              className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-200 text-base"
            >
              View All Projects →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default PortfolioSection;
