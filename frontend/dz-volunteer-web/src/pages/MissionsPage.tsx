import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { MissionsGrid } from '../components/sections/MissionsGrid';

export const MissionsPage: React.FC<{
    onNavigateToSignin?: () => void;
    onNavigateToMissions?: () => void;
    onNavigateToMissionDetails?: (id: string) => void;
}> = ({ onNavigateToSignin, onNavigateToMissions, onNavigateToMissionDetails }) => {
    return (
        <div className="min-h-screen flex flex-col bg-white font-sans">
            <Header
                onNavigateToSignin={onNavigateToSignin}
                onNavigateToMissions={onNavigateToMissions}
            />

            <main className="flex-grow pt-16">
                <Hero />
                <MissionsGrid onNavigateToMissionDetails={onNavigateToMissionDetails} />
            </main>

            <Footer />
        </div>
    );
};
