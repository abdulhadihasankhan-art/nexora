# Syvorix update — summary
- Mobile/tablet navbar: logo 64px (desktop unchanged at 112px), toggle inside bar, new cream menu, hamburger up to 1023px.
- Brand theme from logo: charcoal #151412, orange #F9672E, cream #FAF6EE (tokens in app/globals.css + tailwind.config.ts).
- Transparent logo public/logo/syvorix-mark.png (derived from supplied logo; original nexora-mark.png kept).
- Favicon, apple icon, og-image; SITE_URL -> https://syvorix.netlify.app; sitemap includes /company.
- Product cards now open the AI assistant (set `href` in lib/constants.ts PRODUCTS to link to a store page instead).
- Founder photo crop centred on face. netlify.toml added.
Run: npm install && npm run build
Env vars for Netlify: GROQ_API_KEY, ELEVENLABS_API_KEY, RESEND_API_KEY
