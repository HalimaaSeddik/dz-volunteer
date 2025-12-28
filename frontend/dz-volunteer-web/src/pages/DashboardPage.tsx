import React from 'react';
import { Header } from '../components/layout/Header';
import { DashboardItem } from '../components/sections/DashboardItem';

import logo1 from '../assets/images/logo .png'; // Note: filename has a space based on directory listing
import logo2 from '../assets/images/logo2.png';

export const DashboardPage: React.FC<{ onNavigateToProfile: () => void; onNavigateToMissions?: () => void }> = ({ onNavigateToProfile, onNavigateToMissions }) => {
    // Mock user data
    const user = {
        name: 'Zebabdja Amel',
        // No avatar in the design, just the name and default icon
    };

    const dashboardItems = [
        {
            id: 1,
            logo: logo1,
            organization: 'Algerian Red Crescent',
            location: 'Alger',
            statusMessage: "All that's left for you to do is recommend this association"
        },
        {
            id: 2,
            logo: logo1,
            organization: 'Algerian Red Crescent',
            location: 'Alger',
            statusMessage: 'Well done! mission accomplished'
        },
        {
            id: 3,
            logo: logo2,
            organization: 'National Association for Voluntary Work',
            location: 'Alger',
            statusMessage: 'Well done! mission accomplished'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Header user={user} onNavigateToMissions={onNavigateToMissions} />

            <main className="pt-16">
                {/* Tabs Section */}
                <div className="w-full bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex w-full">
                            {/* Active Tab - Green */}
                            <button className="flex-1 bg-green-700 text-white py-4 text-center font-bold text-lg flex items-center justify-center gap-2 relative">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                                My dashboard
                            </button>

                            {/* Inactive Tab - Beige */}
                            <button
                                onClick={onNavigateToProfile}
                                className="flex-1 bg-[#F5F5DC] text-gray-800 py-4 text-center font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#ebebcf] transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                My profile
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-6 md:p-8">
                        {dashboardItems.map((item) => (
                            <DashboardItem
                                key={item.id}
                                logo={item.logo}
                                organization={item.organization}
                                location={item.location}
                                statusMessage={item.statusMessage}
                            />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};
