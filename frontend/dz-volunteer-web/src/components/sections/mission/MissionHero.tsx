import React from 'react';
import logo from '../../../assets/images/logo .png';

const MissionHero: React.FC = () => {
    return (
        <div className="bg-primary w-full py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-6">

                {/* Logo image uniquement */}
                <img
                    src={logo}
                    alt="Algerian Red Crescent Logo"
                    className="h-32 w-32 object-contain flex-shrink-0"
                />

                <div className="text-white text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                        Driver for persons with disabilities
                    </h1>
                    <p className="text-lg opacity-90">Algerian Red Crescent</p>
                </div>

            </div>
        </div>
    );
};

export default MissionHero;
