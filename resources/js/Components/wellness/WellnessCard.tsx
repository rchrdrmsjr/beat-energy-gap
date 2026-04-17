import { Card, CardContent } from '@/components/ui/card';
import { ReactNode } from 'react';

interface WellnessCardProps {
    children: ReactNode;
}

export default function WellnessCard({ children }: WellnessCardProps) {
    return (
        <Card className="overflow-hidden border-5 border-black rounded-none bg-white shadow-brutal-lg">
            <CardContent className="p-4 sm:p-6">{children}</CardContent>
        </Card>
    );
}
