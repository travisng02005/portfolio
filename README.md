# Poro Portfolio ❄️

A Poro-themed (League of Legends fan project) portfolio built with **Expo (React Native + React Native Web) + TypeScript**.
One codebase runs as a website, an iOS app, and an Android app.

## Run it

```bash
npm install
npm run web      # website at http://localhost:8081
npm run ios      # iOS simulator (needs Xcode) or scan the QR code with Expo Go
npm run android
npx tsc --noEmit # typecheck
npm run build:web # static site into dist/
```

## Where things live

| Path | What it is | Concept to learn |
| --- | --- | --- |
| `src/data/content.ts` | **All your text/content. Edit this first.** | Data vs. UI separation |
| `src/theme.ts` | Colors, fonts, `useFluid()` responsive sizing | Design tokens, custom hooks |
| `src/app/*.tsx` | One file = one page/URL | File-based routing (Expo Router) |
| `src/app/_layout.tsx` | Wraps every page, loads fonts | Layouts, `<Slot />`, `useFonts`, `useEffect` |
| `src/components/Page.tsx` | Colored hero + wavy edges + footer for inner pages | Composition, `children` |
| `src/components/NavBar.tsx` | Floating pill dock | Absolute positioning, safe-area insets |
| `src/components/Card.tsx`, `Pill.tsx` | White cards / dot buttons with hover | `Pressable`, state, `Link asChild` |
| `src/components/Reveal.tsx` | Fade-up when scrolled into view | `Animated`, `IntersectionObserver`, refs |
| `src/components/Snow.tsx`, `Floaty.tsx`, `Ticker.tsx` | Falling snow, bobbing blobs, scrolling strip | Looping `Animated` animations |
| `src/components/CardRing.web.tsx` | 3D rotating card ring (web only) | Platform-specific files (`.web.tsx`), CSS 3D |
| `src/components/Poro.tsx`, `StatRadar.tsx`, `Wave.tsx` | Hand-drawn SVG mascot, radar chart, wave dividers | `react-native-svg` |

## Suggested learning path

1. **React basics**: components, props, state (`useState`), effects (`useEffect`). Try making Hobbies cards expand on tap.
2. **React Native**: `View`/`Text`/`Pressable`, Flexbox (default direction is *column*), `StyleSheet`. No HTML/CSS tags.
3. **Expo Router**: add a page by adding a file in `src/app/`; add a dynamic route like `projects/[id].tsx`.
4. **TypeScript**: you will already see types on every prop.
5. **Animation**: swap `Animated` for `react-native-reanimated` (already installed).
6. **Shipping**: `npm run build:web`, then deploy `dist/` to Vercel/Netlify/GitHub Pages. For mobile, look at EAS Build.
7. Later: Git workflow, testing (Jest + React Native Testing Library), accessibility.

Expo docs: https://docs.expo.dev
