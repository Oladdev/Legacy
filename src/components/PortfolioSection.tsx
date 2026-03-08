import { ScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    title: "Brand Identity – Horizon Co.",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80",
  },
  {
    title: "Web Design – Artisan Studio",
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
  },
  {
    title: "Logo Design – Evermore",
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&q=80",
  },
  {
    title: "App Design – FitTrack",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80",
  },
];

const PortfolioSection = () => {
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
          {projects.map((project, i) => (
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
      </div>
    </section>
  );
};

export default PortfolioSection;
