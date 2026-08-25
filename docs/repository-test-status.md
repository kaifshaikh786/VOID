# Air Mesh Repository Test Status

**Canonical repository:** [kaifshaikh786/AiR-MesH](https://github.com/kaifshaikh786/AiR-MesH)

This repository is the current source of truth for the Air Mesh mobile app, its native Android project, operator interfaces, and supporting documentation. User-facing Project, Support, Issues, Pull Requests, release-download, and workflow links point to this repository.

| Check | Current status | Scope |
|---|---|---|
| TypeScript | Passed | Application, mobile services, server contracts, and tests compile without type errors. |
| Expo lint | Passed | Expo and React Native source quality checks. |
| Vitest | Passed: 43 files / 109 tests | Alert lifecycle, authority login routing, QR pairing, mesh identity, delivery diagnostics, and citizen workflows. |
| Android preflight | Passed | Manifest, required nearby-device permissions, and native Air Mesh modules are present. |
| Gradle wrapper | Passed | Gradle wrapper is configured; managed release build remains the APK compilation route. |
| Rust Base Camp | Passed | Formatting, unit tests, and development build. |

> Native Bluetooth/Wi-Fi Direct discovery, QR camera behavior, and actual two-phone message delivery require the current release APK on compatible physical Android phones. They are not represented as guaranteed by automated tests.
