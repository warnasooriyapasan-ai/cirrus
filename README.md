<div align="center">
    <img src="resources/branding/app_icon/raw.png"
        title="Cirrus" alt="Cirrus logo" width="120" />
    <h1>Cirrus</h1>
    <p>
        A lightweight, privacy-focused, macOS-inspired Chromium browser for Linux — built on Helium.
    </p>
    <p>
        <a href="https://warnasooriyapasan-ai.github.io/cirrus/"><strong>Visit Cirrus Website →</strong></a>
    </p>
</div>

## Overview

**Cirrus** is an open-source fork of [Helium](https://github.com/imputnet/helium) focused on bringing a calm, macOS Safari-inspired desktop experience to Linux without sacrificing Chromium's speed, web compatibility, or privacy.

### What Cirrus Adds on Top of Helium

- **Pill-shaped Safari-style UI**: Full-pill address bar, circular inner URL badges, rounded pill horizontal & vertical tabs (`16px` / `14px`), and rounded omnibox popup (`16px`).
- **Native macOS Traffic-Light Window Controls on Linux**: Rendered natively in C++ via Chromium Views/Skia (`FrameCaptionButton`) for crisp HiDPI rendering, Light & Dark theme support, and smooth 60fps fade transitions in Frameless mode — with zero GTK3 CSS hacks.
- **Thoughtful First-Launch Defaults**:
  - **Dynamic layout** (single-tab compact bar, expands when multiple tabs are open)
  - **Frameless auto-hide mode** enabled out of the box
  - **Minimal short URL** & **Centered address bar** enabled by default
  - **Menu button** visible by default for universal Linux desktop compatibility
- **Bundled macOS-inspired Start Page** (in [`cirrus-linux`](https://github.com/warnasooriyapasan-ai/cirrus-linux)) — replaceable by any New Tab Page extension such as Bonjourr.
- **Independent Identity & Privacy Hygiene**: Separate binary (`cirrus`), profile directory (`~/.config/cirrus`), desktop app ID (`io.github.warnasooriyapasan-ai.cirrus`), `cirrus://` internal URLs, and disabled upstream crash/push reporting endpoints.

## Downloads (Linux)

Prebuilt `.deb`, `AppImage`, and `.tar.xz` packages are built and published in the Linux packaging repository:

- **[Cirrus for Linux (`warnasooriyapasan-ai/cirrus-linux`)](https://github.com/warnasooriyapasan-ai/cirrus-linux/releases)**

Please file all Cirrus bugs, UI issues, and feature requests at **[warnasooriyapasan-ai/cirrus-linux/issues](https://github.com/warnasooriyapasan-ai/cirrus-linux/issues)** — do not report Cirrus issues to the upstream Helium maintainers.

## Credits & Upstream Projects

Cirrus stands on the shoulders of great open-source browser engineering:

- **[Helium (`imputnet/helium`)](https://github.com/imputnet/helium)** — Cirrus is directly forked from Helium, inheriting its clean architecture, Frameless/Dynamic layouts, privacy defaults, and Chromium patch infrastructure.
- **[ungoogled-chromium](https://github.com/ungoogled-software/ungoogled-chromium)** — For the foundational de-Googling patchset and build tooling.
- **[The Chromium Project](https://www.chromium.org/)** — For the underlying Blink/V8/Views browser engine.
- Additional upstream patches from Inox, Debian, Bromite, Iridium, and Brave (organized under `patches/`).

## License

All Cirrus-specific code, patches, branding, and modifications to Helium code are licensed under **GPL-3.0**. See [LICENSE](LICENSE).

Imported code and patches from upstream projects retain their original licenses (for example, unmodified ungoogled-chromium code remains under its [BSD 3-Clause license](LICENSE.ungoogled_chromium)).
