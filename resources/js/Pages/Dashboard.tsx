import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import WellnessCard from '@/Components/wellness/WellnessCard';
import WellnessHeader from '@/Components/layout/WellnessHeader';
import WellnessTabs from '@/Components/wellness/WellnessTabs';
import FocusSection from '@/Components/wellness/FocusSection';
import PomodoroSection from '@/Components/wellness/PomodoroSection';
import BreakSection from '@/Components/wellness/BreakSection';
import LunchSection from '@/Components/wellness/LunchSection';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <Head title="Wellness Dashboard" />

            <div className="min-h-screen bg-bg-primary py-6 sm:py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {/* Wellness Header */}
                    <WellnessHeader />

                    {/* Main Wellness Card with Tabs */}
                    <WellnessCard>
                        <WellnessTabs
                            focusContent={<FocusSection />}
                            pomodoroContent={<PomodoroSection />}
                            breakContent={<BreakSection />}
                            lunchContent={<LunchSection />}
                        />
                    </WellnessCard>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
