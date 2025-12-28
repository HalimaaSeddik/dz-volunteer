import React from 'react';
import type { Mission } from '../../types';

interface MissionCardProps {
    mission: Mission;
    onReadMore?: () => void;
}

export const MissionCard: React.FC<MissionCardProps> = ({ mission, onReadMore }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
            <div className="h-48 overflow-hidden">
                <img
                    src={mission.imageUrl}
                    alt={mission.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{mission.title}</h3>
                <p className="text-sm text-gray-600 mb-4 flex-grow">{mission.description}</p>
                <div className="flex justify-end mt-auto">
                    <button
                        onClick={onReadMore}
                        className="text-primary hover:text-primary-dark font-medium text-sm underline decoration-1 underline-offset-2"
                    >
                        read more
                    </button>
                </div>
            </div>
        </div>
    );
};
