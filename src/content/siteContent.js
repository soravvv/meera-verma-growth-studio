/**
 * All approved page copy (INPUT_FILES/CONTENT_AND_DESIGN.md).
 *
 * Components render from this module, so wording changes never touch JSX.
 */

/** In-page anchor ids. Navigation links and section ids both use these. */
export const SECTION_IDS = Object.freeze({
  home: 'home',
  main: 'main-content',
  services: 'services',
  process: 'process',
  register: 'register',
  footerInfo: 'footer-info',
});

const toHref = (id) => `#${id}`;

export const BRAND = Object.freeze({
  name: 'Meera Verma Growth Studio',
  primary: 'Meera Verma',
  secondary: 'Growth Studio',
  copyrightYear: 2026,
});

export const NAV_LINKS = Object.freeze([
  { label: 'Home', href: toHref(SECTION_IDS.home) },
  { label: 'Services', href: toHref(SECTION_IDS.services) },
  { label: 'How it works', href: toHref(SECTION_IDS.process) },
]);

export const NAV_CTA = Object.freeze({ label: 'Join now', href: toHref(SECTION_IDS.register) });

export const HERO = Object.freeze({
  eyebrow: 'Career & business growth',
  /** Rendered one sentence per line, as in the design references. */
  headlineLines: ['Build confidence.', 'Move forward.'],
  paragraph:
    'Practical coaching and focused tools for professionals ready for their next chapter.',
  cta: { label: 'Explore programs', href: toHref(SECTION_IDS.services) },
  imageAlt: 'Illustration of a growth-planning dashboard showing progress and guidance.',
});

export const SERVICES = Object.freeze({
  eyebrow: 'What you will gain',
  heading: 'Support that moves you',
  items: [
    { id: 'clarity', title: 'Clarity', description: 'Define your next steps with a clear plan.' },
    { id: 'guidance', title: 'Guidance', description: 'Build skills with focused expert support.' },
    { id: 'momentum', title: 'Momentum', description: 'Track progress and keep moving forward.' },
  ],
});

export const PROCESS = Object.freeze({
  eyebrow: 'How it works',
  heading: 'Three steps to get started',
  steps: ['Choose the right program', 'Share your goals', 'Get your next-step plan'],
});

/** Programs offered in the form. Validation accepts only these values. */
export const PROGRAMS = Object.freeze(['Career Clarity', 'Career Growth', 'Business Foundations']);

export const REGISTRATION = Object.freeze({
  eyebrow: 'Register your interest',
  heading: 'Take the first step today',
  description: 'Join the interest list and get an on-screen confirmation.',
  labels: {
    fullName: 'Full name',
    email: 'Email address',
    program: 'Program',
    consent: 'I consent to being contacted',
  },
  placeholders: {
    fullName: 'Your full name',
    email: 'you@example.com',
    program: 'Choose a program',
  },
  submitLabel: 'Submit interest',
  successTitle: 'Thank you, your interest is noted.',
  /** @param {string} program */
  successMessage: (program) => `You chose ${program}. This confirmation is shown on this page only: your details were not sent, stored or added to any mailing list.`,
  resetLabel: 'Register another person',
});

export const FOOTER = Object.freeze({
  panels: [
    {
      id: 'privacy',
      label: 'Privacy',
      body: 'Your details stay on your device. The interest form only checks your entries in this browser; nothing is sent, saved or added to a mailing list.',
    },
    {
      id: 'contact',
      label: 'Contact',
      body: 'Contact details for Meera Verma Growth Studio will be published here at launch. In the meantime, use the interest form above to see the next steps.',
    },
  ],
});
