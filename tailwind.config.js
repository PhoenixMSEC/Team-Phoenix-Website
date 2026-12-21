/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        shaastra: {
          red: "#e10600",
          neonRed: "#ff1801",
          darkRed: "#8b0000",
          crimson: "#ef4444",
          black: "#050505",
          dark: "#0a0a0f",
          card: "#0b0c10",
          cardElevated: "#121217",
          border: "#1f242d",
          borderLight: "#2a2b36",
          cyan: "#00f2fe",
          amber: "#f59e0b",
          gold: "#fbbf24",
          purple: "#a855f7",
          gray: "#94a3b8",
          darkGray: "#64748b",
        },
        // Keep phoenix mapping for backward compatibility if needed
        phoenix: {
          orange: "#e10600",
          amber: "#f59e0b",
          darkOrange: "#8b0000",
          charcoal: "#050505",
          charcoalDark: "#000000",
          graphite: "#0b0c10",
          graphiteLight: "#121217",
          warmWhite: "#f7f6f2",
          mutedGrey: "#94a3b8",
          slate: "#64748b",
          border: "#1f242d",
          borderLight: "#2a2b36",
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
        anton: ['"Anton"', 'sans-serif'],
        space: ['"Space Grotesk"', 'sans-serif'],
        archivo: ['"Archivo"', 'sans-serif'],
        display: ['"Space Grotesk"', '"Anton"', 'sans-serif']
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite'
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(225, 6, 0, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(225, 6, 0, 0.7)' }
        }
      }
    },
  },
  plugins: [],
}