import { PropsWithChildren, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Zap, Menu, TestTube, Clock } from 'lucide-react';
import Dropdown from '@/Components/Dropdown';
import Sidebar from '@/Components/dashboard/Sidebar';
import ManilaClock from '@/Components/dashboard/ManilaClock';
import BreaktimePopup from '@/Components/dashboard/BreaktimePopup';
import BreakReminderPopup from '@/Components/dashboard/BreakReminderPopup';
import MealSuggestionPopup from '@/Components/dashboard/MealSuggestionPopup';
import { useBreaktimeChecker } from '@/hooks/useBreaktimeChecker';
import { useBreakReminderChecker } from '../hooks/useBreakReminderChecker';

interface DashboardLayoutProps {
    currentPage: string;
}

export default function DashboardLayout({
    currentPage,
    children,
}: PropsWithChildren<DashboardLayoutProps>) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { showBreaktime, triggerBreaktime, closeBreaktime } = useBreaktimeChecker();
    const { showBreakReminder, triggerBreakReminder, closeBreakReminder } = useBreakReminderChecker();
    const [showMealSuggestion, setShowMealSuggestion] = useState(false);

    const handleBreaktimeClose = () => {
        closeBreaktime();
        // Show meal suggestion popup after breaktime popup closes
        setTimeout(() => {
            setShowMealSuggestion(true);
        }, 300); // Small delay for smooth transition
    };

    const handleMealSuggestionClose = () => {
        setShowMealSuggestion(false);
    };

    return (
        <div className="min-h-screen bg-brutal-cream flex">
            {/* Sidebar - Desktop (Full Height, Fixed Width) */}
            <aside className="hidden lg:block w-64 bg-white border-r-5 border-black flex-shrink-0">
                <div className="sticky top-0 h-screen overflow-y-auto">
                    <Sidebar
                        currentPage={currentPage}
                        isOpen={true}
                        onClose={() => {}}
                    />
                </div>
            </aside>

            {/* Main Area (Header + Content) */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="h-16 bg-white border-b-5 border-black shadow-brutal flex-shrink-0">
                    <div className="h-full px-4 sm:px-6 flex items-center justify-between">
                        {/* Mobile: Hamburger + Logo */}
                        <div className="flex items-center gap-4 lg:hidden">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="border-3 border-black bg-white p-2 shadow-brutal hover:bg-brutal-yellow transition-colors"
                            >
                                <Menu className="h-6 w-6 text-black" />
                            </button>

                            <Link href={route('dashboard')} className="flex items-center gap-3 group">
                                <div className="border-4 border-black bg-brutal-yellow p-2 shadow-brutal transition-all duration-100 group-hover:shadow-brutal-hover group-hover:translate-x-[-2px] group-hover:translate-y-[-2px]">
                                    <Zap className="h-6 w-6 text-black" />
                                </div>
                                <span className="hidden sm:block text-lg font-black uppercase text-black">
                                    Beat Energy Gap
                                </span>
                            </Link>
                        </div>

                        {/* Desktop: Empty left side (logo is in sidebar) */}
                        <div className="hidden lg:block"></div>

                        {/* Right: Test Buttons + User Menu */}
                        <div className="flex items-center gap-2 ml-auto">
                            {/* Test Sleep Button - 😈💤 DANGER ZONE 💤😈 */}
                            <button
                                onClick={async () => {
                                    if (confirm('⚠️ WARNING: This will actually put your PC to sleep! Save your work first! Continue?')) {
                                        try {
                                            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
                                            const response = await fetch('/api/system/sleep', {
                                                method: 'POST',
                                                headers: {
                                                    'Content-Type': 'application/json',
                                                    'X-CSRF-TOKEN': csrfToken || '',
                                                },
                                            });
                                            const result = await response.json();
                                            alert(result.message);
                                        } catch (error) {
                                            alert('Error: ' + error);
                                        }
                                    }
                                }}
                                className="border-3 border-black bg-red-600 text-white px-2 py-2 font-black uppercase text-xs shadow-brutal hover:shadow-brutal-hover transition-all duration-100 hover:translate-x-[-1px] hover:translate-y-[-1px] flex items-center gap-1"
                                title="💀 DANGER: Test Sleep Command 💀"
                            >
                                <span className="text-xs">💤</span>
                                <span className="hidden sm:inline text-xs">SLEEP</span>
                            </button>

                            {/* Test Break Reminder Button */}
                            <button
                                onClick={triggerBreakReminder}
                                className="border-3 border-black bg-brutal-orange text-white px-2 py-2 font-black uppercase text-xs shadow-brutal hover:shadow-brutal-hover transition-all duration-100 hover:translate-x-[-1px] hover:translate-y-[-1px] flex items-center gap-1"
                                title="Test Break Reminder Popup"
                            >
                                <Clock className="h-3 w-3" />
                                <span className="hidden sm:inline text-xs">BREAK</span>
                            </button>

                            {/* Test Breaktime Button */}
                            <button
                                onClick={triggerBreaktime}
                                className="border-3 border-black bg-brutal-purple text-white px-2 py-2 font-black uppercase text-xs shadow-brutal hover:shadow-brutal-hover transition-all duration-100 hover:translate-x-[-1px] hover:translate-y-[-1px] flex items-center gap-1"
                                title="Test 5 PM Breaktime Popup"
                            >
                                <TestTube className="h-3 w-3" />
                                <span className="hidden sm:inline text-xs">5PM</span>
                            </button>

                            <Dropdown>
                                <Dropdown.Trigger>
                                    <span className="inline-flex">
                                        <button
                                            type="button"
                                            className="inline-flex items-center border-3 border-black rounded-none bg-brutal-yellow px-3 py-2 text-sm font-black uppercase text-black shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active focus:outline-none"
                                        >
                                            {user.name}

                                            <svg
                                                className="-me-0.5 ms-2 h-4 w-4"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </button>
                                    </span>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>
                                        Profile
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                    >
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-auto">
                    <div className="p-6 sm:p-8">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="lg:hidden fixed top-0 left-0 bottom-0 w-64 bg-white border-r-5 border-black overflow-y-auto z-50">
                        <Sidebar
                            currentPage={currentPage}
                            isOpen={sidebarOpen}
                            onClose={() => setSidebarOpen(false)}
                        />
                    </div>
                </>
            )}

            {/* Breaktime Popup */}
            <BreaktimePopup isOpen={showBreaktime} onClose={handleBreaktimeClose} />

            {/* Break Reminder Popup */}
            <BreakReminderPopup isOpen={showBreakReminder} onClose={closeBreakReminder} />

            {/* Meal Suggestion Popup */}
            <MealSuggestionPopup isOpen={showMealSuggestion} onClose={handleMealSuggestionClose} />
        </div>
    );
}
