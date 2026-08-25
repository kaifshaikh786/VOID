# Air-Mesh

## Disaster Management Alert System

[![Live website](https://img.shields.io/badge/Live%20website-Vercel-black?logo=vercel)](https://air-mesh-disaster-alerts.vercel.app)
[![Release](https://img.shields.io/badge/release-v3.0.0-blue)](https://github.com/kaifshaikh786/AiR-MesH/releases/tag/v3.0.0)

Air-Mesh is an emergency communication prototype for **RIH-PS-016: Disaster Management Alert System**. It helps authorities publish disaster alerts and helps communities access clear emergency information when normal connectivity is unreliable.

> **Demo flow:** An authority publishes an alert on the website, users view the alert and safety instructions in the Android application, and the incident can be tracked through its lifecycle.

## What is included

| Component | Location | Purpose |
|---|---|---|
| Public website | Repository root | Product overview, release information, documentation, and download links |
| Backend and database source | [`airmesh-source/server`](./airmesh-source/server), [`airmesh-source/drizzle`](./airmesh-source/drizzle) | Alert storage, validation, and server procedures |
| Android application source | [`airmesh-source/android`](./airmesh-source/android) | Android build and native application integration |
| Shared application code | [`airmesh-source/shared`](./airmesh-source/shared) | Shared types and constants |
| Tests | [`airmesh-source/tests`](./airmesh-source/tests) | Alert, authentication, transport, and readiness tests |

## Alert information

The current alert ingestion model supports:

```text
id, title, summary, type, severity, source,
issuedAt, expiresAt, originDeviceId
```

Supported severity values are `critical`, `high`, `moderate`, and `low`. The website and mobile application should display only information verified by the team.

## Live links

| Resource | Link |
|---|---|
| Live website | [air-mesh-disaster-alerts.vercel.app](https://air-mesh-disaster-alerts.vercel.app) |
| Public source repository | [github.com/kaifshaikh786/AiR-MesH](https://github.com/kaifshaikh786/AiR-MesH) |
| Latest release | [v3.0.0](https://github.com/kaifshaikh786/AiR-MesH/releases/tag/v3.0.0) |

## Website development

The website is a Vite/TanStack application located at the repository root.

```bash
npm install
npm run dev
npm run build
```

The production branch is `WEB`, and the website is deployed on Vercel.

## Android development

The Android source is inside [`airmesh-source`](./airmesh-source). Android builds require Android Studio, Android SDK tools, JDK 17 or the project-compatible JDK, and a connected device or emulator.

```bash
cd airmesh-source
pnpm install --frozen-lockfile
```

On Windows, use `gradlew.bat` from the Android directory. On Linux and macOS, use `./gradlew`.

A built APK is not included unless it is explicitly attached to a release. Do not claim that an APK is downloadable until a tested APK has been uploaded.

## Backend development

The backend source is in [`airmesh-source/server`](./airmesh-source/server). The database schema is in [`airmesh-source/drizzle/schema.ts`](./airmesh-source/drizzle/schema.ts). Never commit `.env` files, database credentials, API keys, signing keys, or keystores.

From the Air-Mesh source directory:

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm test
```

The existing controlled alert routes include listing and controlled ingestion. Backend changes should preserve authentication and be reviewed before merging.

## Testing status

Before submission, run the checks in each component directory and record the results. Website testing should cover dashboard loading, alert display, responsive layout, navigation, and build success. Android testing should cover installation, alert display, alert details, and the SOS/report flow on a real device where possible.

Do not describe mesh delivery, offline synchronization, or physical two-device communication as guaranteed unless the team has demonstrated and recorded those behaviors.

## Repository structure

```text
.
├── src/                  # Website source
├── public/               # Website public assets
├── package.json          # Website scripts and dependencies
├── vite.config.ts        # Website build configuration
├── airmesh-source/       # Authorized Air-Mesh application source
│   ├── android/          # Android project
│   ├── server/           # Backend procedures and database access
│   ├── drizzle/          # Database schema and migrations
│   ├── shared/           # Shared types and constants
│   └── tests/            # Automated tests
└── HACKATHON_CONTRIBUTIONS.md
```

## Documentation map

The application documentation is organized under [`airmesh-source/docs`](./airmesh-source/docs). Start with the architecture, testing, release, and offline-acceptance documents when preparing a demonstration.

| Document | Purpose |
|---|---|
| [`architecture.md`](./airmesh-source/docs/architecture.md) | Application boundaries and service responsibilities |
| [`testing.md`](./airmesh-source/docs/testing.md) | Automated and device-testing guidance |
| [`release.md`](./airmesh-source/docs/release.md) | Android build and release guidance |
| [`two-phone-offline-acceptance.md`](./airmesh-source/docs/two-phone-offline-acceptance.md) | Physical-device acceptance checklist |

## Provenance and contribution


The Air-Mesh application source was pre-existing and was made available to the team with permission. The hackathon submission must distinguish pre-existing foundations from work completed during the event. See [`HACKATHON_CONTRIBUTIONS.md`](./HACKATHON_CONTRIBUTIONS.md) for the contribution record.

## Responsible use

This is a hackathon prototype, not a replacement for official emergency-management infrastructure. Emergency information should be verified through appropriate authorities. Add the project’s final license and any required third-party attribution before public distribution.

## Release

The documented release is [Air-Mesh v3.0.0](https://github.com/kaifshaikh786/AiR-MesH/releases/tag/v3.0.0). Release notes should state exactly which features are included and which capabilities remain unverified. Future releases should use semantic version tags such as `v3.1.0` and include the tested website, backend, and Android changes.
