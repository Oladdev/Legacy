const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://ik.imagekit.io/umdiwr6ma/tlp%20muse%20v3%20(1).mp4?updatedAt=1735318547453"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-primary/80" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground mb-6 animate-fade-slide-down leading-tight">
          We Bring Your Ideas<br />
          <span className="text-accent">to Life</span>
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-slide-up">
          Creative design & digital experiences for your brand. We are your creative partners at Legacy Design Studio.
        </p>

        <a
          href="#portfolio"
          className="inline-block bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-lg hover:opacity-90 transition-opacity duration-200 text-lg animate-fade-slide-up"
        >
          View Portfolio
        </a>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-12 animate-fade-slide-up" style={{ animationDelay: "0.3s" }}>
          {[
            { value: "50+", label: "Projects Completed" },
            { value: "7", label: "Creative Services" },
            { value: "100%", label: "Client Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent">{stat.value}</div>
              <div className="text-sm text-primary-foreground/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
