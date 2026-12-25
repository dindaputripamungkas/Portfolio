export type Project = {
  slug: 'wastra' | 'lana' | 'rona';
  name: string;
  eyebrow: string;
  summary: string;
  contribution: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: 'wastra',
    name: 'Wastra',
    eyebrow: 'iPadOS batik tailoring app',
    summary: 'Tailors choose a shirt design, enter body measurements, and get a sewing pattern they can plan on batik fabric. Available on the App Store, and selected as 1 of 3 projects from 100+ applications for the Indonesia Graduation Showcase 2026.',
    contribution: 'Project Manager for a five-person team over about 2 months. I pushed the switch from an AI model to pattern rules, and led the planning and synthesis of our research.',
    stack: ['Project management', 'User research', 'Usability testing', 'iPadOS'],
  },
  {
    slug: 'lana',
    name: 'Lana',
    eyebrow: 'Cycling route planning app',
    summary: 'A cyclist enters a target distance, chooses from ranked route options, and follows the route turn by turn.',
    contribution: 'Designed the first version and coded its views. For the second version, I built the home screen, saved routes, and route cards with one teammate.',
    stack: ['Product design', 'Swift', 'SwiftUI', 'MapKit'],
  },
  {
    slug: 'rona',
    name: 'Rona',
    eyebrow: 'Acne tracker buddy',
    summary: 'Scans the user’s face, tracks acne over time, and matches skincare ingredients to the detected acne type.',
    contribution: 'Owned the skincare routine feature in a 10-person team: product management screens, Vision text recognition, ingredient matching, and data preparation.',
    stack: ['Swift', 'SwiftUI', 'Vision', 'Data preparation'],
  },
];
