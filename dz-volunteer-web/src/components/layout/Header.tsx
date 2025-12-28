import React, { useState } from 'react';
import Button from '../ui/Button';
import { Logo } from '../ui/Logo';

export const Header: React.FC<{ user?: { name: string; avatar?: string }; simple?: boolean; onNavigateToSignin?: () => void; onNavigateToMissions?: () => void }> = ({ user, simple = false, onNavigateToSignin, onNavigateToMissions }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { label: 'About us', href: '#' },
        { label: 'Missions', href: '#' },
        { label: 'Organisations', href: '#' },
    ];

    return (
        <header className="fixed w-full bg-white z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center text-primary">
                        <Logo />
                    </div>

                    {!simple && (
                        <>
                            {/* Desktop Nav */}
                            <nav className="hidden md:flex space-x-8">
                                {navLinks.map((link) => (
                                    <button
                                        key={link.label}
                                        onClick={link.label === 'Missions' ? onNavigateToMissions : undefined}
                                        className="text-gray-700 hover:text-primary px-3 py-2 text-sm font-bold transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                ))}
                            </nav>

                            <div className="hidden md:flex items-center">
                                {user ? (
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                            {user.avatar ? (
                                                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                                            ) : (
                                                <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">{user.name}</span>
                                    </div>
                                ) : (
                                    <Button onClick={onNavigateToSignin}>sign in</Button>
                                )}
                            </div>

                            {/* Mobile menu button */}
                            <div className="md:hidden">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
                                >
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        {isMenuOpen ? (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        ) : (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                        )}
                                    </svg>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {!simple && isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => {
                                    if (link.label === 'Missions') onNavigateToMissions?.();
                                    setIsMenuOpen(false);
                                }}
                                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                            >
                                {link.label}
                            </button>
                        ))}
                        <div className="pt-4 px-3">
                            {user ? (
                                <div className="flex items-center gap-3 py-2">
                                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                                        <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                                </div>
                            ) : (
                                <Button fullWidth onClick={onNavigateToSignin}>sign in</Button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};
