import Appbar from '@/components/Appbar';
import React from 'react';

export default function layout({ children }: { children: React.ReactNode }) {
    return <div className="relative min-h-screen overflow-hidden">
        <div className="relative">
            <Appbar />
            {children}
        </div>
    </div>
}
