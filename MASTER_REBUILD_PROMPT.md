# Abu Eyad Website — Master Rebuild Prompt

You are rebuilding the Abu Eyad architectural facade renovation website from the ground up. The existing codebase is at `/Users/yusufg/Desktop/|/anyeyed`. It is a React + Vite + Tailwind CSS v4 project with Framer Motion, React Router, and Lenis smooth scrolling. The site is bilingual (Arabic default, English toggle) targeting Saudi Arabian homeowners.

The current site has 47 documented bugs across 3 pages. Rather than patching, you are doing a structured rebuild that preserves all existing content and business logic while fixing every issue and elevating the design, performance, and mobile experience to a professional production standard.

---

## PHASE 1: Project Cleanup & Infrastructure

### 1.1 Delete Dead Weight
- Delete the entire `temp-app/` directory — it is an unrelated Vite scaffold with React 19
- Delete `public/screen.png` — unused, 536KB dead file
- Fix `.gitignore` — the current file has corrupted entries with spaces between every character. Replace with a proper `.gitignore` for a Vite + React project (ignore `node_modules/`, `dist/`, `.env`, `.env.local`)

### 1.2 Environment Variables
- Create `.env` file with:
  ```
  VITE_EMAILJS_SERVICE_ID=service_6km47mi
  VITE_EMAILJS_TEMPLATE_ID=template_hvpl1zv
  VITE_EMAILJS_PUBLIC_KEY=VFdN5VkYQQomW3Fjx
  ```
- Update `abuayad.jsx` contact form to read from `import.meta.env.VITE_EMAILJS_*`
- Add `.env` and `.env.local` to `.gitignore`

### 1.3 Fix index.html
- Change `<html lang="en">` to `<html lang="ar" dir="rtl">` (Arabic is the default)
- Add Arabic fonts to the Google Fonts link — append `&family=Cairo:wght@400;600;700;900&family=Tajawal:wght@400;500;700` to the existing fonts URL
- Add a favicon: `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` — create a simple golden geometric favicon SVG in `/public/favicon.svg`
- Add basic meta tags: `<meta name="description">`, `<meta name="theme-color" content="#0e0e0e">`

### 1.4 Package Dependencies
- Run `npm install` to ensure all dependencies resolve
- Verify `@studio-freight/react-lenis`, `framer-motion`, `react-router-dom`, `@emailjs/browser`, `lucide-react` are all present
- Remove `lucide-react` from `package.json` if it is not used anywhere (check first)

---

## PHASE 2: Shared Architecture — The Unified Design System

This is the most important phase. The current site has 3 pages with completely different navbars, no shared footer, duplicated components, and inconsistent styling. You must create a centralized, unified component architecture.

### 2.1 Shared Layout Component — `src/components/Layout.jsx`

Create a `Layout` component that wraps ALL pages. This component provides:
- The unified navbar (same on every page)
- The unified footer (same on every page)
- A single `<ReactLenis root>` instance (remove from individual pages)
- The custom cursor (one instance, not duplicated per page)
- A scroll progress bar

```
<Layout>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/process" element={<Process />} />
    <Route path="/visionaries" element={<Visionaries />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</Layout>
```

### 2.2 Unified Navbar — `src/components/Navbar.jsx`

Create ONE navbar used on ALL pages. Requirements:

**Desktop (md+):**
- Fixed position, `bg-[#111]/90 backdrop-blur-md`, border-b, scroll progress bar at bottom
- Left: brand logo "Abu Eyad" + "Modernization" (uses translation system for subtitle)
- Right: nav links for Projects (home), Process, Visionaries, Contact (scrolls to contact on home)
- Active link gets golden underline + golden text; inactive links are neutral-400
- Language toggle button (AR/EN)
- CTA button "Consultation" that scrolls to contact section

**Mobile (below md):**
- Fixed position, same background blur
- Left: brand logo
- Right: language toggle + hamburger icon button
- Hamburger opens a full-screen overlay menu with all nav links, large touch targets (min 48px), smooth enter/exit animation
- Menu closes on link click or overlay tap

