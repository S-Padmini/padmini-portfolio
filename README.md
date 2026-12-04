# PADMINI SWARANAM S. | BEYOND THE DATA

A cinematic, streaming-inspired personal portfolio showcasing **Padmini Swaranam S.**, an Integrated M.Sc. Data Science student at Thiagarajar College of Engineering.

The portfolio brings together my journey in **Data Science, Artificial Intelligence, Machine Learning and Data Analytics**, including academic projects, technical skills, internship experience, leadership and achievements.

Every section is designed as an episode, every project as an Original, and the overall experience as a story of continuous learning and growth.

> A personal portfolio with a cinematic, streaming-platform-inspired interface. It is an independent project and is not affiliated with Netflix or any other streaming service.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually [http://localhost:5173](http://localhost:5173).

### Production build

```bash
npm run build
npm run preview
```

The production-ready static site is generated inside `dist/` and can be deployed to Vercel, Netlify or any static hosting platform.

## Updating the content

Most portfolio content is maintained in one central file:

[`src/data/portfolio.ts`](https://github.com/S-Padmini/padmini-portfolio/blob/main/src/data/portfolio.ts)

| To change | Edit |
|---|---|
| Name, introduction, email, LinkedIn and GitHub | `profile` |
| Projects and project descriptions | `projects` |
| Achievements and certifications | `achievements`, `certifications` |
| Technical skills | `skillCategories`, `skillEvidence` |
| Academic and professional journey | `seasons` |
| Featured projects | `topPicks` |
| Play Intro highlight reel | `introSlides` |
| Profile order | `viewerProfiles` |
| Opening studio card text | `profile.originalLabel` |

### Resume

Replace the existing resume PDF with the updated file:

`public/S_PADMINI_SWARANAM_RESUME.pdf`

Ensure the resume link in the application points to the correct PDF path.

### Portfolio images

Replace the existing portrait images with the updated portfolio photographs while maintaining the filenames and dimensions expected by the application.

If the image-generation pipeline is configured, run:

```bash
npm run images
```

This rebuilds responsive WebP portraits and the social-sharing image.

## What's inside

```text
src/
  data/
    portfolio.ts          # Central portfolio content and data

  App.tsx                 # Application stages and section management

  components/
    OpeningSequence       # Cinematic portfolio introduction
    ProfileSelector       # Recruiter / Developer / Creative profiles
    Navbar                # Navigation and profile switcher
    Hero                  # Main landing section and introduction
    PlayIntro             # Interactive portfolio highlight reel
    ContinueWatching      # Featured portfolio sections
    About                 # About Me
    Seasons               # Academic and professional journey
    EpisodeCard           # Journey episode cards
    Originals             # Featured projects
    ProjectCard           # Individual project cards
    ProjectModal          # Project details overlay
    TopPicks               # Featured project collection
    Skills                 # Technical skills and evidence
    Achievements           # Achievements and certifications
    ResumeViewer           # Resume presentation and PDF access
    FinalCTA               # Contact and closing section
    CustomCursor           # Custom cursor interactions
    fx.tsx                 # Visual effects and animations

  hooks/                   # Smooth scrolling and interaction hooks

scripts/
  build-images.mjs         # Image optimization pipeline
```

## Technology stack

- **Frontend:** React 18, TypeScript
- **Build tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion 11
- **Smooth scrolling:** Lenis
- **Image optimization:** Sharp

## Accessibility and performance

- Respects `prefers-reduced-motion` accessibility settings.
- Adapts interactions for touchscreens and pointer-based devices.
- Uses responsive portrait images and optimized WebP assets.
- Supports keyboard navigation for interactive overlays.
- Includes code splitting for selected components.
- Uses smooth scrolling and motion effects to create an immersive browsing experience.

## Keyboard shortcuts

- **Opening:** Enter or Esc skips the opening sequence.
- **Play Intro:** Space pauses, arrow keys navigate slides, Esc closes.
- **Project and resume overlays:** Esc closes the overlay.

## Connect with me

- **GitHub:** [S-Padmini](https://github.com/S-Padmini)
- **Portfolio:** Beyond the Data
- **Education:** Integrated M.Sc. Data Science, Thiagarajar College of Engineering
- **Graduation:** 2028

---

**BEYOND THE DATA**

*Learning. Building. Exploring. Growing.*
