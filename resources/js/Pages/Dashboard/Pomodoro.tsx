import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import PomodoroSection from '@/Components/wellness/PomodoroSection';

export default function Pomodoro() {
    return (
        <DashboardLayout currentPage="pomodoro">
            <Head title="Pomodoro Timer" />

            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-black text-black uppercase mb-3">
                    ⏱️ POMODORO TIMER
                </h1>
                <p className="text-lg font-bold text-black">
                    Work smarter, not longer
                </p>
            </div>

            {/* Pomodoro Content */}
            <div className="border-5 border-black bg-white p-8 shadow-brutal-lg">
                <PomodoroSection />
            </div>
        </DashboardLayout>
    );
}