**Active state logic:**
- Use `useLocation()` from React Router to determine which link is active
- Home = `/`, Process = `/process`, Visionaries = `/visionaries`
- Contact link always scrolls to `#contact` on home page (handle cross-page scroll — see Phase 3)

**Do NOT use `mix-blend-difference`** — it causes invisible text on certain backgrounds. Use the fixed dark background approach consistently.

### 2.3 Unified Footer — `src/components/Footer.jsx`

Create ONE footer used on ALL pages. Content from the current home page footer, but fully wired to the translation system:
- Brand name + translated description
- Navigation links (all functional — link to actual pages/sections)
- Location info (translated)
- Social media links — use proper SVG brand icons for Instagram, LinkedIn, Behance (not Material Symbols generic icons). Leave `href="#"` as placeholder but add `aria-label` attributes.
- Dynamic copyright year: `new Date().getFullYear()`
- WhatsApp link in footer too
- All text must use `{text.footer_*}` translation keys

### 2.4 Shared Utility Components — `src/components/`

Extract duplicated components into shared files:

**`src/components/MagneticButton.jsx`**
- Single implementation used everywhere
- Accepts `lang` prop for Arabic font styling
- Use a single shared mousemove listener pattern (one global listener, not one per button instance)
- Add `aria-label` prop support

**`src/components/AnimatedCounter.jsx`**
- Single implementation
- Respects `prefers-reduced-motion` — if enabled, just show the final number immediately

**`src/components/Stars.jsx`**
- Single implementation used by Process and Visionaries
- Reduce from 150 to 60 stars for performance
- Use CSS animations instead of Framer Motion for infinite particle animations (much lighter on CPU/GPU)
- Respect `prefers-reduced-motion` — if enabled, render static dots with no animation

**`src/components/Particles.jsx`**
- Reduce from 40 to 15 particles
- Use CSS animations instead of Framer Motion
- Respect `prefers-reduced-motion`

### 2.5 Custom Cursor — `src/components/CustomCursor.jsx`

- Single implementation, rendered once in Layout
- Only render on devices that have a fine pointer: use `window.matchMedia('(pointer: fine)')` check
- Never apply `cursor-none` on touch devices or small screens
- Apply `cursor-none` only to the Layout container and only when the custom cursor is active
- Expand on hover over buttons/links (existing behavior)
- Use `will-change: transform` for GPU acceleration

### 2.6 404 Page — `src/pages/NotFound.jsx`

Create a simple, styled 404 page matching the site aesthetic:
- Dark background, golden accent
- "404" large heading, translated message
- Link back to home

---

## PHASE 3: Language & RTL System Overhaul

### 3.1 LanguageContext.jsx Upgrade

The context must manage:
- `lang` state (default `'ar'`)
- `setLang` function
- `useEffect` that updates `document.documentElement.lang` and `document.documentElement.dir` whenever language changes:
  ```js
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  ```
- Remove the wrapping `<div style={{ fontFamily: ... }}>` from the provider — font family should be handled by CSS, not a wrapper div

### 3.2 CSS-Level RTL Support in index.css

Add to the body/root styles:
```css
html[dir="rtl"] body {
  font-family: 'Cairo', 'Tajawal', system-ui, sans-serif;
}
html[dir="ltr"] body {
  font-family: 'Manrope', 'Inter', system-ui, sans-serif;
}
```

This eliminates the need for inline `style={{ fontFamily: lang === 'ar' ? ... }}` on every single element. Remove ALL inline fontFamily overrides from JSX throughout the entire codebase. Let CSS handle it globally.

### 3.3 Wire ALL Strings to Translation System

Go through every single JSX file and replace every hardcoded string with the corresponding `{text.*}` key. The translation keys ALREADY EXIST in `translations.js` for almost everything. Here is the mapping:

**abuayad.jsx (Home Page) — strings that must be wired:**

