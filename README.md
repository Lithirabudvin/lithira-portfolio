# Lithira Budvin — Portfolio

A single-page portfolio built with Next.js (App Router, JavaScript) and Tailwind CSS,
in a light green / white / black theme with a Playfair Display + Inter type pairing.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build for production

```bash
npm run build
npm start
```

## Adding your photos

The site has image slots wired up everywhere a photo makes sense — your profile
photo, each project, each award, and each extracurricular activity. Until you add
a real file, each slot shows a dashed placeholder telling you exactly where the
image belongs. Just drop a JPG at that path (same filename) and it swaps in
automatically — no code changes needed.

| What | Path |
|---|---|
| Profile photo (hero) | `public/images/profile.jpg` |
| Project covers | `public/images/projects/<slug>.jpg` |
| Award photos | `public/images/awards/<slug>.jpg` |
| Activity photos | `public/images/activities/<slug>.jpg` |

The exact slugs currently expected (see `data/resume.js` for the full `image` field
on each entry):

- Projects: `smart-aquaculture`, `bsfix-compost`, `amr-controller`, `ml-for-iot`,
  `routing-protocol`, `analog-synth`, `smart-multi-socket`
- Awards: `sliot-2026`, `spark-2025`, `sliot-2025`, `finnc-2025`
- Activities: `slrc-committee`, `classical-music-society`, `shuttlefest-2025`,
  `abhina-2025`, `tronic-padura`

Recommended sizes: profile photo roughly square (e.g. 800×800); project/award/
activity photos roughly 16:9 (e.g. 1200×675). Any image works — it's cropped to
fit with `object-cover`.

## Deploying

Deploys with zero config to [Vercel](https://vercel.com/new) (recommended) or any
Node hosting provider.

## Project structure

```
src/
  app/
    layout.js        Root layout, fonts, metadata
    page.js           Assembles all sections
    globals.css       Theme tokens, glow background, scroll-reveal styles
  components/
    Navbar.js         Sticky nav with active-section highlighting
    Hero.js           Name, tagline, interest tags, CTAs, avatar photo slot
    AvatarVisual.js    Circular photo frame used in the hero
    About.js          Journey text + GPA card + highlight cards
    ExperienceEducation.js  Tabbed timeline (Professional / Academic)
    Skills.js         Icon cards with tag chips
    Projects.js       Project cards with cover photo slots
    Awards.js         Award cards with photo slots
    Extracurricular.js  Activity cards with photo slots + references
    Contact.js        Contact info + working mailto form
    Footer.js
    Section.js        Shared section heading wrapper
    ImageSlot.js       Renders a photo, or a placeholder if it's not there yet
    icons.js          Small inline GitHub/LinkedIn icons (lucide-react dropped these)
data/
  resume.js           All CV content — edit this file to update copy or image paths
```

## Customizing content

Everything from your CV — name, contact links, experience, projects, awards,
skills, education, activities, and references — lives in `data/resume.js`.

## Customizing the look

Colors, fonts, and animation timings are design tokens in `tailwind.config.js`
(`base`, `teal`, `ink`) and in `app/globals.css`. The `teal` token currently
holds the green accent color — the name is just historical, not literal.
