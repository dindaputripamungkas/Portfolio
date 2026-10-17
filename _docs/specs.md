# Portfolio Website — Product Specification

## 1. Product Overview

### Product Name

Personal Portfolio Website

### Purpose

Create a personal portfolio website that presents my work, projects, problem-solving process, technical capabilities, and learning journey in a clear and engaging way.

The website should communicate not only **what I built**, but also **how I think, research, design, and solve problems**.

The portfolio should feel like a professional personal website rather than a collection of project screenshots.

---

# 2. Target Audience

The primary audience is:

* Recruiters
* Hiring managers
* Software engineers
* Product/design professionals
* Potential collaborators
* Mentors and peers

The audience should be able to understand who I am, what I can do, and the quality of my work within a few minutes.

---

# 3. Primary User Goals

Visitors should be able to:

1. Quickly understand who I am.
2. Understand my technical and creative interests.
3. Browse my projects.
4. Understand the problem behind each project.
5. See my research and design process.
6. Understand my technical decisions.
7. See the final outcome/prototype.
8. Find my CV/resume.
9. Find a way to contact or connect with me.

---

# 4. My Goals

The website should help me:

* Establish a professional online presence.
* Showcase selected projects.
* Demonstrate both technical and problem-solving abilities.
* Show my design and development process.
* Demonstrate experience with Apple/iOS development.
* Present Challenge Based Learning projects as meaningful case studies.
* Make my work easy to discover and understand.
* Provide a single URL that can be shared with recruiters and collaborators.

---

# 5. Core Portfolio Principle

The portfolio should communicate:

> **What I built → Why I built it → How I approached the problem → What I learned → What I created.**

Avoid presenting projects as only:

> Project → Screenshot → Technology list

Instead, emphasize the reasoning and process behind the work.

---

# 6. MVP Scope

The first version should contain:

### Home

* Short introduction
* Personal positioning
* Selected projects
* Short skills/technology overview
* Call-to-action to explore projects
* Contact/CV links

### About

* Short personal introduction
* Background
* Interests
* Development/design philosophy
* Current learning focus

### Projects

A collection of selected projects.

Each project should have:

* Project title
* Short description
* Role
* Problem
* Context
* Process
* Key insights
* Solution
* Technical implementation
* Visuals
* Outcome
* Learnings
* Links where applicable

### Contact

* Email/contact method
* GitHub
* LinkedIn
* Other relevant links

### Resume/CV

A downloadable or viewable CV.

---

# 7. Featured Project

One of the main featured projects should be:

## Pattern Generator

A concept/application for helping garment makers translate customer requirements and body measurements into personalized garment patterns.

The case study should communicate the progression from:

```text
Problem
↓
Research
↓
Insights
↓
User Need
↓
Challenge
↓
Concept
↓
UX
↓
Technical Architecture
↓
Prototype
↓
Learnings
```

The case study should not assume that the visitor already understands garment pattern making.

Technical concepts should be explained clearly enough for a general software/product audience.

---

# 8. Project Case Study Structure

Every major project should follow a consistent case-study structure.

```text
Project Hero
    ↓
Overview
    ↓
Problem
    ↓
Context
    ↓
My Role
    ↓
Research / Discovery
    ↓
Key Insights
    ↓
Design Process
    ↓
Solution
    ↓
Technical Approach
    ↓
Prototype / Final Result
    ↓
Challenges
    ↓
Learnings
    ↓
Outcome
```

Not every project needs every section.

The content should adapt to the project rather than forcing every project into an identical format.

---

# 9. Project Cards

Project cards on the homepage/projects page should communicate:

* Project name
* One-line description
* Category
* Key technologies
* Project thumbnail
* Optional project status

Example categories:

* iOS Development
* Product Design
* UX/UI
* AI
* Research
* Challenge Based Learning

Cards should be visually simple and scannable.

---

# 10. Visual Direction

### Overall Style

The website should feel:

* Minimal
* Modern
* Professional
* Personal
* Thoughtful
* Technically credible
* Visually polished

The design should take inspiration from modern Apple product presentation without directly copying Apple's website.

### Design Principles

* Strong typography
* Clear visual hierarchy
* Generous whitespace
* High-quality imagery
* Consistent spacing
* Subtle motion
* Clear navigation
* Strong contrast
* Minimal visual clutter

The design should prioritize content over decoration.

---

# 11. Motion

Animations should support the experience rather than distract from the content.

Potential interactions:

* Subtle page transitions
* Scroll-based reveals
* Hover states
* Image transitions
* Project-card interactions
* Smooth navigation

Avoid:

* Excessive parallax
* Long animations
* Distracting effects
* Animations that make content difficult to read

The site should remain usable with reduced-motion preferences.

---

# 12. Responsive Design

The website must work well on:

* Desktop
* Laptop
* Tablet
* Mobile

The mobile experience should not simply be a scaled-down desktop layout.

Important content should remain easy to scan and interact with on small screens.

---

# 13. Navigation

The primary navigation should remain simple.

Suggested structure:

```text
Home
Projects
About
Contact
```

A CV/resume link can be included separately as a prominent action.

The navigation should clearly indicate the current page/section.

---

# 14. Content Strategy

The website should prioritize **evidence over claims**.

Instead of saying:

> "I'm a great problem solver."

Show:

* Research
* User insights
* Design iterations
* Technical decisions
* Prototypes
* Final results
* Reflections

Project descriptions should explain decisions and trade-offs.

Do not invent achievements, metrics, responsibilities, technologies, or outcomes that are not provided.

---

# 15. Technical Stack

## Initial recommendation

Use a lightweight static website.

Preferred starting stack:

