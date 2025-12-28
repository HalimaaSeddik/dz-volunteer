import React, { useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import MissionHero from '../components/sections/mission/MissionHero';
import MissionSidebar from '../components/sections/mission/MissionSidebar';
import MissionContent from '../components/sections/mission/MissionContent';
import RelatedMissions from '../components/sections/mission/RelatedMissions';

export const MissionDetailsPage: React.FC<{
    onNavigateToSignin?: () => void;
    onNavigateToMissions?: () => void;
}> = ({ onNavigateToSignin, onNavigateToMissions }) => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen flex flex-col bg-white font-sans">
            <Header onNavigateToSignin={onNavigateToSignin} onNavigateToMissions={onNavigateToMissions} />

            <main className="flex-grow pt-16">
                <MissionHero />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                        {/* Main Content Column */}
                        <div className="flex-1 order-2 lg:order-1">
                            <MissionContent />
                        </div>

                        {/* Sidebar Column */}
                        <div className="w-full lg:w-[380px] flex-shrink-0 order-1 lg:order-2">
                            <div className="sticky top-24">
                                <MissionSidebar />
                            </div>
                        </div>
                    </div>

                    <RelatedMissions />
                </div>
            </main>

            <Footer />
        </div>
    );
};
