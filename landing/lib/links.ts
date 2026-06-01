// Central place for outbound links so download CTAs stay in sync.
//
// Until a signed/notarized DMG is attached to a GitHub Release, the download
// CTA points at the repo's Releases page. Once v1.0.0 is published, set
// NEXT_PUBLIC_DOWNLOAD_URL to the direct asset URL, e.g.
//   https://github.com/markksantos/Haze/releases/download/v1.0.0/Haze.dmg

export const GITHUB_REPO = "https://github.com/markksantos/Haze";

export const RELEASES_URL = `${GITHUB_REPO}/releases`;

/** Direct download link for the Mac app (DMG). Override via env at build time. */
export const DOWNLOAD_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_URL ?? `${RELEASES_URL}/latest`;

export const SUPPORT_EMAIL = "hello@markstudios.com";
