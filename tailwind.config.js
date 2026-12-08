/** Tailwind theme for Usama Ali's portfolio (UX220 Assignment 3).
 *  Dark mode follows the visitor's browser/OS preference (prefers-color-scheme)
 *  by default. The nav toggle adds .dark or .light to <html> to override it.
 */
module.exports = {
  darkMode: ['variant', [
    '@media (prefers-color-scheme: dark) { &:not(.light *) }',
    '&:is(.dark *)',
  ]],
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Light theme
        paper: '#FAFAF7',   // page background
        sand: '#F1F1EC',    // alternate section / image wells
        ink: '#111827',     // main text
        slate: '#4B5563',   // secondary text
        line: '#E5E7EB',    // borders
        // Dark theme
        night: '#0B0F19',   // page background
        panel: '#111827',   // cards
        deep: '#151B2B',    // alternate section
        edge: '#263042',    // borders
        // Brand accent (indigo)
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          300: '#A5B4FC',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          950: '#1E1B4B',
        },
      },
      maxWidth: { page: '75rem' },
    },
  },
  plugins: [],
};