| Current Hardcoded | Replace With |
|---|---|
| `"ABU EYAD"` (loading screen) | Keep as brand — acceptable in English |
| `"SECURED PROJECTS"` | Create new key `hero_stat_projects` |
| `"AWARDS WON"` | Create new key `hero_stat_awards` |
| `"THE METAMORPHOSIS"` | `{text.metamorphosis_title}` |
| `"طريقة عملنا"` (process label) | `{text.timeline_subtitle}` |
| 4 inline Arabic step objects | Use `{text.step1_short}`, `{text.step1_short_desc}` through `step4_*` |
| Stats banner labels | Create new keys: `stat_value_increase`, `stat_avg_time`, `stat_projects_done`, `stat_satisfaction` in both languages |
| `"Value Proposition"` | `{text.why_us_label}` |
| `"لماذا أبو إياد؟"` | `{text.why_us_title}` |
| 3 inline Arabic card objects | Use `{text.why1_title}`, `{text.why1_desc}` through `why3_*` — BUT note the current translations.js has different content than the hardcoded cards. The hardcoded ones are better ("لا دفع مسبق", "ضمان 5 سنوات", "تصميم حصري"). Update translations.js to match the hardcoded content. |
| `"Portfolio"` | `{text.portfolio_label}` |
| `"Reveal Series"` | `{text.portfolio_title}` |
| Project card titles/locations | Create new translation keys for each project |
| `"Feedback"` | `{text.testimonials_label}` |
| `"WHAT CLIENTS SAY"` | `{text.testimonials_title}` |
| 3 hardcoded testimonial blocks | Use `{text.testimonial1}`, `{text.testimonial2}`, `{text.testimonial3}` — create corresponding name/location keys |
| `"Our Team"` | `{text.visionaries_label}` |
| `"The Visionaries"` | `{text.visionaries_title}` |
| Team card content | Use `{text.vis_founder_name}`, `{text.founder_role}`, `{text.vis_founder_quote}`, `{text.engineer_role}` and create new keys for engineer bio |
| Contact section all labels | Use `{text.contact_label}`, `{text.contact_title}`, `{text.contact_name}`, `{text.contact_phone}`, etc. |
| Form select options | Create keys: `option_villa`, `option_building`, `option_commercial` |
| Submit button/status text | Use `{text.contact_submit}`, `{text.contact_success}`, `{text.contact_error}` — create `contact_sending` key |
| Footer everything | Use `{text.footer_desc}`, `{text.footer_nav}`, `{text.footer_location}`, `{text.footer_copyright}` |

**Process.jsx:**
- Line 122: `"Modernization"` — create a key or keep as brand name
- Remove all hardcoded `direction: 'rtl'` — let the global `dir` attribute handle it
- This page is otherwise well-wired. Verify every `{text.*}` reference still works.

**Visionaries.jsx:**
- Line 349: Remove the dual hardcoded "THE FOUNDER" / "المؤسس" — use `{text.vis_founder_label}`
- Lines 431-432: Replace inline ternary with translation keys
- This page is otherwise mostly well-wired.

### 3.4 Remove ALL Hardcoded `direction: 'rtl'` and `dir="rtl"` from JSX

Since the global `<html dir="rtl/ltr">` handles document direction, remove every instance of:
- `style={{ direction: 'rtl' }}`
- `style={{ direction: 'ltr' }}`
- `dir="rtl"` / `dir="ltr"`

The ONLY exception: elements that must always be LTR regardless of language (phone numbers, numerical values). For those, use `dir="ltr"` specifically on that element.

### 3.5 Remove ALL Inline `fontFamily` Overrides

Since CSS now handles Arabic vs Latin fonts at the root level, remove every instance of:
```
style={{ fontFamily: lang === 'ar' ? "'Cairo', 'Tajawal', system-ui, sans-serif" : "system-ui, sans-serif" }}
```
and
```
style={{ fontFamily: "system-ui, sans-serif" }}
```

This appears 30+ times across the codebase. Delete them all.

---

## PHASE 4: Navigation & Routing Fixes

### 4.1 Hash Scroll Navigation

