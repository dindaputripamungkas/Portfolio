# iOS Developer Portfolio — Project Specification

## 1. Goal
Build a professional, fast, responsive portfolio for an early-career iOS Developer / Software Engineer. The website should help recruiters quickly understand the developer's strengths, individual contributions, and evidence of completed work.

## 2. Audience
- Recruiters hiring junior iOS developers and entry-level software engineers
- Engineering hiring managers reviewing technical work

## 3. Success Criteria
- Visitors can understand the candidate's role and specialties within a few seconds.
- Lana and Rona are discoverable from the homepage and have individual case-study pages.
- Every project clearly distinguishes individual contributions from team work.
- Contact, GitHub, LinkedIn, and CV are accessible.
- The site is usable on mobile and desktop, keyboard-accessible, and deployable on GitHub Pages.

## 4. Technology
- Astro (static site generation)
- Tailwind CSS (styling)
- TypeScript for project data and small interactions where necessary
- GitHub Pages (free hosting)
- No backend, login, CMS, analytics, or database in v1

## 5. Information Architecture

| Route | Purpose |
| --- | --- |
| `/` | Home: introduction, skills, featured projects, brief about, contact |
| `/projects/lana/` | Lana case study |
| `/projects/rona/` | Rona case study |

Global navigation: Home, Projects (homepage anchor), About (homepage anchor), Contact (homepage anchor), Resume (PDF link).

## 6. Home Page

### Hero
- Name: Dinda Putri Pamungkas
- Role: Junior iOS Developer \| Software Engineer
- Short introduction: Information Systems graduate and Apple Developer Academy learner with hands-on experience building native iOS features with Swift and SwiftUI.
- Primary action: View Projects
- Secondary actions: View Resume, GitHub, LinkedIn
- Location: Bogor, Indonesia (optional)

### Featured Projects
Two project cards with title, one-line description, stack, contribution summary, and link to case study:
1. **Lana — Cycling Route Planning App**: cycling route generation using waypoint candidates and MapKit cycling directions, SwiftUI/MVVM, developed with one teammate during a 15-working-day rebuild.
2. **Rona — Acne Tracker Buddy**: owned the Skincare Routine feature in a 10-person team; Vision OCR, ingredient matching, CosIng-derived JSON, SwiftUI product management.

Use screenshots when available; otherwise use clearly marked neutral placeholders. Do not generate fictional app screenshots and present them as authentic.

### Skills
- iOS: Swift, SwiftUI, UIKit, MapKit, Vision, CoreLocation, Swift Concurrency
- Architecture and tools: MVVM, Xcode, Git, GitHub
- Additional: Python, AWS, Azure
- Soft skills: cross-functional collaboration, communication, research, problem-solving
- Languages: Indonesian (fluent); English (advanced, EF SET C1)

Only show skills supported by the user's confirmed experience. Do not present learning-backlog topics as completed skills.

### About
Short bio covering Information Systems degree (Universitas Pembangunan Nasional Veteran Jakarta, GPA 3.88/4.00), Apple Developer Academy (2026), interest in iOS and software engineering, and collaborative product development.

