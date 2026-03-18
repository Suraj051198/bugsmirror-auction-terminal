import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: '#0a0e27',
          border: '#1e3a5f',
          text: '#00ff00',
          success: '#00ff00',
          error: '#ff1744',
          warning: '#ffc107',
        },
      },
    },
  },
  plugins: [],
}
export default config
