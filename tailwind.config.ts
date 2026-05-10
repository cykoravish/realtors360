import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#f5f3f0',
        foreground: '#1f3d2f',
        primary: '#1f3d2f',
        'primary-foreground': '#ffffff',
        secondary: '#c7932b',
        'secondary-foreground': '#1f3d2f',
        muted: '#ede9e6',
        'muted-foreground': '#737373',
        accent: '#1f3d2f',
        'accent-foreground': '#ffffff',
        destructive: '#ff0000',
        'destructive-foreground': '#ffffff',
        card: '#ffffff',
        'card-foreground': '#1f3d2f',
        popover: '#ffffff',
        'popover-foreground': '#1f3d2f',
        border: '#e0ddd9',
        input: '#ffffff',
        ring: '#1f3d2f',
      },
      borderRadius: {
        lg: '0.75rem',
        md: 'calc(0.75rem - 2px)',
        sm: 'calc(0.75rem - 4px)',
        xl: 'calc(0.75rem + 4px)',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      fontSize: {
        'display-lg': ['3.5rem', { lineHeight: '1.1', fontWeight: '600' }],
        'display-md': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'display-sm': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-lg': ['2rem', { lineHeight: '1.4', fontWeight: '600' }],
        'heading-md': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
        'heading-sm': ['1.25rem', { lineHeight: '1.5', fontWeight: '600' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body-md': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.08)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
      },
    },
  },
  plugins: [],
}

export default config
