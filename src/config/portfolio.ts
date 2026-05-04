export type ProjectCategory = "logo" | "flyer" | "brand-identity";

export interface Project {
  title: string;
  img: string;
  category: ProjectCategory;
  assets: string[];
}

export const PROJECTS: Project[] = [
  // ─── BRAND IDENTITY PROJECTS (Multi-asset grouped brands) ───────────
  {
    title: "Aerodyte Technology",
    img: "/assets/projects/aerodyte-logo.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/aerodyte-logo.webp",
      "/assets/projects/logos/20260410-135051-png.webp",
      "/assets/projects/logos/20260410-135947-png.webp",
    ],
  },
  {
    title: "Trinex Technologies",
    img: "/assets/projects/logos/20251111-114525-png.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/logos/20251111-114525-png.webp",
      "/assets/projects/logos/trinex-technologies-png.webp",
      "/assets/projects/trinex-technologies-flyer.webp",
    ],
  },
  {
    title: "Trivane Studio",
    img: "/assets/projects/trivane-studio-logo.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/trivane-studio-logo.webp",
      "/assets/projects/logos/20251112-191001-png.webp",
      "/assets/projects/logos/20251112-191129-png.webp",
      "/assets/projects/trivane-studio-flyer.webp",
    ],
  },
  {
    title: "NeoLink Technologies",
    img: "/assets/projects/neolink-technologies-logo.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/neolink-technologies-logo.webp",
      "/assets/projects/logos/neolink-technologies-flyer-jpg.webp",
    ],
  },
  {
    title: "11 Mono",
    img: "/assets/projects/11-mono-logo.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/11-mono-logo.webp",
      "/assets/projects/11-mono-logo2.webp",
    ],
  },
  {
    title: "E-Mary Collection",
    img: "/assets/projects/e-mary-logo.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/e-mary-logo.webp",
      "/assets/projects/e-mary-logo2.webp",
    ],
  },
  {
    title: "Hugs & Cuddles International School",
    img: "/assets/projects/flyers/hugs-and-cuddles-international-school-20260211-214648-0000-jpg.webp",
    category: "brand-identity",
    assets: [
      "/assets/projects/flyers/hugs-and-cuddles-international-school-20260211-214648-0000-jpg.webp",
      "/assets/projects/flyers/hugs-and-cuddles-international-school-20260211-214900-0000-1-jpg.webp",
    ],
  },

  // ─── STANDALONE LOGO DESIGNS ────────────────────────────────────────
  {
    title: "SonicGrid Audio Technology",
    img: "/assets/projects/sonicgrid-logo.webp",
    category: "logo",
    assets: [
      "/assets/projects/sonicgrid-logo.webp",
      "/assets/projects/logos/20260306-235959-png.webp",
    ],
  },
  {
    title: "Fluxora",
    img: "/assets/projects/fluxora-logo.webp",
    category: "logo",
    assets: ["/assets/projects/fluxora-logo.webp"],
  },
  {
    title: "Reinaz Realty",
    img: "/assets/projects/reinaz-realty-logo.webp",
    category: "logo",
    assets: ["/assets/projects/reinaz-realty-logo.webp"],
  },
  {
    title: "Udeme Air Transport",
    img: "/assets/projects/udeme-air-transport.webp",
    category: "logo",
    assets: ["/assets/projects/udeme-air-transport.webp"],
  },
  {
    title: "Upandi Fashion",
    img: "/assets/projects/upandi-fashion-logo.webp",
    category: "logo",
    assets: ["/assets/projects/upandi-fashion-logo.webp"],
  },
  {
    title: "Axel",
    img: "/assets/projects/axel.webp",
    category: "logo",
    assets: ["/assets/projects/axel.webp"],
  },
  {
    title: "Robo Chat",
    img: "/assets/projects/robochat.webp",
    category: "logo",
    assets: ["/assets/projects/robochat.webp"],
  },
  {
    title: "Maddox",
    img: "/assets/projects/logos/20251126-163437-png.webp",
    category: "logo",
    assets: ["/assets/projects/logos/20251126-163437-png.webp"],
  },
  {
    title: "Abstract B Logo",
    img: "/assets/projects/logos/20251117-150018-png.webp",
    category: "logo",
    assets: [
      "/assets/projects/logos/20251117-150018-png.webp",
      "/assets/projects/logos/20251117-150632-png.webp",
    ],
  },
  {
    title: "Logo Concept - Spiral Mark",
    img: "/assets/projects/logos/20251231-153827-png.webp",
    category: "logo",
    assets: ["/assets/projects/logos/20251231-153827-png.webp"],
  },
  {
    title: "Logo Concept - Monogram",
    img: "/assets/projects/logos/20260307-000112-png.webp",
    category: "logo",
    assets: ["/assets/projects/logos/20260307-000112-png.webp"],
  },
  {
    title: "Logo Concept - Geometric",
    img: "/assets/projects/logos/20260329-233202-png.webp",
    category: "logo",
    assets: ["/assets/projects/logos/20260329-233202-png.webp"],
  },
  {
    title: "Logo Concept - Abstract Duo",
    img: "/assets/projects/logos/20260410-141323-png.webp",
    category: "logo",
    assets: [
      "/assets/projects/logos/20260410-141323-png.webp",
      "/assets/projects/logos/20260410-141346-png.webp",
    ],
  },
  {
    title: "Logo Concept - Minimal Set",
    img: "/assets/projects/logos/20260418-025305-png.webp",
    category: "logo",
    assets: [
      "/assets/projects/logos/20260418-025305-png.webp",
      "/assets/projects/logos/20260418-025406-png.webp",
      "/assets/projects/logos/20260418-025600-png.webp",
      "/assets/projects/logos/20260418-025651-png.webp",
      "/assets/projects/logos/20260418-025836-png.webp",
      "/assets/projects/logos/20260418-030437-png.webp",
      "/assets/projects/logos/20260418-030633-png.webp",
    ],
  },
  {
    title: "Logo Concept - Camera Brand",
    img: "/assets/projects/logos/img-6609-1-jpg.webp",
    category: "logo",
    assets: ["/assets/projects/logos/img-6609-1-jpg.webp"],
  },
  {
    title: "Logo Concept - Portrait",
    img: "/assets/projects/logos/20251113-091314-jpg.webp",
    category: "logo",
    assets: ["/assets/projects/logos/20251113-091314-jpg.webp"],
  },

  // ─── FLYER & POSTER DESIGNS ─────────────────────────────────────────
  {
    title: "Stitch Doctors Fashion Academy",
    img: "/assets/projects/stitch-doctors-flyer.webp",
    category: "flyer",
    assets: ["/assets/projects/stitch-doctors-flyer.webp"],
  },
  {
    title: "Kally Beauty Touch",
    img: "/assets/projects/flyers/kally-beauty-touch-20260207-221757-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/kally-beauty-touch-20260207-221757-0000-jpg.webp"],
  },
  {
    title: "Nigerian Women in IT",
    img: "/assets/projects/flyers/nigerian-women-in-information-technology-20260420-072632-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/nigerian-women-in-information-technology-20260420-072632-0000-jpg.webp"],
  },
  {
    title: "Walk Your Path",
    img: "/assets/projects/flyers/walk-your-path-20260327-114550-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/walk-your-path-20260327-114550-0000-jpg.webp"],
  },
  {
    title: "Women Conference",
    img: "/assets/projects/flyers/women-conference-church-flyer-christian-women-empowerment-event-poster-20260415-234820-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/women-conference-church-flyer-christian-women-empowerment-event-poster-20260415-234820-0000-jpg.webp"],
  },
  {
    title: "Food Magazine Cover",
    img: "/assets/projects/flyers/brown-and-white-simple-food-magazine-cover-20260411-162134-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/brown-and-white-simple-food-magazine-cover-20260411-162134-0000-jpg.webp"],
  },
  {
    title: "Pastel Minimalist Carousel",
    img: "/assets/projects/flyers/pastel-aesthetic-minimalist-guide-carousel-instagram-post-20260122-094445-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/pastel-aesthetic-minimalist-guide-carousel-instagram-post-20260122-094445-0000-jpg.webp"],
  },
  {
    title: "Flyer Design – Event Promo",
    img: "/assets/projects/flyers/1000752934-1-png.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/1000752934-1-png.webp",
      "/assets/projects/flyers/1000753460-png.webp",
      "/assets/projects/flyers/1000763463-png.webp",
    ],
  },
  {
    title: "Social Media Flyer Set",
    img: "/assets/projects/flyers/1-20260212-093425-0000-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/1-20260212-093425-0000-jpg.webp"],
  },
  {
    title: "Promotional Poster – Jan 2025",
    img: "/assets/projects/flyers/20250119-001330-png.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20250119-001330-png.webp",
      "/assets/projects/flyers/20250122-182036-png.webp",
    ],
  },
  {
    title: "Event Flyer – January",
    img: "/assets/projects/flyers/20250126-144220-png.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20250126-144220-png.webp",
      "/assets/projects/flyers/20250127-133255-png.webp",
      "/assets/projects/flyers/20250131-151100-png.webp",
    ],
  },
  {
    title: "Promotional Design – Feb",
    img: "/assets/projects/flyers/20250224-105939-png.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/20250224-105939-png.webp"],
  },
  {
    title: "Flyer Design – March 2025",
    img: "/assets/projects/flyers/20250302-202304-png.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/20250302-202304-png.webp"],
  },
  {
    title: "Event Poster – Summer 2025",
    img: "/assets/projects/flyers/20250614-182923-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20250614-182923-jpg.webp",
      "/assets/projects/flyers/20250714-164810-jpg.webp",
    ],
  },
  {
    title: "Creative Poster – July",
    img: "/assets/projects/flyers/20250728-174050-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20250728-174050-jpg.webp",
      "/assets/projects/flyers/20250729-023955-jpg.webp",
      "/assets/projects/flyers/20250729-084012-jpg.webp",
      "/assets/projects/flyers/20250731-173425-jpg.webp",
    ],
  },
  {
    title: "Promotional Flyer – August",
    img: "/assets/projects/flyers/20250805-160636-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20250805-160636-jpg.webp",
      "/assets/projects/flyers/20250807-121246-1-jpg.webp",
      "/assets/projects/flyers/20250808-224323-jpg.webp",
      "/assets/projects/flyers/20250826-011703-jpg.webp",
      "/assets/projects/flyers/20250830-021136-jpg.webp",
      "/assets/projects/flyers/20250830-113351-jpg.webp",
    ],
  },
  {
    title: "Event Design – September",
    img: "/assets/projects/flyers/20250902-162354-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/20250902-162354-jpg.webp"],
  },
  {
    title: "Promotional Design – Nov",
    img: "/assets/projects/flyers/20251103-105611-1-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20251103-105611-1-jpg.webp",
      "/assets/projects/flyers/20251127-234641-png.webp",
      "/assets/projects/flyers/20251128-133510-png.webp",
      "/assets/projects/flyers/20251129-162712-jpg.webp",
    ],
  },
  {
    title: "Flyer Design – December",
    img: "/assets/projects/flyers/20251203-202511-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20251203-202511-jpg.webp",
      "/assets/projects/flyers/20251221-181039-jpg.webp",
      "/assets/projects/flyers/20251230-161920-jpg.webp",
    ],
  },
  {
    title: "New Year Promotional Set",
    img: "/assets/projects/flyers/20260104-224329-png.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20260104-224329-png.webp",
      "/assets/projects/flyers/20260106-193902-jpg.webp",
      "/assets/projects/flyers/20260120-140941-jpg.webp",
      "/assets/projects/flyers/20260124-162921-jpg.webp",
      "/assets/projects/flyers/20260127-122231-jpg.webp",
    ],
  },
  {
    title: "Flyer Design – February 2026",
    img: "/assets/projects/flyers/20260201-094128-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20260201-094128-jpg.webp",
      "/assets/projects/flyers/20260201-095142-jpg.webp",
      "/assets/projects/flyers/20260221-031231-jpg.webp",
      "/assets/projects/flyers/20260228-181717-jpg.webp",
    ],
  },
  {
    title: "March Creative Set",
    img: "/assets/projects/flyers/20260301-204007-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20260301-204007-jpg.webp",
      "/assets/projects/flyers/20260313-164835-jpg.webp",
      "/assets/projects/flyers/2-20260325-014805-0001-1-jpg.webp",
      "/assets/projects/flyers/20260331-225108-jpg.webp",
    ],
  },
  {
    title: "April Poster Collection",
    img: "/assets/projects/flyers/20260401-181320-jpg.webp",
    category: "flyer",
    assets: [
      "/assets/projects/flyers/20260401-181320-jpg.webp",
      "/assets/projects/flyers/20260404-153117-jpg.webp",
      "/assets/projects/flyers/20260406-194743-jpg.webp",
      "/assets/projects/flyers/20260425-171452-jpg.webp",
      "/assets/projects/flyers/20260426-150417-jpg.webp",
      "/assets/projects/flyers/20260430-093648-jpg.webp",
    ],
  },
  {
    title: "New Design Concept",
    img: "/assets/projects/flyers/new2-jpg.webp",
    category: "flyer",
    assets: ["/assets/projects/flyers/new2-jpg.webp"],
  },
];

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "brand-identity": "Brand Identity",
  logo: "Logo Design",
  flyer: "Flyer & Poster",
};