Install `react-router-hash-link` or implement a custom solution:

```js
// src/hooks/useHashScroll.js
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useHashScroll() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [hash]);
}
```

Use this hook in the Layout component. Then ensure:
- The contact section has `id="contact"`
- The portfolio section has `id="projects"`

Replace all `navigate('/#contact')` with `navigate('/?scroll=contact')` or use `<Link to="/#contact">` and let the hook handle it.

### 4.2 Fix Nav Links

Replace `<a onClick={navigate(...)}>` tags in the navbar with proper `<Link to="/process">` components from React Router. This restores:
- Right-click "open in new tab"
- Ctrl+Click behavior
- Keyboard accessibility
- Status bar URL preview

### 4.3 ScrollToTop Behavior

Keep `ScrollToTop` but modify it to NOT scroll to top when the URL contains a hash:
```js
useEffect(() => {
  if (!location.hash) {
    window.scrollTo(0, 0);
  }
}, [pathname]);
```

---

## PHASE 5: Contact Form Fix

### 5.1 Fix Form Submission

The form must work both on Enter press and button click:

```jsx
<form onSubmit={handleSubmit}>
  {/* ... fields ... */}
  <button type="submit" disabled={isSending}>
    {isSending ? text.contact_sending : text.contact_submit}
  </button>
</form>
```

Remove the separate `onClick={handleSubmit}` from the button. The form's `onSubmit` handles everything.

### 5.2 Form Reset

Change the default `projectType` to use the translation key:
```js
const defaultProjectType = lang === 'ar' ? 'فيلا' : 'Villa';
```

Or better: use a value-based system where the `<option value="villa">` is language-neutral and only the display label is translated.

---

## PHASE 6: Performance Optimization

### 6.1 Image Optimization

**Critical — the public images total ~6.8MB:**

- Convert `fronpic.jpg` (1.3MB), `newhouse.jpg` (2.7MB), `oldhouse.jpg` (2.2MB) to WebP format using:
  ```bash
  npx sharp-cli --input public/fronpic.jpg --output public/fronpic.webp --quality 80
  ```
  Or use an online converter. Target: each image under 200KB.
- Add `loading="lazy"` to ALL `<img>` tags except the hero image (above the fold)
- Add `width` and `height` attributes to all images to prevent CLS (Cumulative Layout Shift)
- For the hero image, add `fetchpriority="high"` for LCP optimization

### 6.2 External Image Downloads

Download all `lh3.googleusercontent.com/aida-public/` images to `public/images/` as local WebP files. These external URLs:
- May expire without warning
- Reveal AI-generated origins
- Add DNS lookup latency
- Cannot be optimized

Name them descriptively: `project-01.webp`, `project-02.webp`, `founder.webp`, `engineer.webp`, etc.

### 6.3 Animation Performance

- Replace ALL Framer Motion infinite animations (Stars, Particles) with pure CSS `@keyframes` animations. CSS animations run on the compositor thread; Framer Motion runs in JS main thread.
- Reduce star count from 150 to 60
- Reduce particle count from 40 to 15
- Add `will-change: transform` to animated elements
- Wrap heavy animation sections in `React.memo`
- Remove the fake 2-second loading screen entirely — delete the `isLoading` state, the `setTimeout`, and the loading overlay JSX

### 6.4 Prefers Reduced Motion

Add a global CSS rule:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Also create a hook:
```js
export function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setPrefersReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);
  return prefersReduced;
}
```

Use this in components to skip Framer Motion animations when reduced motion is preferred.

### 6.5 Code Splitting

Add lazy loading for route-level components:
```js
const Home = React.lazy(() => import('./pages/Home'));
const Process = React.lazy(() => import('./pages/Process'));
const Visionaries = React.lazy(() => import('./pages/Visionaries'));
```

Wrap routes in `<Suspense fallback={<PageLoader />}>` with a minimal, fast loading indicator (a simple golden line animation, not a 2-second blocker).

---

## PHASE 7: Mobile Optimization

### 7.1 Touch-First Design Principles

