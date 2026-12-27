# Taufik Ali — Data Science & AI/ML Portfolio

Personal portfolio website built with **Next.js (App Router)**, **React**, and **TypeScript**. It showcases my projects, skills, experience, certifications, achievements, and contact details, with a custom light/dark theme and animated UI.

🔗 **Live site:** [taufik-ali-portfolio.vercel.app](https://taufik-ali-portfolio.vercel.app)

---

## Features

- **Animated hero** with 3D neural scene and typewriter tagline
- **Brand logo** with draw-in animation
- **Selected work** with project cards and artwork
- **Skills section** with a scrolling skill ticker and stack map
- **Experience and education** timeline
- **Certifications** grid with issuer logo watermarks, direct links, and PDFs
- **Google Cloud skill badges** from Credly
- **Achievements** strip with hackathon photos
- **Contact form** that opens an email draft
- **Pull-cord theme switch** (dark / light mode)
- **Responsive design** and reduced-motion support

---

## Tech Stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript, React |
| Styling | Global CSS (custom design system) |
| Icons | lucide-react |
| 3D / Visuals | Three.js (neural scene, hero visual) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm, yarn, pnpm, or bun

### Installation

```bash
git clone https://github.com/Taufik7860/taufik-portfolio.git
cd taufik-portfolio
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates automatically as you edit files.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
taufik-portfolio/
├── app/
│   ├── components/        # Reusable UI sections and widgets
│   ├── about/             # About page
│   ├── projects/          # Projects page
│   ├── globals.css        # Global styles and theme
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (all sections)
├── data/                  # Projects, skills, experience, certifications
├── hooks/                 # Custom React hooks
├── lib/                   # Utility helpers and animation config
├── public/
│   ├── achievements/      # Hackathon photos
│   ├── certificates/      # Certificate PDFs and images
│   ├── logos/             # Issuer logos (Cisco, Google, HP, etc.)
│   ├── resume.pdf         # Downloadable resume
│   └── Animated-Video.mp4 # Contact section video
└── types/                 # Shared TypeScript types
```

---

## Customization

- **Content:** Edit `app/page.tsx` for the main sections, and `data/` for projects, skills, and experience.
- **Certificates:** Update the `certifications` array in `app/page.tsx`. Add a link in `url` and a logo path in `logo`.
- **Logos:** Put transparent PNGs in `public/logos/`.
- **Theme and styles:** Edit `app/globals.css`. Light theme is controlled by `html[data-portfolio-theme="light"]`.
- **Resume:** Replace `public/resume.pdf`.

---

## Deployment

This project is deployed on **Vercel**.

1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default Next.js settings and click **Deploy**.

Every push to `main` triggers a new deployment automatically.

---

## Contact

- **Email:** taufikali7867@gmail.com
- **LinkedIn:** [linkedin.com/in/taufikali](https://www.linkedin.com/in/taufikali/)
- **GitHub:** [github.com/Taufik7860](https://github.com/Taufik7860)

---

## License

This project is for personal portfolio use. Feel free to take inspiration, but please do not copy the content (certificates, photos, and personal details) as your own.