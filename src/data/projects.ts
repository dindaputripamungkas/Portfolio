export type Project = {
  slug: 'wastra' | 'lana' | 'rona' | 'timero';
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
    summary: 'A cross-functional product that brings an iPadOS experience to the batik tailoring domain.',
    contribution: 'Led product planning and delivery while contributing as an iOS Developer—turning research and stakeholder feedback into priorities, requirements, and coordinated development work.',
    stack: ['Project management', 'iPadOS', 'Cross-functional delivery'],
  },
  {
    slug: 'lana',
    name: 'Lana',
    eyebrow: 'Cycling route planning app',
    summary: 'Route generation with waypoint candidates and MapKit cycling directions.',
    contribution: 'Built route generation, option ranking, and SwiftUI/MVVM planning flows with one teammate.',
    stack: ['Swift', 'SwiftUI', 'MapKit', 'MVVM'],
  },
  {
    slug: 'rona',
    name: 'Rona',
    eyebrow: 'Acne tracker buddy',
    summary: 'A collaborative iOS project that includes a skincare routine feature.',
    contribution: 'Owned the skincare routine feature: SwiftUI product management, Vision OCR, ingredient matching, and data preparation.',
    stack: ['Swift', 'SwiftUI', 'Vision', 'JSON'],
  },
  {
    slug: 'timero',
    name: 'Timero',
    eyebrow: 'Focus & productivity iOS app · 2026',
    summary: 'Customizable focus sessions that reduce distractions from selected apps and websites.',
    contribution: 'Developed SwiftUI focus-session interfaces, Screen Time blocking, and contributed to user research and UI/UX design.',
    stack: ['Swift', 'SwiftUI', 'FamilyControls', 'ManagedSettings', 'DeviceActivity'],
  },
];
