// FILE: tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./index.html",          // Vite entry
    "./src/**/*.{ts,tsx,js,jsx}", // All your source files
  ],
  
}