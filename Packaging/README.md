# Packaging & Distribution

SwiftPM only produces a bare executable. This folder turns it into a
distributable, notarizable `Haze.app`.

| File | Purpose |
|------|---------|
| `Info.plist` | Bundle metadata. `LSUIElement=true` makes Haze a menu-bar agent (no Dock icon). |
| `Haze.entitlements` | Hardened Runtime entitlements for **direct-download / notarized** distribution. Not sandboxed (see below). |
| `make_icon.py` | Generates `AppIcon.icns` from scratch (pure PIL, no network). |
| `build_app.sh` | Builds release binary, assembles `dist/Haze.app`, signs it. |
| `make_dmg.sh` | Wraps `dist/Haze.app` into `dist/Haze.dmg` with an Applications drag-install. |

## Local build (unsigned / ad-hoc)

```bash
./Packaging/build_app.sh      # -> dist/Haze.app (ad-hoc signed, runs locally)
./Packaging/make_dmg.sh       # -> dist/Haze.dmg
```

An ad-hoc-signed app runs on the machine that built it, but Gatekeeper will
block it after download. For real distribution you must sign with a Developer
ID and notarize.

## Signed + notarized release (Developer ID, direct download)

Requires an Apple Developer account ($99/yr) and a **Developer ID Application**
certificate in the login keychain.

```bash
# 1. Build + sign with Hardened Runtime
SIGN_IDENTITY="Developer ID Application: YOUR NAME (TEAMID)" \
  ./Packaging/build_app.sh

# 2. Wrap in a DMG
./Packaging/make_dmg.sh

# 3. Notarize the DMG (one-time: store credentials in a keychain profile)
xcrun notarytool store-credentials "haze-notary" \
  --apple-id "you@example.com" --team-id "TEAMID" --password "APP-SPECIFIC-PW"

xcrun notarytool submit dist/Haze.dmg --keychain-profile "haze-notary" --wait

# 4. Staple the ticket so it validates offline
xcrun stapler staple dist/Haze.dmg
xcrun stapler staple dist/Haze.app
```

Then attach `dist/Haze.dmg` to a GitHub Release (tag `v1.0.0`) and point the
landing page download links at the release asset URL (see
`landing/lib/links.ts`).

## Why Haze is not sandboxed

Haze relies on two capabilities the App Sandbox forbids:

- a **global CGEvent mouse tap** (to follow the cursor across displays), and
- the **Accessibility API** (`AXUIElement`) to read the frontmost window frame.

That makes the standard **Developer ID + notarization** path the right fit, not
the Mac App Store. A MAS build would require removing the global event tap
(relying on `NSWorkspace` activation + window-server polling instead), adding
the App Sandbox entitlement, and going through Apple review — a separate effort
tracked as a future option.

## Homebrew cask (optional, after first GitHub Release)

Once a signed, notarized DMG is attached to a release, a cask is ~15 lines:

```ruby
cask "haze" do
  version "1.0.0"
  sha256 "<dmg sha256>"
  url "https://github.com/markksantos/Haze/releases/download/v#{version}/Haze.dmg"
  name "Haze"
  desc "Dims inactive monitors so you focus on the active one"
  homepage "https://github.com/markksantos/Haze"
  app "Haze.app"
end
```
