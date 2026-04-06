/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        background: '#FFFFFF',
        'background-warm': '#FAF7F2',
        'background-card': '#FAF7F2',
        surface: '#FFFFFF',
        
        // Brand Naturelle
        ebene: '#1A1A1A',
        'brun-profond': '#3D2E22',
        'brun-chaud': '#5C4A3A',
        'brun-dore': '#8B6F47',
        'or-doux': '#B8956A',
        sable: '#C4A882',
        'beige-chaud': '#D4C4AE',
        creme: '#E8DDD0',
        ivoire: '#F0E8DC',
        'vert-mousse': '#6B7F5E',

        // Semantic
        success: '#6B7F5E',
        'success-light': '#E8F0E4',
        warning: '#C49A3C',
        'warning-light': '#FDF5E6',
        error: '#B85450',
        'error-light': '#FAEAEA',

        // Attributes
        'accent-primary': '#8B6F47',
        'accent-secondary': '#5C4A3A',

        // Text
        'text-primary': '#1A1A1A',
        'text-secondary': '#5C4A3A',
        'text-tertiary': '#9E8E7E',
        'text-disabled': '#C4B8AA',

        // Borders
        'border-light': '#E8DDD0',
        'border-medium': '#D4C4AE',
      },
      fontFamily: {
        display: ['Nunito', 'sans-serif'],
        body: ['Nunito', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        xs: '8px',
        sm: '12px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        pill: '999px',
      }
    },
  },
  plugins: [],
}
