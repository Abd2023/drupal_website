/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './templates/**/*.twig',
        './components/**/*.twig',
        './*.theme',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}
