# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Run locally (permanent instructions)

To run this project from the repository root on Windows PowerShell, change into the project folder and start the dev server:

```powershell
Set-Location 'react day-4'
npm install   # run once if dependencies are not installed
npm run dev
```

If you prefer a one-step helper script, see `run-react-day4.ps1` in the repo root which changes to the project folder, installs missing dependencies, and starts the dev server.

On Unix-like systems you can use the shell helper from the repo root:

```bash
./run-react-day4.sh
```

Also, inside the project folder you can use the standard npm `start` alias:

```bash
Set-Location 'react day-4'   # or `cd 'react day-4'` on Unix
npm start
```
