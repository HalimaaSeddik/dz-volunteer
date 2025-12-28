import React from 'react';
import { SearchInput } from '../ui/SearchInput';

export const Hero: React.FC = () => {
    return (
        <div className="relative bg-primary overflow-hidden">
            {/* Background Overlay/Image simulation */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark opacity-90"></div>
                {/* We can add a subtle background image here if needed, sticking to CSS gradient for now as in the design it matches the brand color */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center text-center">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8">
                    Find your next mission
                </h1>
                <SearchInput />
            </div>
        </div>
    );
};
