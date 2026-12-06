# Syvorix update — summary
- Mobile/tablet navbar: logo 64px (desktop unchanged at 112px), toggle inside bar, new cream menu, hamburger up to 1023px.
- Brand theme from logo: charcoal #151412, orange #F9672E, cream #FAF6EE (tokens in app/globals.css + tailwind.config.ts).
- Transparent logo at public/Syvorix-mark.png (exact capitalisation; referenced as /Syvorix-mark.png). Original nexora-mark.png kept in public/logo.
- Favicon, apple icon, og-image; SITE_URL -> https://syvorix.netlify.app; sitemap includes /company.
- Product cards now open the AI assistant (set `href` in lib/constants.ts PRODUCTS to link to a store page instead).
- Founder photo crop centred on face. netlify.toml added.
Run: npm install && npm run build
Env vars for Netlify: GROQ_API_KEY, ELEVENLABS_API_KEY, RESEND_API_KEY
- Founder section: full uncropped photo (native ratio), two-column on desktop, stacked on mobile.
