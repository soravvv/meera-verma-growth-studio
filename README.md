# Meera Verma Growth Studio — Landing Page

A responsive single-page React application that replaces the studio's legacy
marketing page. It is built from the supplied 1440px desktop and 390px mobile
designs and includes a client-side-only interest registration form.

- **Live preview:** https://meera-verma-growth-studio.vercel.app
- **Stack:** React 18 (function components + hooks) · Vite 5 · CSS Modules
- **Quality:** ESLint with the Airbnb React/JSX config · Vitest + Testing Library
- **Runtime dependencies:** `react`, `react-dom`, `prop-types`, `@fontsource/lato`
  (self-hosted Lato, so the page makes no third-party font requests)

---

## Getting started

Requires **Node.js 18+** (`.nvmrc` pins 20).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script              | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                        |
| `npm run build`     | Production build into `dist/`                             |
| `npm run preview`   | Serve the production build locally                        |
| `npm run lint`      | ESLint (Airbnb rules), fails on any warning               |
| `npm run lint:fix`  | Auto-fix lint issues where possible                       |
| `npm test`          | Run all unit and component tests once                     |
| `npm run test:watch`| Tests in watch mode                                       |
| `npm run check`     | Lint + tests + build: run this before every commit        |

No environment variables, API keys or backend are needed.

---

## Project structure

```
src/
├── main.jsx                      Entry: mounts <App/>, loads fonts and global CSS
├── app/
│   └── App.jsx                   Layout shell: skip link, Header, <main>, Footer
├── components/
│   ├── layout/                   Global shell (appears on every page)
│   │   ├── Header/               Logo + nav + accessible mobile menu  (+ tests)
│   │   └── Footer/               Brand line + Privacy/Contact panels   (+ tests)
│   ├── sections/                 One folder per page section
│   │   ├── Hero/                 <h1>, CTA, optimised WebP artwork
│   │   ├── Services/             Feature grid: Services.jsx + ServiceCard.jsx
│   │   ├── ProcessSteps/         "How it works" numbered steps (<ol>)
│   │   └── RegistrationForm/     Form UI + FormField.jsx                (+ tests)
│   └── ui/
│       └── SectionHeading/       Shared eyebrow + <h2> block
├── features/
│   └── registration/             Form logic, independent of the UI
│       ├── validation.js         Pure validation rules              (+ tests)
│       └── useRegistrationForm.js  State, submit flow, focus handling
├── content/
│   └── siteContent.js            ALL page copy, links, programs, ids
├── styles/
│   ├── tokens.css                Design tokens: colours, type, spacing, radii
│   ├── global.css                Element defaults, focus ring, reduced motion
│   ├── layout.module.css         Shared .container / .section / .threeColumnList
│   └── buttons.module.css        Shared .primary button
├── assets/                       Supplied logo, hero WebP and service icons
└── test/setup.js                 Test environment setup
docs/
├── ACCEPTANCE_TEST_LOG.csv       Completed QA log (genuine results)
└── screenshots/                  Evidence referenced by the QA log
```

### Design decisions

- **Each component has its own folder** containing its `.jsx`, its
  `.module.css` and, where it has behaviour, its `.test.jsx`. Nothing is
  monolithic, and every file has a single job.
- **Content is data.** All wording lives in `src/content/siteContent.js`, so a
  copy change never touches JSX. Section ids are defined once there and used by
  both the navigation and the sections, so links can't drift out of sync.
- **Logic is separated from markup.** `features/registration/validation.js` is
  pure and unit-tested, `useRegistrationForm` holds the React state, and
  `RegistrationForm.jsx` only renders.
- **Styling is token-driven and DRY.** Components use CSS variables from
  `tokens.css` and `composes:` shared classes instead of repeating values.
  Layout uses Flexbox and Grid only, with no inline layout styles.

---

## Responsive breakpoints

Styles are **mobile-first**: base rules target phones, and `min-width` media
queries add layout as space grows.

| Range         | Layout                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------- |
| 320 – 767px   | 72px header with menu button; all sections single-column; 16px side padding (brand guide)          |
| 768 – 1023px  | 104px header with inline nav; services and steps in 3 columns; 32px side padding                   |
| 1024px and up | Two-column hero (copy + artwork); form fields with labels beside inputs, consent and submit at right |

Content is centred at a **1290px** maximum width. The H1 scales fluidly from
35px to 56px with `clamp()`, as the brand guide specifies. Verified at 320, 390,
768, 1024 and 1440px with no horizontal overflow; see the QA log.

---

## Registration form behaviour

Fields: **Full name**, **Email address**, **Program** (Career Clarity / Career
Growth / Business Foundations) and a **consent** checkbox. All inputs are
controlled React state.

| Rule        | Check                                                                                   |
| ----------- | --------------------------------------------------------------------------------------- |
| Full name   | Required; at least 2 characters after trimming spaces                                   |
| Email       | Required; must look like `name@domain.tld` (a format check only, not deliverability)    |
| Program     | Must be one of the three listed programs                                                |
| Consent     | Must be ticked                                                                          |

- Messages appear under each field on submit, then update live as fields are fixed.
- Each message is linked to its field (`aria-invalid` + `aria-describedby`), and
  focus moves to the first invalid field, with its label scrolled into view.
- **No data leaves the browser.** There is no network request, storage or
  mailing-list subscription. A valid submit shows an on-page confirmation
  (focused and announced as a status), and all personal fields are cleared from
  state immediately; only the chosen program is kept for the message.
  `RegistrationForm.test.jsx` asserts that `fetch` is never called.

---

## Accessibility

- Landmarks: `header`, `nav` (primary and footer), `main`, `section` (each
  labelled by its heading) and `footer`; one `h1`, then `h2`/`h3` in order.
- "Skip to main content" link as the first tab stop.
- Mobile menu: a real `<button>` with `aria-expanded`/`aria-controls`. It closes
  on Escape (focus returns to the button), on link selection, and when the
  window widens to the inline layout.
- Visible focus ring on every interactive element (apricot on the dark footer).
- Descriptive hero `alt` text; decorative icons use `alt=""`.
- Respects `prefers-reduced-motion`.

---

## Assets and performance

| Asset                            | Notes                                                          |
| -------------------------------- | -------------------------------------------------------------- |
| `assets/hero_illustration.webp`  | Supplied optimised WebP, 11.8 KB, explicit size (no layout shift) |
| `assets/logo.svg`, `assets/icons/*.svg` | Supplied vectors, under 1 KB each; Vite inlines them      |
| Lato 400/700 (`@fontsource/lato`) | Self-hosted WOFF2; browsers fetch only the subsets they need  |

Production build: JS about 52 KB gzip, CSS about 11 KB gzip (mostly font-face rules).

---

## Deployment

Deployed on Vercel (framework preset **Vite**: build `npm run build`, output
`dist`). Netlify works the same way. No environment variables are required.

## Live-environment limitations

- The registration form is intentionally local-only (brief requirement). The
  hosted site never sends or stores submissions.
- Privacy and Contact open local information panels. No live contact details or
  URLs were supplied, so none were invented.
