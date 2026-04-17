import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import SlotMachine from '@/Components/lunch/SlotMachine';

export default function Lunch() {
    return (
        <DashboardLayout currentPage="lunch">
            <Head title="Lunch Slot Machine" />

            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-black text-black uppercase mb-3">
                    🎰 LUNCH SLOT MACHINE
                </h1>
                <p className="text-lg font-bold text-black">
                    Spin each slot to discover your perfect meal!
                </p>
            </div>

            {/* Slot Machine Content */}
            <div className="border-5 border-black bg-white p-6 sm:p-8 shadow-brutal-lg">
                <SlotMachine />
            </div>
        </DashboardLayout>
    );
}
