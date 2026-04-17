export default function AnimatedShapes({ color = 'blue' }: { color?: 'blue' | 'green' | 'orange' | 'purple' | 'yellow' }) {
    const colorClasses = {
        blue: 'bg-brutal-blue',
        green: 'bg-brutal-green',
        orange: 'bg-brutal-orange',
        purple: 'bg-brutal-purple',
        yellow: 'bg-brutal-yellow',
    };

    return (
        <>
            {/* Shape 1 - Top Left */}
            <div
                className={`absolute top-10 left-10 w-16 h-16 ${colorClasses[color]} border-4 border-black shadow-brutal animate-float`}
                style={{ animationDelay: '0s', animationDuration: '6s' }}
            />
            
            {/* Shape 2 - Top Right */}
            <div
                className={`absolute top-20 right-20 w-20 h-20 ${colorClasses.orange} border-4 border-black shadow-brutal rotate-12 animate-float`}
                style={{ animationDelay: '1s', animationDuration: '8s' }}
            />
            
            {/* Shape 3 - Middle Left */}
            <div
                className={`absolute top-1/2 left-20 w-12 h-12 ${colorClasses.purple} border-4 border-black shadow-brutal -rotate-12 animate-float`}
                style={{ animationDelay: '2s', animationDuration: '7s' }}
            />
            
            {/* Shape 4 - Bottom Right */}
            <div
                className={`absolute bottom-20 right-10 w-24 h-24 ${colorClasses.yellow} border-4 border-black shadow-brutal rotate-45 animate-float`}
                style={{ animationDelay: '0.5s', animationDuration: '9s' }}
            />
            
            {/* Shape 5 - Bottom Left */}
            <div
                className={`absolute bottom-32 left-32 w-14 h-14 ${colorClasses.green} border-4 border-black shadow-brutal -rotate-6 animate-float`}
                style={{ animationDelay: '1.5s', animationDuration: '7.5s' }}
            />
        </>
    );
}
