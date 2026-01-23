/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        // Look for class names in these files
        "./templates/**/*.twig",
        "./components/**/*.{twig,yml,js}",
        "./*.theme",
        "./src/**/*.js" // If you use classes in JS
    ],
    theme: {
        extend: {
            // We will add custom colors/fonts here later
        },
    },
    plugins: [],
}
