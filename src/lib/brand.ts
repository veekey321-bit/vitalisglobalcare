// @polsia:user-owned — brand identity. Edit freely. `site.ts` re-exports
// siteName/siteDescription; `manifest.ts` + `opengraph-image.tsx` read `brandVisual`.

export const siteName = 'VITALIS GLOBAL CARE';
export const siteDescription =
  "Connecting Global Nursing Talent with Germany's Healthcare Future. A coordinated pathway for internationally trained nurses and German healthcare employers.";

// PWA + social-share colors. HEX only (CSS variables aren't readable here) — set
// them to match the theme you define in src/app/brand-theme.css. The starter
// values are achromatic placeholders, not a palette.
export const brandVisual = {
  /** PWA home-screen label (manifest short_name), 12 chars max; '' uses siteName. */
  shortName: '',
  /** PWA browser-UI / status-bar color — usually your background or primary. */
  themeColor: '#102C45',
  /** PWA splash + install background. */
  backgroundColor: '#F5F7F7',
  /**
   * PWA install icons for the web manifest; [] keeps src/app/icon.svg. Put the
   * PNGs in public/ and list them, e.g.
   * { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
   * { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
   * { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }.
   */
  icons: [],
  /** Social-share (OG/Twitter) image. */
  og: {
    background: '#102C45',
    foreground: '#ffffff',
    /** Second line under the site name; '' hides it. */
    tagline: "Connecting Global Nursing Talent with Germany's Healthcare Future.",
    /** Optional https PNG/JPEG background photo; '' keeps the plain-color card. */
    image: '',
  },
} as const;
