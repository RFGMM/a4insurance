# Atlas Atlantic Assurance Agency — Website

A premium, high-performance insurance agency website built with **Astro** (Static Site Generation), **Tailwind CSS**, **AOS** animations, and **Astro View Transitions**. Fully optimized for **Netlify** deployment with working forms.

---

## Tech Stack

| Layer        | Technology                  |
|--------------|-----------------------------|
| Framework    | Astro 4 (SSG)               |
| Styling      | Tailwind CSS 3              |
| Animations   | AOS (Animate On Scroll)     |
| Transitions  | Astro View Transitions      |
| Forms        | Netlify Forms               |
| Hosting      | Netlify                     |
| Fonts        | Inter (Google Fonts)        |

---

## Project Structure

```
a4insurance/
├── public/
│   └── assets/           # Static assets served directly (images, logos)
├── src/
│   ├── assets/           # Source assets (also copied to public/)
│   │   ├── business/     # Coverage card images
│   │   ├── carriers/     # Carrier partner logos
│   │   ├── leads/        # Lead generation imagery
│   │   ├── team/         # Team headshots
│   │   ├── A4_logo400.png
│   │   ├── ASSET_GUIDE.md
│   │   └── pedro_enable_prompt.txt
│   ├── components/
│   │   ├── Header.astro       # Sticky nav with mega dropdowns + mobile menu
│   │   ├── Footer.astro       # Full site footer
│   │   ├── FinalCTA.astro     # Contact CTA auto-appended to every page
│   │   └── StickyQuote.astro  # Floating "Get a Quote" button
│   ├── layouts/
│   │   ├── BaseLayout.astro   # Global HTML shell (SEO, fonts, AOS, scripts)
│   │   └── LOBLayout.astro    # Reusable layout for Line of Business pages
│   ├── pages/
│   │   ├── index.astro                # Homepage
│   │   ├── about-us.astro             # About Us
│   │   ├── meet-our-team.astro        # Meet Our Team
│   │   ├── get-a-quote.astro          # Quote request form
│   │   ├── contact-us.astro           # Contact form
│   │   ├── careers.astro              # Careers form
│   │   ├── success.astro              # Thank-you page (post-form)
│   │   ├── commercial-property.astro  # LOB page
│   │   ├── general-liability.astro    # LOB page
│   │   ├── commercial-auto.astro      # LOB page
│   │   ├── business-owner-packages.astro
│   │   ├── workers-compensation.astro
│   │   ├── excess-liability.astro
│   │   ├── inland-marine.astro
│   │   ├── commercial-others.astro
│   │   ├── homeowners.astro
│   │   ├── auto.astro
│   │   ├── motorcycle.astro
│   │   ├── umbrella.astro
│   │   └── personal-others.astro
│   ├── styles/
│   │   └── global.css         # Tailwind directives + custom utility classes
│   └── lib/                   # Utility scripts (reserved for future use)
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── netlify.toml
├── package.json
└── README.md
```

---

## Component Map

| Component          | File                          | Purpose                                         |
|--------------------|-------------------------------|--------------------------------------------------|
| Header             | `components/Header.astro`     | Sticky nav, mega dropdown, mobile hamburger      |
| Footer             | `components/Footer.astro`     | Site footer with links and contact info          |
| FinalCTA           | `components/FinalCTA.astro`   | Contact section auto-appended via BaseLayout     |
| StickyQuote        | `components/StickyQuote.astro`| Floating "Get a Quote" button (bottom-right)     |
| BaseLayout         | `layouts/BaseLayout.astro`    | Global HTML shell with scripts, SEO, etc.        |
| LOBLayout          | `layouts/LOBLayout.astro`     | Template for each Line of Business page          |

---

## Page Map

