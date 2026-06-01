# Haze — Overnight Worklog

## What it is

Haze is a macOS menu-bar utility that automatically **dims your inactive
monitors** so the screen you're working on stands out. It tracks where your
focus is (cursor position, with the frontmost window as a fallback) and fades a
black overlay over every other display. It ships alongside a Next.js 14
marketing/landing page.

The codebase is a Swift Package with three targets — `HazeEngine` (pure system
logic, no SwiftUI), `HazeUI` (SwiftUI views + view model), `HazeApp` (`@main`
entry) — plus `landing/` (Next.js static export).

## Starting state

Honest starting completeness: **~70%.**

- `swift build` and `swift test` already passed (13 tests). The engine
  (display monitoring, focus tracking, dim overlays) was well-structured and
  protocol-injected for testing.
- The landing page existed and built, but `node_modules` weren't installed and
  every "Download" CTA pointed at `#` / `#pricing` (dead links).
- **Critical bug:** `HazeApp.swift` instantiated `HazeViewModel` but **never
  called `start()`** — so the app compiled and showed a menu bar item, but the
  engine never ran. It did nothing.
- Multiple advertised settings were UI-only, **not wired to the engine**:
  dim-built-in toggle, per-display enable, per-display dim level, inactivity
  timeout, launch-at-login, and the "⌘⇧D" global hotkey shown in Settings.
- **No `.app` bundle, no Info.plist, no `LSUIElement`, no icon, no signing.** A
  SwiftPM executable is a bare binary that runs with a Dock icon — wrong shape
  for a menu-bar agent and not distributable.
- `.gitignore` only covered `.env*`; `.build/`, `node_modules/`, `.next/`,
  `out/`, and `.DS_Store` were all untracked-but-not-ignored. The Swift package
  itself had never been committed (only the landing page was).
- No README, no LICENSE, no CI.

## What I changed, fixed, added, built

### Core functional fixes (the app now actually works)

- **Fixed the critical "engine never starts" bug.** Rewrote
  `Sources/HazeApp/HazeApp.swift` to use an `AppDelegate`
  (`@NSApplicationDelegateAdaptor`) that calls `viewModel.start()` on launch and
  `stop()` on terminate, and sets `NSApp.setActivationPolicy(.accessory)` so the
  app is a true menu-bar agent (no Dock icon) even when run as a bare binary.

- **Wired every advertised setting into the engine.** Added a `DimPolicy`
  abstraction to `Sources/HazeEngine/DimController.swift` so per-display
  decisions are honored, and implemented `HazeSettingsDimPolicy` in
  `Sources/HazeUI/HazeViewModel.swift` that resolves dim decisions from
  `HazeSettings`:
  - respects **dim-built-in** (built-in display stays clear unless enabled),
  - respects **per-display enable** and **per-display dim level**,
  - supports **inactivity "dim everything"** mode.
  `HazeViewModel` now funnels all state through a single `applyDimming()` and
  live-updates from settings via a `settings.objectWillChange` subscription
  (verified `@AppStorage` mutations do fire `objectWillChange` on macOS 13+).

- **Added `Sources/HazeEngine/InactivityMonitor.swift`** — polls the system HID
  idle time (`CGEventSource.secondsSinceLastEventType`) and fires when the user
  has been idle past the configured timeout, driving "dim all screens after N
  minutes." Fully unit-tested via an injected `IdleTimeProviding`.

- **Added `Sources/HazeEngine/GlobalHotkey.swift`** — registers the advertised
  **⌘⇧D** shortcut via the Carbon Event Manager (no Accessibility/entitlement
  friction) to toggle dimming.

- **Added `Sources/HazeUI/LoginItemManager.swift`** — launch-at-login via the
  modern `SMAppService` API (macOS 13+), synced to the `launchAtLogin`
  preference (no-op safe when run as a bare binary).

- Made `FocusTracker.dimmingDelay` mutable so the menu/settings delay slider
  updates the live debounce instead of being ignored.

### Packaging & distribution (new `Packaging/` folder)

- `Info.plist` — bundle metadata, `LSUIElement=true`, accessibility usage
  description, bundle id `com.markstudios.haze`, min OS 13.0.
- `Haze.entitlements` — Hardened Runtime entitlements for Developer ID /
  notarized distribution (intentionally **not** sandboxed; documented why).
