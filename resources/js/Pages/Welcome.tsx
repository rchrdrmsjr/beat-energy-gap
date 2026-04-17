import { Head } from '@inertiajs/react';
import LandingNav from '@/Components/landing/LandingNav';
import HeroSection from '@/Components/landing/HeroSection';
import SocialProofBar from '@/Components/landing/SocialProofBar';
import ProblemSection from '@/Components/landing/ProblemSection';
import SolutionSection from '@/Components/landing/SolutionSection';
import HowItWorksSection from '@/Components/landing/HowItWorksSection';
import TestimonialsSection from '@/Components/landing/TestimonialsSection';
import CTASection from '@/Components/landing/CTASection';
import FAQSection from '@/Components/landing/FAQSection';
import LandingFooter from '@/Components/landing/LandingFooter';

export default function Welcome() {
    return (
        <>
            <Head title="Beat the Energy Gap - Wellness Dashboard for Better Workdays">
                <meta
                    name="description"
                    content="Stop burning out. Start crushing it. Track your focus, time your breaks, and boost your energy with our brutal wellness dashboard."
                />
            </Head>

            {/* Navigation */}
            <LandingNav />

            {/* Hero Section */}
            <HeroSection />

            {/* Social Proof */}
            <SocialProofBar />

            {/* Problem Section */}
            <ProblemSection />

            {/* Solution Section */}
            <div id="features">
                <SolutionSection />
            </div>

            {/* How It Works */}
            <div id="how-it-works">
                <HowItWorksSection />
            </div>

            {/* Testimonials */}
            <div id="testimonials">
                <TestimonialsSection />
            </div>

            {/* CTA Section */}
            <CTASection />

            {/* FAQ */}
            <FAQSection />

            {/* Footer */}
            <LandingFooter />
        </>
    );
}
