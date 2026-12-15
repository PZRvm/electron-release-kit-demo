# electron-release-kit-demo

[Simplified Chinese](./README.zh-CN.md)

Official demo application for [`electron-release-kit`](https://github.com/PZRvm/electron-release-kit). It is a minimal Electron app (~80 lines of code, no bundler) built to demonstrate one thing in 30 seconds: an unsigned macOS app (ad-hoc signed, without an Apple Developer certificate) can still auto-update through the official Sparkle framework with EdDSA signature verification.

## 30-Second Walkthrough

1. Download the `v1.0.0` DMG from [Releases (`v1.0.0`)](https://github.com/PZRvm/electron-release-kit-demo/releases/tag/v1.0.0).
2. Open the app for the first time and allow it past Gatekeeper using either method:
   - Right-click the app and select **Open**; or
   - Open **System Settings → Privacy & Security** and click **Open Anyway**.
3. Click **Check for Updates** in the app window (or choose **Help → Check for Updates** from the menu bar).
4. The native Sparkle update dialog appears, downloads `v1.0.1`, verifies its EdDSA signature, and restarts the app automatically.
5. After relaunch, the window shows the updated version number (`v1.0.1`).

## How It Works

Merging a pull request into `main` triggers the reusable GitHub Actions workflow provided by `electron-release-kit` (pinned to a commit in the caller workflow). The workflow builds `dmg` and `zip` packages for `mac-arm64` and `mac-x64` in parallel, generates the Sparkle appcast files, verifies each artifact, and publishes the release atomically. The caller workflow in this repository (`.github/workflows/release.yml`) also runs a build and verification dry run on pushes to `codex/english-demo`. That run does not publish a release.

Repository layout:

- `src/main.js` — calls `initSparkle()` from `electron-release-kit/main`.
- `index.html` — renders the current version number and a single update button.
- `.github/workflows/release.yml` — GitHub Actions entry point invoking the reusable release workflow.
- `changelogs/` — release notes for each version.
- `release-kit.config.json` — declares only the release target.

## Release Artifacts

Each release on the [Releases](https://github.com/PZRvm/electron-release-kit-demo/releases) page contains:

- `dmg` and `zip` packages for both `mac-arm64` and `mac-x64`
- `appcast-arm64.xml`
- `appcast-x64.xml`
- `SHA256SUMS.txt`

## Security Boundary

- **What EdDSA covers:** the update channel — downloaded update packages are verified against the repo's EdDSA public key before installation.
- **What Gatekeeper covers:** first-time installation. The app is ad-hoc signed and not notarized by Apple, so the first launch requires manual approval.
- **After first launch:** initial installation is the only manual step; later versions update through the Sparkle feed without repeating Gatekeeper approval.

## Use as a Template

This repository is configured as a GitHub Template repository. Click **Use this template** to start your own Electron app from this setup, and refer to [`electron-release-kit`](https://github.com/PZRvm/electron-release-kit) for full configuration instructions.

## Links

- Main repository: https://github.com/PZRvm/electron-release-kit
- npm package: https://www.npmjs.com/package/electron-release-kit
- Demo Releases: https://github.com/PZRvm/electron-release-kit-demo/releases
