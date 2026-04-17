export default function SocialProofBar() {
    const stats = [
        { number: '10,000+', label: 'Users', sublabel: 'Beating the energy gap daily' },
        { number: '50,000+', label: 'Sessions', sublabel: 'Pomodoros completed this week' },
        { number: '87%', label: 'Report', sublabel: 'Higher energy levels' },
    ];

    return (
        <section className="bg-brutal-cream border-b-5 border-black py-12 sm:py-16">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className={`border-5 border-black p-6 shadow-brutal text-center ${
                                index === 0 ? 'bg-brutal-blue' :
                                index === 1 ? 'bg-brutal-green' :
                                'bg-brutal-orange'
                            }`}
                        >
                            <p className={`text-5xl sm:text-6xl font-black mb-2 ${
                                index === 0 ? 'text-white' :
                                index === 1 ? 'text-black' :
                                'text-white'
                            }`}>
                                {stat.number}
                            </p>
                            <p className={`text-xl font-black uppercase mb-1 ${
                                index === 0 ? 'text-white' :
                                index === 1 ? 'text-black' :
                                'text-white'
                            }`}>
                                {stat.label}
                            </p>
                            <p className={`text-sm font-bold ${
                                index === 0 ? 'text-white' :
                                index === 1 ? 'text-black' :
                                'text-white'
                            }`}>
                                {stat.sublabel}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