- All interactive elements must be minimum 48x48px touch target (WCAG 2.5.8)
- Add adequate spacing between touch targets (minimum 8px gap)
- Remove `cursor-none` from mobile entirely — only apply via `@media (pointer: fine)`
- The before/after slider must work on touch: use `onTouchMove` alongside `onPointerMove`

### 7.2 Mobile Hamburger Menu (detailed spec)

```
State: closed (default)
  - Show: brand logo (left), language toggle (right), hamburger icon (far right)
  - Hamburger: 3-line icon, 48x48px touch target

State: open
  - Full-screen overlay, bg-black/95, backdrop-blur
  - Animated entrance: slide from right, 300ms ease-out
  - Nav links: large text (text-2xl), centered, stacked vertically
  - Each link: full-width tap area, 60px height minimum
  - Active link: golden text + left border accent
  - Close button: X icon, top-right, 48x48px
  - Close on: X click, link click, overlay click, Escape key
  - Animated exit: slide to right, 200ms ease-in
  - Body scroll locked when open (overflow: hidden on body)
```

### 7.3 Mobile-Specific Layout Fixes

- Hero section: stack text content vertically, reduce heading size to `text-3xl`, ensure CTA buttons are full-width on small screens
- Bento grid: stack to single column on mobile
- Before/After slider: reduce height from `60vh` to `40vh` on mobile, add touch instructions text ("Drag to compare")
- Stats banner: 2x2 grid on mobile instead of horizontal row
- Portfolio grid: single column on mobile with horizontal scroll option
- Team cards: full-width stack on mobile
- Contact form: full-width, larger input fields (min height 48px), larger submit button
- FAQ accordion: larger touch targets for expand/collapse buttons

### 7.4 Mobile Performance

- Disable the Stars and Particles components entirely on mobile (below md breakpoint) — they cause jank on low-end phones common in the target market
- Disable parallax scrolling on mobile (use static positioning)
- Reduce Framer Motion animation complexity on mobile: shorter durations, fewer staggered items

---

## PHASE 8: Accessibility

### 8.1 ARIA & Semantics

