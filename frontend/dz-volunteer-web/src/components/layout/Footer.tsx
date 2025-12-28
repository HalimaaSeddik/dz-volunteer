import React from 'react';
import { Logo } from '../ui/Logo';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-primary-dark text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <Logo className="text-white" />
                    </div>

                    <div className="flex space-x-6 mb-4 md:mb-0">
                        <a href="#" className="hover:text-gray-200 text-sm font-medium">About us</a>
                        <a href="#" className="hover:text-gray-200 text-sm font-medium">Missions</a>
                        <a href="#" className="hover:text-gray-200 text-sm font-medium">Organisations</a>
                    </div>

                    <div className="flex space-x-4">
                        {/* Social Icons Placeholders */}
                        <a href="#" className="bg-white text-primary-dark p-1 rounded-sm hover:bg-gray-100 transition-colors">
                            <span className="sr-only">Facebook</span>
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </a>
                        <a href="#" className="bg-white text-primary-dark p-1 rounded-sm hover:bg-gray-100 transition-colors">
                            <span className="sr-only">Instagram</span>
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect></svg>
                        </a>
                        <a href="#" className="bg-white text-primary-dark p-1 rounded-sm hover:bg-gray-100 transition-colors">
                            <span className="sr-only">LinkedIn</span>
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                        </a>
                        <a href="#" className="bg-white text-primary-dark p-1 rounded-sm hover:bg-gray-100 transition-colors">
                            <span className="sr-only">Twitter/X</span>
                            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                        </a>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/20 text-center">
                    <p className="text-xs text-white/60">© 2023 All rights reserved</p>
                </div>
            </div>
        </footer>
    );
};
