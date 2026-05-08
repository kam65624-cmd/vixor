import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // 🎨 VIXOR DUAL PERSONALITY COLOR SYSTEM
      // Philosophy: "Trading Intelligence for the Uncomfortable"
      colors: {
        // 🔵 Primary: VIXOR Indigo (Institutional UI)
        primary: {
          DEFAULT: "#818cf8",      // VIXOR Indigo
          dark: "#6366f1",         // Dark indigo
          light: "#a5b4fc",        // Light indigo
          glow: "rgba(129, 140, 248, 0.3)",
        },

        // 🟣 Accent: Deep Violet / Intelligence
        accent: {
          DEFAULT: "#c084fc",      // Soft Violet
          dark: "#a855f7",
          light: "#d8b4fe",
          glow: "rgba(192, 132, 252, 0.3)",
        },

        // 🟢 Positive: Acid Emerald (NUMERICAL DATA ONLY)
        positive: {
          DEFAULT: "#00ff73",      // Axiom Green
          dark: "#00e665",
          glow: "rgba(0, 255, 115, 0.3)",
        },

        // 🔴 Negative: Red-Slate (NUMERICAL DATA ONLY)
        negative: {
          DEFAULT: "#ff3d5a",      // Axiom Red
          dark: "#e11d48",
          glow: "rgba(255, 61, 90, 0.3)",
        },

        // ⬛ Background System
        bg: {
          primary: "#070711",      // Deepest Space
          secondary: "#0c0c1a",    // Panel backgrounds
          elevated: "#10101f",     // Bordered containers
          overlay: "rgba(7, 7, 17, 0.98)",
        },

        // 🌌 VIXOR Axiom System
        ax: {
          black: "#070711",
          surface: "#0c0c1a",
          panel: "#10101f",
          border: "#1a1a2e",
          "border-2": "#232340",
          green: "#00ff73",
          red: "#ff3d5a",
          accent: "#818cf8",
          "accent-2": "#6366f1",
          slate: {
            950: "#0f172a",
            955: "#1e293b",
          }
        },

        // 📝 Text Hierarchy
        text: {
          primary: "#f8fafc",      // Near white
          secondary: "#94a3b8",    // Slate-400
          muted: "#475569",        // Slate-600
          disabled: "#1e293b",     // Slate-800
        },

        // ✅ Status Colors
        status: {
          success: "#00ff73",      // Positive Node
          warning: "#fbbf24",      // Warning Node
          error: "#ff3d5a",        // Error Node
          info: "#818cf8",         // Info Node
        },

        // 📡 Signal Colors
        signal: {
          new: "#38bdf8",          // Sky Blue
          whale: "#c084fc",        // Violet
          spike: "#00ff73",        // Emerald
          normal: "#475569",       // Muted
        },

        // 🔲 Border Colors
        border: {
          DEFAULT: "#1a1a2e",
          hover: "#232340",
          active: "#818cf8",
          subtle: "rgba(255, 255, 255, 0.02)",
        },

        // 🔄 Legacy support
        vixor: {
          primary: "#818cf8",
          accent: "#c084fc",
          danger: "#ff3d5a",
          border: "#1a1a2e",
          terminal: "#070711",
        },

        // 🔗 Compatibility system
        gray: {
          900: "#0f172a",
          950: "#020305",
          955: "#1e293b",
        }
      },


      // 📐 DUAL SPACING SYSTEM
      // Explore Mode (OpenSea) vs Execution Mode (Axiom)
      spacing: {
        // Micro spacing
        'micro': '4px',
        'tiny': '8px',
        'small': '12px',
        'medium': '16px',
        'large': '24px',
        'xl': '32px',
        'xxl': '48px',
        'xxxl': '64px',

        // Explore Mode (spacious)
        'explore-card': '24px',
        'explore-section': '48px',
        'explore-hero': '64px',

        // Execution Mode (tight)
        'exec-card': '16px',
        'exec-section': '24px',
        'exec-container': '16px',
        'exec-row': '12px',

        // Legacy
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },

      // ✍️ DUAL TYPOGRAPHY SYSTEM
      // Explore Mode (OpenSea) vs Execution Mode (Axiom)
      fontSize: {
        // Explore Mode Headings (spacious, clear)
        'explore-h1': ['48px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.02em' }],
        'explore-h2': ['36px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.01em' }],
        'explore-h3': ['28px', { lineHeight: '1.3', fontWeight: '700', letterSpacing: '0' }],
        'explore-h4': ['20px', { lineHeight: '1.4', fontWeight: '700', letterSpacing: '0.01em' }],

        // Execution Mode Headings (tight, aggressive)
        'exec-h1': ['32px', { lineHeight: '1.2', fontWeight: '800', letterSpacing: '-0.02em' }],
        'exec-h2': ['24px', { lineHeight: '1.2', fontWeight: '800', letterSpacing: '-0.01em' }],
        'exec-h3': ['18px', { lineHeight: '1.3', fontWeight: '800', letterSpacing: '0' }],
        'exec-h4': ['16px', { lineHeight: '1.4', fontWeight: '700', letterSpacing: '0.01em' }],

        // Data/Numbers (Universal - الأرقام هي الملك)
        'price-lg': ['32px', { lineHeight: '1.2', fontWeight: '900' }],
        'price-md': ['24px', { lineHeight: '1.2', fontWeight: '800' }],
        'price-sm': ['16px', { lineHeight: '1.3', fontWeight: '700' }],
        'data': ['14px', { lineHeight: '1.4', fontWeight: '700' }],
        'data-sm': ['12px', { lineHeight: '1.4', fontWeight: '700' }],

        // Labels (UPPERCASE, قصيرة وقاطعة)
        'label': ['10px', { lineHeight: '1.4', fontWeight: '900', letterSpacing: '0.15em' }],
        'subtitle': ['14px', { lineHeight: '1.5', fontWeight: '400' }],

        // Body Text
        'body-lg': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '1.4', fontWeight: '400' }],
      },

      // 🔲 DUAL BORDER RADIUS SYSTEM
      // Explore Mode (softer) vs Execution Mode (sharper)
      borderRadius: {
        // Explore Mode (OpenSea-inspired)
        'explore-card': '12px',
        'explore-button': '8px',
        'explore-input': '8px',
        'explore-badge': '6px',

        // Execution Mode (Axiom-inspired - أكثر حدة)
        'exec-card': '8px',
        'exec-button': '6px',
        'exec-input': '6px',
        'exec-badge': '4px',

        // Universal
        'technical': '0px',      // Sharp corners for tables/technical UI
        'card': '8px',           // Default
        'button': '6px',         // Default
        'input': '6px',          // Default
        'badge': '4px',          // Default
      },

      // TRANSITIONS
      transitionDuration: {
        'fast': '150ms',
        'standard': '200ms',
        'slow': '300ms',
      },

      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-in': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },

      // FONT FAMILIES
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "JetBrains Mono", "monospace"],
        technical: ["var(--font-ibm-plex-sans)", "sans-serif"],
      },

      // ✨ ANIMATIONS (Smooth & Purposeful)
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "flash-green": "flash-green 150ms ease-out",
        "flash-red": "flash-red 150ms ease-out",
        "lightning-glow": "lightning-glow 1.5s infinite",
        "slide-up": "slide-up 0.3s ease-out",
        "slide-down": "slide-down 0.3s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "progress": "progress 2s ease-in-out infinite",
        // 🆕 Web3 Edgy Animations
        "border-flow": "border-flow 3s linear infinite",
        "border-pulse": "border-pulse 2s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "scanline-move": "scanline-move 20s linear infinite",
      },

      keyframes: {
        "progress": {
          "0%": { width: "0%", opacity: "0.3" },
          "50%": { width: "70%", opacity: "1" },
          "100%": { width: "100%", opacity: "0.3" },
        },
        "lightning-glow": {
          "0%, 100%": { filter: "drop-shadow(0 0 0px transparent)" },
          "50%": { filter: "drop-shadow(0 0 8px rgba(250, 204, 21, 0.6))" },
        },
        "flash-green": {
          "0%": { color: "#00FF88" },
          "100%": { color: "inherit" },
        },
        "flash-red": {
          "0%": { color: "#ef4444" },
          "100%": { color: "inherit" },
        },
        "slide-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 10px rgba(0, 255, 136, 0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(0, 255, 136, 0.6)" },
        },
        // 🆕 Web3 Edgy Keyframes
        "border-flow": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "border-pulse": {
          "0%, 100%": { borderColor: "rgba(0, 255, 136, 0.2)" },
          "50%": { borderColor: "rgba(0, 255, 136, 0.4)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.2)" },
        },
        "scanline-move": {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "100% 0%" },
        },
      },

      // 🌟 BOX SHADOWS (Acid Emerald Glow System)
      boxShadow: {
        'glow-sm': '0 0 8px rgba(0, 230, 138, 0.2)',
        'glow': '0 0 16px rgba(0, 230, 138, 0.3)',
        'glow-md': '0 0 16px rgba(0, 230, 138, 0.3)',
        'glow-lg': '0 0 24px rgba(0, 230, 138, 0.4)',
        'glow-xl': '0 0 32px rgba(0, 230, 138, 0.5)',
        'glow-purple': '0 0 16px rgba(108, 59, 255, 0.3)',
        'glow-blue': '0 0 16px rgba(14, 165, 233, 0.3)',
        'card': '0 4px 12px rgba(0, 230, 138, 0.05)',
        'card-hover': '0 8px 24px rgba(0, 230, 138, 0.08)',
        'card-elevated': '0 12px 32px rgba(0, 230, 138, 0.15)',
      },
    },
  },
  plugins: [],
};

export default config;
