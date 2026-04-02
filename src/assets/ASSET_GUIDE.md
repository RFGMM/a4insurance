# Asset Guide — Atlas Atlantic Assurance Agency

This document describes the asset structure and how to update images used on the website.

## Directory Structure

```
src/assets/
├── A4_logo400.png                  # Agency logo (used in header, footer, about page)
├── business/                       # Featured coverage card images
│   ├── commercial_property_card.png
│   ├── general_liability.png
│   ├── workers_compensation.png
│   ├── business_auto.png
│   └── homeowners_pauto.png
├── carriers/                       # Carrier partner logos
│   ├── american_integrity.png
│   ├── cna.png
│   ├── nationwide.png
│   ├── obie.png
│   ├── philadelphia_insurance_companies.png
│   ├── progressive.png
│   ├── security_first.png
│   ├── Travelers.png
│   └── Zurich.png
├── leads/                          # Lead generation section imagery
│   ├── leads1.png                  # Business handshake (916x512)
│   ├── leads2.png                  # Team/collaboration (512x768)
│   └── leads3.png                  # Family on dock (768x512)
├── team/                           # Team member headshots
│   ├── Rob_Mullinax.png
│   ├── Lester_Hamrick.png
│   └── Stefano_Salinas.png
└── pedro_enable_prompt.txt         # Instructions to enable Pedro Galindo
```

## How to Update Assets

### Replace an image:
1. Place the new file in `src/assets/<folder>/` using the **same filename**.
2. Copy it to `public/assets/<folder>/` as well (public/ is what's served).
3. Rebuild: `npm run build`.

### Add a new carrier:
1. Add the logo `.png` to `src/assets/carriers/` and `public/assets/carriers/`.
2. Open `src/pages/index.astro` and add a new entry to the `carriers` array.
3. Rebuild.

### Add a new team member:
1. Add the headshot to `src/assets/team/` and `public/assets/team/`.
2. Open `src/pages/meet-our-team.astro` and add an entry to the `teamMembers` array.
3. Set `featured: false` unless they should be highlighted.
4. Rebuild.

### Image recommendations:
- **Logo**: PNG with transparent background, at least 400px wide.
- **Business cards**: 4:3 aspect ratio, ~800x600px.
- **Team headshots**: Square, ~400x400px minimum.
- **Carrier logos**: PNG with transparent background, ~300px wide.
- **Leads imagery**: Keep original aspect ratios. Files are resized via CSS.
