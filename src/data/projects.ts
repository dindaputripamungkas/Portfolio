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
    summary: 'Tailors choose a shirt design, enter body measurements, and get a sewing pattern they can plan on batik fabric. Selected as 1 of 3 projects from 100+ applications for the Indonesia Graduation Showcase 2026.',
    contribution: 'Project Manager for a 5-member team over about 2 months, and iOS developer. We tested with 6 tailors and changed the pattern algorithm based on their feedback.',
    stack: ['Project management', 'Usability testing', 'SwiftUI', 'iPadOS'],
  },
  {
    slug: 'lana',
    name: 'Lana',
    eyebrow: 'Cycling route planning app',
    summary: 'A cyclist enters a target distance, chooses from ranked route options, and follows the route turn by turn.',
    contribution: 'Built route generation, option ranking, and the SwiftUI planning screens with one teammate in about 15 working days.',
    stack: ['Swift', 'SwiftUI', 'MapKit', 'MVVM'],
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
