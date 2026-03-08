import legacyImg from "@/assets/Legacy.png";

const Footer = () => {
  return (
    <footer className="bg-primary py-10">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4">
        <img src={legacyImg} alt="Legacy Design Studio" className="h-12 object-contain" />
        <p className="text-primary-foreground/70 text-sm text-center">
          © {new Date().getFullYear()} Legacy Design Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
