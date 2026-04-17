import { ButtonHTMLAttributes } from 'react';

export default function BrutalButton({
    className = '',
    disabled,
    children,
    variant = 'primary',
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary';
}) {
    const baseClasses = `
        w-full
        border-4 border-black
        rounded-none
        font-black
        uppercase
        px-6 py-4
        text-lg
        shadow-brutal
        transition-all duration-100
        disabled:opacity-50
        disabled:cursor-not-allowed
        focus:outline-none
    `;

    const variantClasses = {
        primary: `
            bg-brutal-blue
            text-white
            hover:shadow-brutal-hover
            hover:translate-x-[-2px]
            hover:translate-y-[-2px]
            active:shadow-brutal-active
            active:translate-x-[2px]
            active:translate-y-[2px]
        `,
        secondary: `
            bg-white
            text-black
            hover:bg-brutal-yellow
            hover:shadow-brutal-hover
            hover:translate-x-[-2px]
            hover:translate-y-[-2px]
            active:shadow-brutal-active
            active:translate-x-[2px]
            active:translate-y-[2px]
        `,
    };

    return (
        <button
            {...props}
            className={`${baseClasses} ${variantClasses[variant]} ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
