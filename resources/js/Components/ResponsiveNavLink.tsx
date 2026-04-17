import { InertiaLinkProps, Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}: InertiaLinkProps & { active?: boolean }) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-5 py-2 pe-4 ps-3 ${
                active
                    ? 'border-brutal-blue bg-brutal-yellow text-black font-black uppercase'
                    : 'border-transparent text-black font-bold uppercase hover:border-black hover:bg-brutal-yellow'
            } text-base focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
