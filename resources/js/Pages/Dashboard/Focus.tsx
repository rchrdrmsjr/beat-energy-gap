import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import FocusSection from '@/Components/wellness/FocusSection';

export default function Focus() {
    return (
        <DashboardLayout currentPage="focus">
            <Head title="Focus" />

            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-black text-black uppercase mb-3">
                    🎯 FOCUS
                </h1>
                <p className="text-lg font-bold text-black">
                    Start your day with intention
                </p>
            </div>

            {/* Focus Content */}
            <div className="border-5 border-black bg-white p-8 shadow-brutal-lg">
                <FocusSection />
            </div>
        </DashboardLayout>
    );
}
