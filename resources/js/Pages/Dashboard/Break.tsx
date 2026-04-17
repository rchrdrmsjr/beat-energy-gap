import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import BreakSection from '@/Components/wellness/BreakSection';
import BreakTimeSettings from '@/Components/dashboard/BreakTimeSettings';
import { useBreakReminderChecker } from '@/hooks/useBreakReminderChecker';
import { useEffect, useState } from 'react';
import { X, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Break() {
    return (
        <DashboardLayout currentPage="break">
            <Head title="Break Reminder" />

            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-black text-black uppercase mb-3">
                    ☕ BREAK REMINDER
                </h1>
                <p className="text-lg font-bold text-black">
                    Set your break time and never miss a recharge
                </p>
            </div>

            {/* Break Time Settings */}
            <div className="mb-8">
                <BreakTimeSettings />
            </div>

            {/* Break Content */}
            <div className="border-5 border-black bg-white p-8 shadow-brutal-lg">
                <BreakSection />
            </div>
        </DashboardLayout>
    );
}
