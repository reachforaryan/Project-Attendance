/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'app-bg': '#191A23',         // Deep dark background
                'card-bg': '#222331',        // Slightly lighter card bg
                'accent-salmon': '#FF748C',  // Pink/Salmon accent
                'accent-blue': '#54C1FF',    // Sky blue
                'accent-orange': '#FFA06A',  // Orange
                'slate-dim': '#3A3B4B',      // Dimmed text/elements
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'flat': '0 4px 6px rgba(0,0,0,0.1)',
            }
        },
    },
    plugins: [],
}
