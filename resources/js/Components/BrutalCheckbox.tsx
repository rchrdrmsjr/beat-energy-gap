import { InputHTMLAttributes } from 'react';

export default function BrutalCheckbox({
    className = '',
    ...props
}: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            type="checkbox"
            className={`
                w-5 h-5
                border-3 border-black
                rounded-none
                text-brutal-blue
                bg-white
                focus:ring-0
                focus:ring-offset-0
                shadow-brutal-sm
                cursor-pointer
                transition-all duration-100
                hover:shadow-brutal
                hover:translate-x-[-1px]
                hover:translate-y-[-1px]
                ${className}
            `}
        />
    );
}
