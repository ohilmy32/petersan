/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Karla', 'system-ui', '-apple-system', 'sans-serif'],
                serif: ['Cormorant Garamond', 'Georgia', 'serif'],
            },
            letterSpacing: {
                'wider': '0.05em',
                'widest': '0.1em',
            }
        },
    },
    plugins: [],
}
