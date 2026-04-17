import { InertiaLinkProps, Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}: InertiaLinkProps & { active: boolean }) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-4 px-1 pt-1 text-sm font-black uppercase leading-5 focus:outline-none ' +
                (active
                    ? 'border-brutal-blue text-black'
                    : 'border-transparent text-black hover:border-black') +
                ' ' + className
            }
        >
            {children}
        </Link>
    );
}
