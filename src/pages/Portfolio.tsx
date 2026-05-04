import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PROJECTS, Project } from "@/config/portfolio";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2, X } from "lucide-react";

const Portfolio = () => {
  const [filter, setFilter] = useState<'All' | 'Logo' | 'Flyer'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero banner */}
      <section className="pt-28 pb-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4 animate-fade-slide-down">
            Our <span className="text-accent">Portfolio</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto animate-fade-slide-up mb-8">
            Explore our collection of high-impact logo designs and creative posters.
          </p>

          {/* Filter Controls */}
          <div className="flex flex-wrap justify-center gap-3 mt-8 animate-fade-slide-up" style={{ animationDelay: '200ms' }}>
            {['All', 'Logo', 'Flyer'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === cat 
                    ? "bg-accent text-accent-foreground shadow-lg scale-105" 
                    : "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
                }`}
              >
                {cat === 'All' ? 'All Works' : cat === 'Logo' ? 'Logos' : 'Flyers'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project, i) => (
              <ScrollReveal key={`${project.img}-${i}`} delay={`${(i % 12) * 50}ms`}>
                <Dialog>
                  <DialogTrigger asChild>
                    <div 
                      className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer bg-card border border-border aspect-square"
                      onClick={() => setSelectedProject(project)}
                    >
                      <img
                        src={project.img}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <span className="inline-block px-2 py-1 rounded bg-accent text-accent-foreground text-xs font-bold mb-2 uppercase tracking-wider">
                            {project.category}
                          </span>
                          <h3 className="text-white font-bold text-lg leading-tight">{project.title}</h3>
                          <div className="mt-3 flex items-center text-white/70 text-sm font-medium">
                            <Maximize2 className="w-4 h-4 mr-2" />
                            Click to expand
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95 border-none">
                    <div className="relative group">
                      <img 
                        src={project.img} 
                        alt={project.title}
                        className="w-full h-auto max-h-[85vh] object-contain mx-auto"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                        <DialogTitle className="text-white text-2xl font-bold">{project.title}</DialogTitle>
                        <p className="text-white/70 mt-1 uppercase tracking-widest text-sm font-semibold">{project.category} Design</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </ScrollReveal>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-xl italic">No projects found in this category.</p>
            </div>
          )}

          {/* CTA */}
          <ScrollReveal>
            <div className="text-center mt-20 p-12 rounded-3xl bg-primary/5 border border-primary/10">
              <h2 className="text-3xl font-bold mb-4">Have a project in mind?</h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">We're ready to bring your vision to life with world-class design and technical excellence.</p>
              <a
                href="/#contact"
                className="inline-block bg-accent text-accent-foreground font-bold px-10 py-4 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Let's Work Together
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
