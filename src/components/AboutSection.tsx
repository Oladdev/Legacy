import { ScrollReveal } from "@/components/ScrollReveal";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&q=80"
                alt="Legacy Design Studio workspace"
                className="w-full h-80 md:h-[400px] object-cover"
                loading="lazy"
              />
            </div>

            {/* Text */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                About <span className="text-accent">Legacy</span>
              </h2>
              <div className="w-16 h-1 bg-accent rounded mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                Legacy Design Studio is a creative graphic design agency dedicated to transforming your ideas into visually stunning designs. From logos and branding to web design and digital experiences, we craft solutions that leave a lasting impression.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of passionate designers combines creativity with strategy to deliver results that elevate your brand and captivate your audience. We believe great design is more than aesthetics — it tells your story.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AboutSection;