```text
HTML
CSS
JavaScript
Git
GitHub
GitHub Pages
```

Use additional frameworks only when they provide a meaningful benefit.

Potential future option:

```text
React / Vite
```

if the website becomes sufficiently interactive or component-heavy.

Avoid introducing a backend unless a real requirement emerges.

---

# 16. Hosting

The initial deployment target is:

**GitHub Pages**

Expected architecture:

```text
Source Code
    ↓
GitHub Repository
    ↓
GitHub Actions
    ↓
GitHub Pages
    ↓
Portfolio Website
```

The site should be deployable through a Git-based workflow.

Potential future custom domain:

```text
yourname.com
```

---

# 17. Repository Structure

Recommended initial structure:

```text
portfolio/
│
├── _docs/
│   ├── specs.md
│   ├── content.md
│   └── test-scenarios.md
│
├── AGENTS.md
├── README.md
│
├── index.html
├── styles.css
├── script.js
│
├── projects/
│   ├── pattern-generator/
│   └── ...
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── documents/
│
└── .github/
    └── workflows/
        └── deploy.yml
```

The structure can be changed if a framework is introduced.

---

# 18. Performance Requirements

The website should:

* Load quickly.
* Optimize images.
* Avoid unnecessary JavaScript.
* Avoid unnecessary dependencies.
* Use appropriately sized assets.
* Lazy-load non-critical images where appropriate.
* Minimize layout shifts.
* Keep animations lightweight.

A portfolio should not require heavy infrastructure.

---

# 19. Accessibility

The website should follow basic accessibility best practices:

* Semantic HTML
* Keyboard navigation
* Visible focus states
* Appropriate heading hierarchy
* Alternative text for meaningful images
* Sufficient color contrast
* Accessible links/buttons
* Reduced-motion support
* Form labels where applicable

Accessibility should be considered during implementation rather than added at the end.

---

# 20. SEO and Sharing

The website should have:

* Meaningful page titles
* Meta descriptions
* Semantic HTML
* Open Graph metadata
* Appropriate favicon
* Descriptive URLs
* Descriptive image alt text

The portfolio should look good when shared through messaging/social platforms.

---

# 21. Analytics

Analytics are optional for the MVP.

Do not add analytics unless there is a clear reason to understand visitor behavior.

If analytics are introduced later:

* Respect privacy.
* Avoid collecting unnecessary personal information.
* Document the analytics solution.

---

# 22. Content Management

The first version does not require a CMS.

Project content can be stored directly in the repository.

The structure should make it easy to update projects later.

If the portfolio grows significantly, a CMS or structured content system can be evaluated.

---

# 23. Backend Requirements

### MVP

No backend.

The portfolio is fundamentally a static website.

Do not introduce:

* Database
* Authentication
* API
* Server
* Docker
* Backend service

unless a future feature explicitly requires them.

---

# 24. Contact

The portfolio should provide a simple way for visitors to contact me.

Possible approaches:

* Email link
* External contact service
* Contact form

For MVP, an email link is sufficient.

A backend-powered contact form should only be introduced if needed.

---

# 25. Testing

Create a manual acceptance scenario.

## Primary scenario

```text
1. Open the homepage.
2. Understand who I am from the hero section.
3. Scroll through the featured projects.
4. Open the Pattern Generator case study.
5. Understand the problem and context.
6. Navigate through the case study.
7. View the design/process visuals.
8. Understand the technical approach.
9. Return to the project list.
10. Open the About section.
11. Find the CV/resume.
12. Find the contact links.
13. Repeat the flow on mobile.
```

---

# 26. Acceptance Criteria

The portfolio is considered MVP-ready when:

* The homepage clearly communicates who I am.
* Visitors can discover projects easily.
* At least one project has a complete case study.
* Project visuals are presented clearly.
* The Pattern Generator project can be understood without prior context.
* The CV/resume is accessible.
* Contact/social links work.
* Navigation works on desktop and mobile.
* No broken links exist.
* Images load correctly.
* The site is responsive.
* Basic accessibility requirements are satisfied.
* The site can be deployed through GitHub Pages.
* The repository contains enough documentation for future AI-assisted development.

---

# 27. Non-Goals

The MVP should NOT attempt to become:

* A social network
* A blogging platform
* A CMS
* An interactive resume builder
* A personal analytics dashboard
* A full-stack application
* An unnecessarily complex design system

The portfolio should remain focused on presenting my work effectively.

---

# 28. Future Possibilities

These should not block the MVP:

### Content

* More project case studies
* Blog/articles
* Research notes
* CBL journey archive

### Interactivity

* Interactive project demos
* 3D/interactive prototypes
* Project filtering
* Advanced animations

### Infrastructure

* Custom domain
* CMS
* Analytics
* Automated content pipeline

### Personalization

* Dark/light mode
* Language selection
* More advanced visual storytelling

Evaluate each addition based on whether it improves the portfolio's actual goals.

---

# 29. Success Criteria

The portfolio succeeds if a visitor can answer these questions quickly:

### Who are you?

A clear personal introduction is immediately visible.

### What can you do?

The portfolio demonstrates relevant technical, design, research, and problem-solving capabilities.

### What have you built?

Projects are easy to discover.

### How do you think?

Case studies show research, reasoning, iteration, and technical decisions.

### Why should I care?

The projects demonstrate meaningful problems and thoughtful solutions.

### How can I contact you?

Contact and professional links are easy to find.

---

# 30. Guiding Principle

The portfolio should not try to prove that I know every technology.

It should demonstrate that I can:

**Understand a problem → research it → identify insights → design a solution → build it → evaluate it → learn from it.**

