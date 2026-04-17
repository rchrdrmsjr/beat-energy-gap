import { LabelHTMLAttributes } from 'react';

export default function BrutalLabel({
    value,
    className = '',
    children,
    ...props
}: LabelHTMLAttributes<HTMLLabelElement> & { value?: string }) {
    return (
        <label
            {...props}
            className={`block text-sm font-black uppercase text-black mb-2 tracking-wide ${className}`}
        >
            {value ? value : children}
        </label>
    );
}
