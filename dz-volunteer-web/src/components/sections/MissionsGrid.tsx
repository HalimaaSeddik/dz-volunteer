import React from 'react';
import { MissionCard } from './MissionCard';
import { missions } from '../../data/missions';

export const MissionsGrid: React.FC<{ onNavigateToMissionDetails?: (id: string) => void }> = ({ onNavigateToMissionDetails }) => {
    return (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {missions.map((mission) => (
                    <MissionCard
                        key={mission.id}
                        mission={mission}
                        onReadMore={() => onNavigateToMissionDetails?.(mission.id)}
                    />
                ))}
            </div>
        </section>
    );
};