- `make_icon.py` — generates an on-brand `AppIcon.icns` from scratch with PIL
  (macOS squircle + the half-dimmed-circle motif in the brand blue).
- `build_app.sh` — release build → `dist/Haze.app`, copies icon/plist, ad-hoc
  signs locally or full Developer-ID + Hardened-Runtime signs when
  `SIGN_IDENTITY` is set.
- `make_dmg.sh` — `dist/Haze.dmg` with an Applications drag-install.
- `README.md` — full codesign → notarize → staple → GitHub Release → Homebrew
  cask instructions.

### Landing page

- Added `landing/lib/links.ts` — single source for the download URL
  (`NEXT_PUBLIC_DOWNLOAD_URL`, falls back to the repo's GitHub Releases),
  repo URL, and support email.
- Wired **every** download CTA (Hero, Pricing, MidCTA, Nav) to the real link
  instead of `#`/`#pricing`.
- Fixed `app/support/page.tsx`: real support email
  (`hello@markstudios.com`) and corrected the stated min OS to macOS 13 Ventura
  (it said Sonoma, contradicting the app's actual target).
- Added `landing/vercel.json` for static-export deploy.

### Repo hygiene, tests, docs

- Rewrote `.gitignore` to cover `.build/`, `node_modules/`, `.next/`, `out/`,
  `.DS_Store`, `dist/`, and signing material (`*.pem`, `*.p12`, …).
- Expanded the test suite **13 → 27**: new engine tests for `DimPolicy`
  (built-in suppression, per-display opacity, dim-everything, in-place opacity
  changes) and `InactivityMonitor`; new UI tests for `HazeSettingsDimPolicy`
  and the minutes→seconds timeout seeding.
- Added `README.md`, `LICENSE` (MIT), `.github/workflows/ci.yml` (Swift
  build+test+bundle on macOS, Next build on Linux), and refreshed
  `progress.txt` / `tests.json`.

## Current state — does it build? does it run? tests?

- **`swift build`: clean.**
- **`swift test`: 27/27 passing.**
- **`./Packaging/build_app.sh`: produces a valid `dist/Haze.app`** (verified
  `plutil -lint` OK, `LSUIElement=true`, ad-hoc codesign valid).
- **`./Packaging/make_dmg.sh`: produces `dist/Haze.dmg`** (`hdiutil verify`
  passes).
- **App launches and runs** as a hidden menu-bar agent (verified `visible=false`,
  no crash logs) and **quits cleanly**.
- **`landing` `npm run build`: clean static export** (6 pages); served the
  export locally and confirmed pages return 200 and the corrected support page
  content is baked in.

## How to run it locally

```bash
# App
swift build && swift test          # 27 tests
./Packaging/build_app.sh           # -> dist/Haze.app  (ad-hoc signed)
open dist/Haze.app                 # menu-bar icon appears; grant Accessibility

# Landing
cd landing && npm install
npm run dev                        # http://localhost:3000
```

On first launch, macOS will prompt for **Accessibility** permission (needed to
read which display the focused window is on; cursor-following works without it).

## How to deploy (exact steps, when ready)

**App (direct download / Homebrew):** requires an Apple Developer cert.
```bash
SIGN_IDENTITY="Developer ID Application: NAME (TEAMID)" ./Packaging/build_app.sh
./Packaging/make_dmg.sh
xcrun notarytool submit dist/Haze.dmg --keychain-profile "haze-notary" --wait
xcrun stapler staple dist/Haze.dmg
# Create GitHub Release v1.0.0, attach Haze.dmg.
# Set NEXT_PUBLIC_DOWNLOAD_URL to the asset URL and rebuild the landing.
```
Full details in `Packaging/README.md`.

**Landing (Vercel):** import the repo, set **Root Directory = `landing`** (it has
`vercel.json` configured for the Next static export), deploy. Add a domain/
subdomain (e.g. `haze.markstudios.com`). DO NOT deploy from this run.

## NEEDS FROM MARK

1. **Apple Developer certificate** (Developer ID Application) to sign + notarize
   the DMG. Without it the app only runs ad-hoc/locally; Gatekeeper blocks
   downloads. (Blocked — no sibling project supplies a code-signing cert.)
2. **Distribution channel decision:** direct download + Homebrew cask
   (recommended; the app isn't sandboxable as-is because of the global event tap
   + Accessibility API) vs. reworking for the Mac App Store.
3. **Pricing/payment decision:** the landing advertises **$3.99 one-time** with a
   "14-day money-back guarantee," but the download CTAs currently point at a free
   GitHub release. Either add a real checkout (Stripe/Gumroad/Paddle) and gate the
   download, or make it free and drop the price block. This is a business call,
   left intentionally unchanged.
4. **Domain/subdomain** for the landing page + the Vercel deploy.
5. **Cut the v1.0.0 GitHub Release**, attach the DMG, then set
   `NEXT_PUBLIC_DOWNLOAD_URL`.

## Honest completeness now and what remains

**~90%.** The product is functionally complete and correct: the engine runs,
every setting works end-to-end, it's packaged as a proper notarizable `.app` +
DMG with an icon, the landing builds and its CTAs are wired, and there's a real
test suite + CI.

What remains is **not code** — it's gated on Mark: an Apple Developer cert to
sign/notarize, the pricing/checkout decision, and the domain + deploy. All of
those are documented above and in `Packaging/README.md`. The one optional
code-side follow-up is a Mac-App-Store variant (sandbox + event-tap rework), only
if MAS distribution is chosen over direct download.

## QA Verification

**Reviewer:** independent QA agent (not the build author).
**Date:** 2026-06-01

### Commands run

```
swift build                        # from /Users/markksantos/Developer/Haze
swift test
cd landing && npm run build
plutil -lint dist/Haze.app/Contents/Info.plist
defaults read dist/Haze.app/Contents/Info.plist LSUIElement
codesign -v dist/Haze.app
hdiutil verify dist/Haze.dmg
```

### Results

| Check | Result |
|---|---|
| `swift build` | Build complete (0.12s) — no errors |
| `swift test` | 27/27 passed, 0 failures |
| `landing npm run build` | 6 static pages, no errors |
| `plutil -lint` Info.plist | OK |
| `LSUIElement` in plist | 1 (true) |
| `codesign -v` | valid on disk, satisfies Designated Requirement |
| `hdiutil verify` Haze.dmg | VALID CRC |

### Claim verification

All material claims in the self-report checked out against the actual source and artifacts:

- **AppDelegate wired correctly.** `HazeApp.swift` uses `@NSApplicationDelegateAdaptor(AppDelegate.self)`. `AppDelegate.applicationDidFinishLaunching` calls `NSApp.setActivationPolicy(.accessory)` and `viewModel.start()`. `applicationWillTerminate` calls `viewModel.stop()`. The original bug (engine never starting) is genuinely fixed.
- **All settings wired end-to-end.** `HazeSettingsDimPolicy` in `HazeViewModel.swift` resolves dim decisions from `HazeSettings` — dim-built-in, per-display enable/level, and inactivity mode all flow through `applyDimming()`. `observeSettings()` subscribes to `settings.objectWillChange` and live-syncs delay, timeout, and login item. Confirmed in source.
- **InactivityMonitor** implemented in `Sources/HazeEngine/InactivityMonitor.swift` — polls HID idle time via `CGEventSource.secondsSinceLastEventType`, injectable for tests. 3 tests cover it.
- **GlobalHotkey** implemented in `Sources/HazeEngine/GlobalHotkey.swift` using Carbon Event Manager. Registered as Cmd+Shift+D in `HazeViewModel.registerHotkey()`.
- **LoginItemManager** uses `SMAppService.mainApp` (macOS 13+). Safe no-op outside a bundle.
- **App bundle** at `dist/Haze.app` contains MacOS/Haze (arm64 Mach-O), Info.plist (LSUIElement=true, minOS 13.0, com.markstudios.haze), Resources/AppIcon.icns, PkgInfo, and _CodeSignature. Ad-hoc signed.
- **DMG** passes `hdiutil verify`.
- **Landing CTAs** — Nav, Hero, Pricing, MidCTA all import `DOWNLOAD_URL` from `lib/links.ts` and bind it to their download anchors. The remaining `#features` / `#pricing` hrefs are in-page anchor scrolls (correct behavior). The logo `href="#"` in Nav is a no-op placeholder but not a download CTA.
- **Test count** — 27 tests confirmed by `swift test` output (15 engine + 12 UI).
- **Commits** — 5 commits found in `git log` (excluding the worklog commit added after). Accurately reported.

### Discrepancies

None found. All self-reported claims match reality.

### No fix applied

Build was clean on first attempt. No bounded fix was needed.
