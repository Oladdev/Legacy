import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS } from "@/config/portfolio";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero banner */}
      <section className="pt-28 pb-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4 animate-fade-slide-down">
            Our <span className="text-accent">Portfolio</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto animate-fade-slide-up">
            A showcase of our recent work across branding, web design, and digital experiences.
          </p>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <ScrollReveal key={project.title} delay={`${i * 80}ms`}>
                <div className="group relative rounded-xl overflow-hidden shadow-md cursor-pointer bg-card border border-border">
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

          {/* CTA */}
          <ScrollReveal>
            <div className="text-center mt-16">
              <p className="text-muted-foreground mb-6">Like what you see? Let's create something amazing together.</p>
              <a
                href="/#contact"
                className="inline-block bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-lg hover:opacity-90 transition-opacity duration-200 text-lg"
              >
                Start a Project
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Portfolio;
