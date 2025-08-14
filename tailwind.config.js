/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210, 22%, 12%)',
        surface: 'hsl(210, 20%, 18%)',
        primary: 'hsl(260, 82%, 60%)',
        secondary: 'hsl(231, 48%, 48%)',
        accent: 'hsl(166, 77%, 54%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(43, 94%, 54%)',
        error: 'hsl(0, 84%, 60%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210,22%,12%,0.12)',
        'popover': '0 16px 48px hsla(210,22%,12%,0.16)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.22,1,0.36,1) infinite',
      }
    },
  },
  plugins: [],
}