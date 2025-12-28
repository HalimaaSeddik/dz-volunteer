import React from 'react';

interface DashboardItemProps {
    logo: string;
    organization: string;
    location: string;
    statusMessage: string;
}

export const DashboardItem: React.FC<DashboardItemProps> = ({
    logo,
    organization,
    location,
    statusMessage,
}) => {
    return (
        <div className="flex items-center justify-between py-6 border-b border-gray-100 last:border-0">
            <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                    <img
                        src={logo}
                        alt={`${organization} logo`}
                        className="w-12 h-12 object-contain"
                    />
                </div>
                <div className="flex flex-col">
                    <h3 className="text-gray-900 font-bold text-sm mb-1">
                        {organization}
                    </h3>
                    <div className="flex items-center text-gray-500 text-xs">
                        <svg
                            className="w-3 h-3 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                        </svg>
                        {location}
                    </div>
                </div>
            </div>

            <div className="text-gray-600 text-sm font-medium">
                {statusMessage}
            </div>

        </div>
    );
};