| Route                     | Page File                        | Purpose                  |
|---------------------------|----------------------------------|--------------------------|
| `/`                       | `index.astro`                    | Homepage                 |
| `/about-us`               | `about-us.astro`                 | About the agency         |
| `/meet-our-team`          | `meet-our-team.astro`            | Team members             |
| `/get-a-quote`            | `get-a-quote.astro`              | Quote form               |
| `/contact-us`             | `contact-us.astro`               | Contact form             |
| `/careers`                | `careers.astro`                  | Careers form             |
| `/success`                | `success.astro`                  | Thank-you after submit   |
| `/commercial-property`    | `commercial-property.astro`      | LOB                      |
| `/general-liability`      | `general-liability.astro`        | LOB                      |
| `/commercial-auto`        | `commercial-auto.astro`          | LOB                      |
| `/business-owner-packages`| `business-owner-packages.astro`  | LOB                      |
| `/workers-compensation`   | `workers-compensation.astro`     | LOB                      |
| `/excess-liability`       | `excess-liability.astro`         | LOB                      |
| `/inland-marine`          | `inland-marine.astro`            | LOB                      |
| `/commercial-others`      | `commercial-others.astro`        | LOB (Others variant)     |
| `/homeowners`             | `homeowners.astro`               | LOB                      |
| `/auto`                   | `auto.astro`                     | LOB                      |
| `/motorcycle`             | `motorcycle.astro`               | LOB                      |
| `/umbrella`               | `umbrella.astro`                 | LOB                      |
| `/personal-others`        | `personal-others.astro`          | LOB (Others variant)     |

---

## Form Behavior

| Form         | Route           | Netlify Name | Notifies                                    |
|--------------|-----------------|--------------|---------------------------------------------|
| Quote        | `/get-a-quote`  | `quote`      | `quote@a4insurance.com`                     |
| Contact      | `/contact-us`   | `contact`    | `admin@a4insurance.com` + `quote@a4insurance.com` |
| Careers      | `/careers`      | `careers`    | `admin@a4insurance.com`                     |

All forms include:
- `data-netlify="true"` attribute
- Hidden `form-name` input
- Honeypot (`bot-field`) spam protection
- Redirect to `/success` after submission

**Netlify notification setup:**
After deploying, go to **Netlify Dashboard → Site → Forms → Notifications** and add email notifications for each form name to the corresponding email(s) listed above.

---

## How to Update Content

### Add a new carrier logo:
1. Add PNG to `src/assets/carriers/` and `public/assets/carriers/`.
2. Add entry to the `carriers` array in `src/pages/index.astro`.
3. Rebuild.

### Add a team member:
1. Add headshot to `src/assets/team/` and `public/assets/team/`.
2. Add entry to `teamMembers` array in `src/pages/meet-our-team.astro`.
3. Rebuild.

### Update contact information:
- Search for `(850) 329-9660`, `quote@a4insurance.com`, or `2418 Mill Creek Lane` across components (`FinalCTA.astro`, `Footer.astro`, `contact-us.astro`).

### Add a new coverage page:
1. Create `src/pages/new-coverage.astro` using `LOBLayout` like the existing pages.
2. Add navigation links in `Header.astro` and `Footer.astro`.
3. Add to the expanded coverages list in `index.astro`.

---

## Netlify Deployment

### Option A: Git-based (recommended)
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Go to [Netlify](https://app.netlify.com) → Add new site → Import from Git.
3. Select repository. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy.

### Option B: Manual / CLI
```bash
npm install
npm run build
npx netlify-cli deploy --prod --dir=dist
```

### Post-deploy:
1. **Forms:** Go to Site → Forms → confirm all 3 forms appear (`quote`, `contact`, `careers`).
2. **Notifications:** Site → Forms → Notifications → Add email notifications per form.
3. **Custom domain:** Site → Domain management → Add your domain.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

---

## Design System

| Token         | Value       | Usage                            |
|---------------|-------------|----------------------------------|
| `champagne`   | `#C5A059`   | Primary brand gold               |
| `champagne-light` | `#E2C275` | Lighter gold for accents       |
| `champagne-dark`  | `#B08D4A` | Darker gold for hover states   |
| `navy`        | `#1A252F`   | Primary dark text / backgrounds  |
| `navy-light`  | `#2C3E50`   | Lighter navy                     |
| `navy-dark`   | `#0D1318`   | Darkest backgrounds              |
| Font          | Inter       | All body and heading text        |
