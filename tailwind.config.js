/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary)',
          light: 'var(--brand-primary-light)',
        },
      },
      fontSize: {
        base: 'var(--font-size-base)',
        lg: 'var(--font-size-lg)',
        xl: 'var(--font-size-xl)',
        '2xl': 'var(--font-size-2xl)',
        '3xl': 'var(--font-size-3xl)',
      },
      borderRadius: {
        'card': '16px',
        'btn': '12px',
      },
      minHeight: {
        'btn': '56px',
        'btn-lg': '64px',
        'touch': '48px',
      },
      spacing: {
        'safe-bottom': 'calc(80px + env(safe-area-inset-bottom))',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
