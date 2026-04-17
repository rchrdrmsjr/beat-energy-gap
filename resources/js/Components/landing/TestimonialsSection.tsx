import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
    const testimonials = [
        {
            quote: 'I used to crash every afternoon. Now I actually have energy for my evening workout.',
            author: 'Sarah M.',
            role: 'Software Engineer',
            color: 'bg-brutal-yellow',
        },
        {
            quote: 'The Pomodoro timer changed my life. I get more done in 4 hours than I used to in 8.',
            author: 'Mike T.',
            role: 'Product Manager',
            color: 'bg-brutal-green',
        },
        {
            quote: 'I finally take real breaks. My back pain is gone and I\'m way more productive.',
            author: 'Jessica L.',
            role: 'Designer',
            color: 'bg-brutal-blue',
        },
    ];

    return (
        <section className="bg-white border-b-5 border-black py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase mb-4">
                        REAL PEOPLE. REAL RESULTS.
                    </h2>
                    <p className="text-xl font-bold text-black">
                        Don't take our word for it. Here's what users say:
                    </p>
                </div>
                
                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`border-4 border-black ${testimonial.color} p-8 shadow-brutal transition-all duration-100 hover:shadow-brutal-hover hover:translate-x-[-2px] hover:translate-y-[-2px]`}
                        >
                            {/* Quote Icon */}
                            <Quote className={`h-12 w-12 mb-6 ${
                                testimonial.color === 'bg-brutal-yellow' || testimonial.color === 'bg-brutal-green'
                                ? 'text-black'
                                : 'text-white'
                            }`} />
                            
                            {/* Quote */}
                            <p className={`text-lg font-bold mb-6 leading-relaxed ${
                                testimonial.color === 'bg-brutal-yellow' || testimonial.color === 'bg-brutal-green'
                                ? 'text-black'
                                : 'text-white'
                            }`}>
                                "{testimonial.quote}"
                            </p>
                            
                            {/* Author */}
                            <div className="border-t-3 border-black pt-4">
                                <p className={`text-base font-black uppercase ${
                                    testimonial.color === 'bg-brutal-yellow' || testimonial.color === 'bg-brutal-green'
                                    ? 'text-black'
                                    : 'text-white'
                                }`}>
                                    {testimonial.author}
                                </p>
                                <p className={`text-sm font-bold ${
                                    testimonial.color === 'bg-brutal-yellow' || testimonial.color === 'bg-brutal-green'
                                    ? 'text-black'
                                    : 'text-white'
                                }`}>
                                    {testimonial.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
