import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Target, Timer, Coffee, Utensils } from 'lucide-react';
import { ReactNode } from 'react';

interface WellnessTabsProps {
    focusContent: ReactNode;
    pomodoroContent: ReactNode;
    breakContent: ReactNode;
    lunchContent: ReactNode;
}

export default function WellnessTabs({
    focusContent,
    pomodoroContent,
    breakContent,
    lunchContent,
}: WellnessTabsProps) {
    return (
        <Tabs defaultValue="focus" className="w-full">
            {/* Tab Navigation */}
            <TabsList className="grid w-full grid-cols-2 gap-3 bg-transparent p-0 sm:grid-cols-4">
                <TabsTrigger
                    value="focus"
                    className="flex items-center gap-2 border-4 border-black rounded-none bg-wellness-green px-3 py-3 text-sm font-black text-black uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active data-[state=active]:bg-black data-[state=active]:text-wellness-green data-[state=active]:shadow-brutal-green sm:px-4"
                >
                    <Target className="h-4 w-4" />
                    <span className="hidden sm:inline">FOCUS</span>
                </TabsTrigger>

                <TabsTrigger
                    value="pomodoro"
                    className="flex items-center gap-2 border-4 border-black rounded-none bg-wellness-blue px-3 py-3 text-sm font-black text-white uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active data-[state=active]:bg-black data-[state=active]:text-wellness-blue data-[state=active]:shadow-brutal-blue sm:px-4"
                >
                    <Timer className="h-4 w-4" />
                    <span className="hidden sm:inline">POMO</span>
                </TabsTrigger>

                <TabsTrigger
                    value="break"
                    className="flex items-center gap-2 border-4 border-black rounded-none bg-wellness-orange px-3 py-3 text-sm font-black text-white uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active data-[state=active]:bg-black data-[state=active]:text-wellness-orange data-[state=active]:shadow-brutal-orange sm:px-4"
                >
                    <Coffee className="h-4 w-4" />
                    <span className="hidden sm:inline">BREAK</span>
                </TabsTrigger>

                <TabsTrigger
                    value="lunch"
                    className="flex items-center gap-2 border-4 border-black rounded-none bg-wellness-purple px-3 py-3 text-sm font-black text-white uppercase shadow-brutal brutal-hover hover:shadow-brutal-hover active:shadow-brutal-active data-[state=active]:bg-black data-[state=active]:text-wellness-purple data-[state=active]:shadow-brutal-purple sm:px-4"
                >
                    <Utensils className="h-4 w-4" />
                    <span className="hidden sm:inline">LUNCH</span>
                </TabsTrigger>
            </TabsList>

            {/* Tab Content */}
            <div className="mt-6">
                <TabsContent value="focus" className="mt-0 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
                    {focusContent}
                </TabsContent>

                <TabsContent value="pomodoro" className="mt-0 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
                    {pomodoroContent}
                </TabsContent>

                <TabsContent value="break" className="mt-0 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
                    {breakContent}
                </TabsContent>

                <TabsContent value="lunch" className="mt-0 animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
                    {lunchContent}
                </TabsContent>
            </div>
        </Tabs>
    );
}
