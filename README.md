# my-electron-boilerplate

Electron + React + TypeScript + Tailwind CSS + Vitest

## Directory Structure

```
src/
├── main/           # Electron main process
│   └── index.ts    # App entry, window management
├── preload/        # Preload scripts (context bridge)
│   └── index.ts    # Expose APIs to renderer
└── renderer/       # React application
    ├── index.html
    └── src/
        ├── App.tsx
        ├── main.tsx
        └── assets/
```

## Scripts

```bash
npm run dev        # Start dev server with HMR
npm run build      # Build for production
npm run build:mac  # Build macOS installer
npm run build:win  # Build Windows installer
npm run test       # Run tests with Vitest
```

## Configuration

| File                      | Description                           |
| ------------------------- | ------------------------------------- |
| `electron.vite.config.ts` | Vite config for main/preload/renderer |
| `electron-builder.yml`    | Build & packaging settings            |
| `tailwind.config.js`      | Tailwind CSS configuration            |
