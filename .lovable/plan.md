

## Legacy Design Studio - Landing Page Plan

### Brand Identity (from draft.html)
- **Colors**: Navy `#001f3f`, White `#ffffff`, Sky `#87ceeb`, Coral `#f08080`, Gray `#f4f4f4`
- **Brand**: "Legacy" - Graphic Design Agency, tagline "Your creative partners"
- **Logo**: Uploaded cube logo at `user-uploads://Logo.png` (use in header)
- **Full brand image**: `user-uploads://Legacy.png` (logo + text, can use in footer or hero)

### Architecture

Single-page landing built in `src/pages/Index.tsx` with component files:

| Component | File |
|-----------|------|
| Header (sticky nav) | `src/components/Header.tsx` |
| Hero (video bg) | `src/components/HeroSection.tsx` |
| About | `src/components/AboutSection.tsx` |
| Services | `src/components/ServicesSection.tsx` |
| Portfolio | `src/components/PortfolioSection.tsx` |
| Contact | `src/components/ContactSection.tsx` |
| Footer | `src/components/Footer.tsx` |

### Sections Detail

1. **Header** - Sticky white bar with Legacy cube logo + "Legacy Design" text. Nav links: Home, About, Services, Portfolio, Contact. Coral hover color. Mobile hamburger menu.

2. **Hero** - Full-viewport section modeled after the Turing template: video background (the S3 URL from the txt file), dark overlay with navy tint. Headline: "We Bring Your Ideas to Life", subtitle: "Creative design & digital experiences for your brand." CTA button "View Portfolio" in coral. Stats: e.g. "50+ Projects", "7 Services". Fade-in animations.

3. **About** - Two-column: image left, text right. Copy from index.html about Legacy Design Studio. Coral accent on heading.

4. **Services** - Grid of 7 service cards (Logo Design, Flyer Design, Web Design, Web Development, App Design, YouTube Thumbnails, Branding) with sky background, coral left border, hover lift effect.

5. **Portfolio** - Grid of 4 project placeholders with hover scale effect. Unsplash stock images.

6. **Contact** - Sky background. Form with name, email, message fields. Navy submit button with coral hover. Toast on submit.

7. **Footer** - Navy background, white text, copyright line.

### Technical Changes

- **`src/index.css`**: Update CSS variables to Legacy palette (navy, coral, sky). Add scroll-behavior smooth. Add keyframe animations (fadeSlideDown, fadeSlideUp).
- **`index.html`**: Update title to "Legacy Design Studio", meta tags.
- **`src/App.css`**: Clear default styles.
- **Assets**: Copy `Logo.png` and `Legacy.png` to `src/assets/`.
- **Font**: Add Google Font "Poppins" via `index.html` link tag.
- Adapt the Turing hero template to React (replace Next.js `Link` with react-router `Link`, remove `'use client'`). Use the video URL from the template.
- Scroll-reveal animations via Intersection Observer hook.

