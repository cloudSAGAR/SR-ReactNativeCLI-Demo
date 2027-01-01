# Project guidance

This repository contains a React Native CLI tutorial app and the AI × React Native Lab learning workspace.

## Architecture

- `App.tsx` switches between the Basic, Search, Advance and SagarRN screens using local state.
- `src/components/` contains Header and TabBar. Screens live in `src/screens/`.
- Native projects live in `ios/` and `android/`. Preserve existing behavior.
- `learning-dashboard/` is a separate web workspace. Shared learning records live in `learning-data/`.
- Assignment documentation and evidence live under `docs/`.

## Development workflow

Use TypeScript and functional React components. Prefer existing components and avoid unnecessary dependencies. Run `npm test -- --runInBand`, `npm run lint` and `npx tsc --noEmit` from the root for mobile changes. Follow the dashboard's own scripts for web changes.

Record prompts, decisions, validation and evidence honestly. Keep personal information and credentials out of records. Obtain specification approval before dependent features. Never claim manager approval or course completion without evidence.

Use the learning branch `feature/ai-react-native-learning`. Ask the owner for explicit approval before committing or pushing. Do not force-push or change main.
