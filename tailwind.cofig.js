module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#F7F3F0",
          100: "#EDE4DC",
          200: "#D9C4B0",
          300: "#C5A484",
          400: "#B18458",
          500: "#8B4513", // warm chocolate brown
          600: "#7A3D11",
          700: "#69350F",
          800: "#582D0D",
          900: "#47250B",
          DEFAULT: "#8B4513"
        },
        secondary: {
          50: "#FEFCF8",
          100: "#F4E4BC", // creamy vanilla
          200: "#F0DBA8",
          300: "#ECD294",
          400: "#E8C980",
          500: "#E4C06C",
          600: "#D4B058",
          700: "#C4A044",
          800: "#B49030",
          900: "#A4801C",
          DEFAULT: "#F4E4BC"
        },
        accent: {
          50: "#FFF4F1",
          100: "#FFE4DC",
          200: "#FFC4B0",
          300: "#FFA484",
          400: "#FF8558",
          500: "#FF6B35", // vibrant persimmon
          600: "#E55A2B",
          700: "#CC4921",
          800: "#B23817",
          900: "#99270D",
          DEFAULT: "#FF6B35"
        },
        background: "#FEFEFE", // pure canvas
        surface: "#F8F6F3", // subtle warmth
        text: {
          primary: "#2C1810", // rich espresso
          secondary: "#6B5B4F" // muted cocoa
        },
        success: {
          50: "#F2F7F4",
          100: "#E5F0E8",
          200: "#C7E0CE",
          300: "#A9D0B4",
          400: "#8BC09A",
          500: "#4A7C59", // fresh herb green
          600: "#3F6A4C",
          700: "#34583F",
          800: "#294632",
          900: "#1E3425",
          DEFAULT: "#4A7C59"
        },
        warning: {
          50: "#FBF8F4",
          100: "#F7F1E9",
          200: "#EFE3D3",
          300: "#E7D5BD",
          400: "#DFC7A7",
          500: "#D4A574", // golden caramel
          600: "#C19660",
          700: "#AE874C",
          800: "#9B7838",
          900: "#886924",
          DEFAULT: "#D4A574"
        },
        error: {
          50: "#F9F3F3",
          100: "#F3E7E7",
          200: "#E7CFCF",
          300: "#DBB7B7",
          400: "#CF9F9F",
          500: "#B85450", // muted berry red
          600: "#A44A46",
          700: "#90403C",
          800: "#7C3632",
          900: "#682C28",
          DEFAULT: "#B85450"
        }
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
        dancing: ['Dancing Script', 'cursive'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif']
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading': ['2rem', { lineHeight: '1.3' }],
        'subheading': ['1.5rem', { lineHeight: '1.4' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'small': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4' }]
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem'
      },
      boxShadow: {
        'warm': '0 4px 6px -1px rgba(139, 69, 19, 0.1), 0 2px 4px -1px rgba(139, 69, 19, 0.06)',
        'warm-lg': '0 10px 15px -3px rgba(139, 69, 19, 0.1), 0 4px 6px -2px rgba(139, 69, 19, 0.05)',
        'warm-xl': '0 20px 25px -5px rgba(139, 69, 19, 0.1), 0 10px 10px -5px rgba(139, 69, 19, 0.04)'
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      transitionDuration: {
        '300': '300ms',
        '200': '200ms'
      },
      transitionTimingFunction: {
        'out': 'ease-out'
      }
    },
  },
  plugins: [],
}