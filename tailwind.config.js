import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Geist Variable', 'Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brutal: {
                    green: '#00FF00',
                    blue: '#0000FF',
                    orange: '#FF6B00',
                    purple: '#9D00FF',
                    yellow: '#FFFF00',
                    pink: '#FF00FF',
                    black: '#000000',
                    white: '#FFFFFF',
                    gray: '#808080',
                    cream: '#FFFEF0',
                    lightGray: '#F5F5F5',
                },
                // Keep wellness colors for backward compatibility
                wellness: {
                    green: '#00FF00',
                    blue: '#0000FF',
                    orange: '#FF6B00',
                    purple: '#9D00FF',
                },
                bg: {
                    primary: '#FFFEF0',
                    card: '#FFFFFF',
                },
                text: {
                    primary: '#000000',
                    secondary: '#000000',
                },
                border: {
                    soft: '#000000',
                },
            },
            borderRadius: {
                'brutal': '0px',
                'brutal-sm': '2px',
                // Keep wellness for backward compatibility
                'wellness': '0px',
                'wellness-sm': '0px',
                'wellness-xs': '0px',
            },
            borderWidth: {
                '3': '3px',
                '5': '5px',
                '6': '6px',
                '8': '8px',
            },
            boxShadow: {
                'brutal': '6px 6px 0px #000000',
                'brutal-lg': '8px 8px 0px #000000',
                'brutal-xl': '12px 12px 0px #000000',
                'brutal-sm': '4px 4px 0px #000000',
                'brutal-green': '6px 6px 0px #00FF00',
                'brutal-blue': '6px 6px 0px #0000FF',
                'brutal-orange': '6px 6px 0px #FF6B00',
                'brutal-purple': '6px 6px 0px #9D00FF',
                // Keep wellness for backward compatibility
                'wellness': '6px 6px 0px #000000',
                'wellness-hover': '8px 8px 0px #000000',
            },
        },
    },

    plugins: [forms],
};
