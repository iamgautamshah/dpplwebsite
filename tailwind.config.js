/** @type {import('tailwindcss').Config} */
export default {
  content: ['./functions/_middleware.js', './index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050810',
        panel: '#0C111C',
        silver: '#C9D1DE',
        silverhi: '#EEF1F6',
        steel: '#6B7890',
        gold: { DEFAULT: '#D8B36A', deep: '#B8934A', light: '#E9CA85' },
        // aliases used by the journal, legal and 404 views
        line: '#1E2634',
        text: '#EEF1F6',
        body: '#C9D1DE',
        mute: '#6B7890',
        signal: { DEFAULT: '#D8B36A', dim: '#B8934A', light: '#E9CA85' },
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        body: ['Manrope', 'Mukta', 'system-ui', 'sans-serif'],
        np: ['Mukta', 'Manrope', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
