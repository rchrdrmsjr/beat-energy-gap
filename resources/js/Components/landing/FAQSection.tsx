import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: 'Is it really free?',
            answer: 'Yes. Free forever for individuals. We\'ll add team plans later, but you\'ll never be forced to upgrade.',
        },
        {
            question: 'Do I need to download anything?',
            answer: 'Nope. It\'s a web app. Works in any browser. No downloads, no installs.',
        },
        {
            question: 'Will this actually help me?',
            answer: 'If you struggle with energy crashes, burnout, or time management—yes. Thousands of users report higher energy and better focus.',
        },
        {
            question: 'How is this different from other productivity apps?',
            answer: 'We focus on wellness, not just productivity. Breaks matter. Lunch matters. Energy matters.',
        },
        {
            question: 'Can I use this with my team?',
            answer: 'Right now it\'s individual-focused. Team features coming soon.',
        },
        {
            question: 'What if I forget to use it?',
            answer: 'That\'s okay. Start small. Even one Pomodoro session a day makes a difference.',
        },
    ];

    return (
        <section className="bg-brutal-cream border-b-5 border-black py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-6">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black uppercase mb-4">
                        QUESTIONS? ANSWERS.
                    </h2>
                    <p className="text-xl font-bold text-black">
                        Everything you need to know:
                    </p>
                </div>
                
                {/* FAQ Items */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-3 border-black bg-white shadow-brutal"
                        >
                            {/* Question Button */}
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left transition-all duration-100 hover:bg-brutal-yellow"
                            >
                                <span className="text-lg font-black text-black uppercase pr-4">
                                    {faq.question}
                                </span>
                                <div className="flex-shrink-0">
                                    {openIndex === index ? (
                                        <Minus className="h-6 w-6 text-black" />
                                    ) : (
                                        <Plus className="h-6 w-6 text-black" />
                                    )}
                                </div>
                            </button>
                            
                            {/* Answer */}
                            {openIndex === index && (
                                <div className="border-t-3 border-black p-6 bg-white">
                                    <p className="text-base font-bold text-black leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
