# Creative Producer Portfolio (Next.js)

Minimal dark portfolio starter for a Creative Producer focused on motion design, compositing, and concept development.

## What is included

- Next.js + React + TypeScript structure
- Responsive dark-first design system (prepared for future light theme)
- Fixed top navigation
- Pages:
  - Home
  - About
  - Cases (overview)
  - Case template pages (Greenwich, DOM, Flowwow, Avito Tech, VK Tech, Yandex)
  - R&D
  - Contact
- Reusable components and placeholder data

## 1) Install dependencies

```bash
npm install
```

## 2) Run local development server

```bash
npm run dev
```

Then open: `http://localhost:3000`

## 3) Build for production

```bash
npm run build
npm run start
```

## Where to edit content

- Site-wide layout and nav:
  - `app/layout.tsx`
  - `components/Navigation.tsx`
- Main styles / design tokens:
  - `app/globals.css`
- Homepage copy:
  - `app/page.tsx`
- About page copy:
  - `app/about/page.tsx`
- Cases data (titles, roles, challenge, solution, credits):
  - `data/cases.ts`
- Case page template:
  - `app/cases/[slug]/page.tsx`
- R&D placeholders:
  - `app/rd/page.tsx`
- Contact details:
  - `app/contact/page.tsx`

## Replace placeholders checklist

1. Replace placeholder media blocks (`replace ...`) with real stills or embeds.
2. Update contact info on `app/contact/page.tsx`.
3. Replace all bracketed notes like `[Replace with ...]` with your final text.
4. Update credits and process details in `data/cases.ts`.

## Notes on theming

Dark theme is default and controlled via CSS variables in `app/globals.css`.
To add a light theme later, you can introduce a `[data-theme="light"]` variable override block and a theme toggle in navigation.