- Before/After slider: add `role="slider"`, `aria-label`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`, `tabIndex="0"`, keyboard handlers (left/right arrows)
- FAQ accordion: add `role="button"`, `aria-expanded`, `aria-controls` on question buttons
- All icon-only buttons: add `aria-label` (WhatsApp, social links, portfolio arrows, share, mail)
- Loading states: add `aria-live="polite"` on form status messages
- Images: ensure all `alt` text is descriptive and translated
- Mobile menu: add `aria-expanded` on hamburger, `role="dialog"` on menu overlay, focus trap inside menu

### 8.2 Focus Management

Add visible focus styles globally:
```css
:focus-visible {
  outline: 2px solid #FFCC00;
  outline-offset: 2px;
}
```

Remove all `focus:outline-none` from form fields. Replace with:
```
focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111]
```

### 8.3 Color Contrast

- Verify all text meets WCAG AA (4.5:1 for body, 3:1 for large text)
- `text-neutral-400` on `bg-[#111]` = `#a3a3a3` on `#111111` = 7.2:1 ratio (passes)
- `text-[#FFCC00]` on `bg-[#111]` = golden on dark = check this passes
- Text on photographic backgrounds (bento cards): add a solid/semi-transparent overlay to guarantee contrast

---

## PHASE 9: File Structure

Reorganize the `src/` directory:

```
src/
  components/
    Layout.jsx          (shared layout: navbar + footer + cursor + lenis)
    Navbar.jsx           (unified navbar with mobile menu)
    Footer.jsx           (unified footer)
    MagneticButton.jsx   (shared)
    AnimatedCounter.jsx  (shared)
    Stars.jsx            (shared, CSS-animated)
    Particles.jsx        (shared, CSS-animated)
    CustomCursor.jsx     (shared, pointer-fine only)
    BeforeAfterSlider.jsx (extracted, accessible)
    FaqAccordion.jsx     (extracted from Process)
    PageLoader.jsx       (minimal suspense fallback)
  pages/
    Home.jsx             (renamed from abuayad.jsx)
    Process.jsx
    Visionaries.jsx
    NotFound.jsx
  hooks/
    useHashScroll.js
    usePrefersReducedMotion.js
  context/
    LanguageContext.jsx
  translations.js
  App.jsx
  main.jsx
  index.css
```

---

## PHASE 10: Final Polish

### 10.1 Remove All dangerouslySetInnerHTML

Move all injected CSS into `index.css`:
- The `shimmer-card` animation from Visionaries
- The `hover-shimmer-border` animation from abuayad
- The `customGlimmer` keyframes from abuayad hero
- The `material-symbols-outlined` font-variation-settings

### 10.2 Fix Framer Motion `w` Bug

Replace all instances of:
```
initial={{ opacity: 0, w: 0 }}
whileInView={{ opacity: 1, w: 48 }}
```
With:
```
initial={{ opacity: 0, width: 0 }}
whileInView={{ opacity: 1, width: 48 }}
```

### 10.3 Remove Unused Code

- Delete unused `React` imports from all files (JSX transform handles this)
- Delete `horizontalRef`, `horizontalScroll`, `xScroll` dead code from Visionaries.jsx
- Delete `screen.png` from public folder

### 10.4 Error Boundary

Add a root Error Boundary in `App.jsx` that catches runtime errors and shows a styled error page instead of a white screen crash.

### 10.5 Unified Color Tokens

Consolidate the 10+ shades of near-black into a deliberate token system in `index.css`:
```css
@theme {
  --color-bg-base: #0e0e0e;
  --color-bg-surface: #111111;
  --color-bg-elevated: #1a1a1a;
  --color-bg-overlay: #222222;
}
```

Use these tokens instead of ad-hoc hex values throughout the codebase.

---

## IMPORTANT CONSTRAINTS

1. **Preserve ALL existing content** — do not remove any business content, testimonials, portfolio items, or features. Only fix, rewire, and improve.
2. **Preserve the visual identity** — dark luxury aesthetic, golden (#FFCC00) accent color, architectural photography. Do not change the brand direction.
3. **Keep the tech stack** — React 18, Vite, Tailwind CSS v4, Framer Motion, React Router, Lenis. Do not add unnecessary new dependencies.
4. **Arabic-first** — Arabic is the default language. Every new string must have both Arabic and English translations.
5. **Test on mobile** — after each phase, verify the mobile experience works. The Saudi market is heavily mobile-first.
6. **Do not add placeholder content** — if something needs a real phone number or social link, leave the existing placeholder but add a `{/* TODO: Replace with real data */}` comment.
7. **Work phase by phase** — complete each phase fully before moving to the next. Mark each phase complete as you go.

---

## Success Criteria

When the rebuild is complete:
- [ ] Every page shares the same navbar and footer
- [ ] Mobile hamburger menu works on all pages
- [ ] Language toggle switches ALL visible text (zero hardcoded strings)
- [ ] `<html lang>` and `<html dir>` update dynamically
- [ ] Arabic fonts (Cairo + Tajawal) load and render correctly
- [ ] Contact form submits on Enter and on button click
- [ ] CTA buttons on Process/Visionaries scroll to contact section on Home
- [ ] All navigation links work (no dead `href="#"` or missing `onClick`)
- [ ] No `cursor-none` on mobile/touch devices
- [ ] Images are WebP, lazy-loaded, under 200KB each
- [ ] No fake loading screen
- [ ] Stars/Particles use CSS animations, not JS
- [ ] `prefers-reduced-motion` is respected
- [ ] 404 page exists
- [ ] Before/After slider is keyboard accessible
- [ ] All interactive elements have focus-visible styles
- [ ] No `dangerouslySetInnerHTML` in any component
- [ ] No duplicated components
- [ ] Zero console errors or warnings
- [ ] Lighthouse mobile score > 90 for Performance
- [ ] Total page weight under 1.5MB on initial load