### Contact
- Email: **confirm preferred address before publishing**; the CV's visible address and mailto target differ.
- LinkedIn: https://linkedin.com/in/dindappamungkas
- GitHub: https://github.com/dindaputripamungkas
- Resume: `/resume.pdf` (user's final approved CV, added manually)

## 7. Case Study: Lana

**Title:** Lana — Cycling Route Planning App

**Context:** Rebuild of an existing cycling route-planning concept in a new Xcode project; team of two; approximately 15 working days.

**Individual contributions:**
- Implemented route-generation logic using waypoint candidates and MapKit cycling directions.
- Ranked route options by proximity to a user-specified target distance and presented three route options.
- Developed SwiftUI interfaces following MVVM for route planning and selection.
- Collaborated with a teammate, using AI-assisted development during implementation.

**Tech:** Swift, SwiftUI, MapKit, MVVM.

**Sections:** Overview; Problem and Goal; My Role; How It Works (input → waypoint candidates → MapKit directions → route ranking → options); Implementation Highlights; Constraints and Trade-offs; Outcome; What I Learned; Gallery.

**Accuracy rules:** Do not claim that the user implemented SwiftData persistence, automated tests, Xcode Instruments profiling, or a deployed App Store release for this rebuild unless verified later. Do not fabricate performance metrics.

## 8. Case Study: Rona

**Title:** Rona — Acne Tracker Buddy

**Context:** Collaborative iOS project with a team of ten. User personally implemented the Skincare Routine feature within approximately five working days.

**Individual contributions:**
- Built skincare routine/product-management UI with SwiftUI.
- Implemented text recognition for ingredient labels with Apple's Vision framework.
- Implemented matching logic for extracted ingredients.
- Collected and transformed skincare ingredient data from the European Commission's CosIng database into JSON.
- Validated OCR and matching with real skincare labels.

**Tech:** Swift, SwiftUI, Vision, JSON.

**Sections:** Overview; Problem and Goal; My Role; Feature Flow (label → OCR → ingredient matching → product management); Data Preparation; Implementation Highlights; Outcome; What I Learned; Gallery.

**Accuracy rules:** Do not attribute the team's acne detection model to the user; do not invent accuracy rates or bug fixes.

## 9. Visual Direction
- Minimal, editorial, polished, and developer-focused
- Light theme as default; optional dark mode only if time allows
- Restrained neutral palette with one accent color
- Readable typography, strong spacing, subtle borders
- Mobile-first layout; no heavy animations or decorative 3D
- Project visuals should be genuine screenshots, diagrams, or explicitly labeled placeholders

## 10. Functional Requirements
- Responsive navigation and layout
- Semantic headings and landmarks
- Accessible links, visible keyboard focus, meaningful alt text
- Internal links between home and case studies
- Working external GitHub and LinkedIn links
- Downloadable resume when supplied
- Open Graph title/description/image (image optional until supplied)
- SEO metadata, favicon, sitemap if simple to configure
- No contact form in v1; use an email link

## 11. Content and Asset Checklist
- [ ] Confirm preferred email address and correct mailto link
- [ ] Add final approved CV as `public/resume.pdf`
- [ ] Supply real screenshots of Lana and Rona (mobile aspect ratio preferred)
- [ ] Supply public repositories or demos if available; omit buttons when unavailable
- [ ] Review all descriptions for accurate personal ownership
- [ ] Optional: add profile photo only if desired

## 12. Suggested Project Structure

```text
portfolio/
├── public/
│   ├── resume.pdf
│   └── images/
│       ├── lana/       # real screenshots when available
│       └── rona/       # real screenshots when available
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── ProjectCard.astro
│   │   └── SectionHeading.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── projects/
│   │       ├── lana.astro
│   │       └── rona.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── specs.md
```

## 13. GitHub Pages Deployment
- Create a GitHub repository for the portfolio.
- Use Astro's GitHub Pages deployment instructions and a GitHub Actions workflow.
- Set the correct `site` and `base` values for the chosen repository URL. A project site (`username.github.io/repository`) needs a base path; a user site (`username.github.io`) generally does not.
- Verify internal navigation, assets, and resume links after deployment.

## 14. Out of Scope for v1
- Blog, CMS, backend, database, authentication
- Animations requiring substantial implementation time
- Detailed case studies for every Academy project
- Unverified performance statistics, fake testimonials, fabricated screenshots

## 15. Build Sequence
1. Initialize Astro and Tailwind; configure GitHub Pages base path.
2. Build the shared layout, typography, header, and footer.
3. Build the homepage with project cards and contact links.
4. Build Lana and Rona case-study templates and content.
5. Add real images and approved resume.
6. Check mobile layout, keyboard access, link integrity, and metadata.
7. Deploy to GitHub Pages and smoke-test live URLs.

## 16. Definition of Done
- Home and both case studies work on desktop and mobile.
- All displayed achievements are factual and correctly attributed.
- Resume and contact links work.
- Site builds without errors and deploys successfully to GitHub Pages.
- No placeholder text is presented as final content without a visible label.
