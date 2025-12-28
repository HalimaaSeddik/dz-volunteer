import { Header } from '../components/layout/Header';

interface ProfilePageProps {
    onNavigateToDashboard: () => void;
    onNavigateToMissions?: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigateToDashboard, onNavigateToMissions }) => {
    // Mock user data
    const user = {
        name: 'Zebabdja Amel',
        avatar: undefined, // Placeholder for now or use a default image path if available
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Header user={user} onNavigateToMissions={onNavigateToMissions} />

            <main className="pt-16">
                {/* Tabs Section */}
                <div className="w-full bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex w-full">
                            {/* Inactive Tab - Dashboard (Beige) */}
                            <button
                                onClick={onNavigateToDashboard}
                                className="flex-1 bg-[#F5F5DC] text-gray-800 py-4 text-center font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#ebebcf] transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                                My dashboard
                            </button>

                            {/* Active Tab - Profile (Green) */}
                            <button className="flex-1 bg-green-700 text-white py-4 text-center font-bold text-lg flex items-center justify-center gap-2 relative">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                My profile
                            </button>
                        </div>
                    </div>
                </div>

                {/* Profile Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="bg-white rounded-sm shadow-sm border border-gray-100 p-8 space-y-8">

                        {/* Avatar Section */}
                        <div className="flex items-center gap-6 pb-8 border-b border-gray-100">
                            <div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                <svg className="h-12 w-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <button className="bg-green-700 hover:bg-green-800 text-white font-medium py-2 px-6 rounded-md transition-colors">
                                Upload new photo
                            </button>
                        </div>

                        {/* Personal Informations */}
                        <div className="border border-gray-200 rounded-md p-6">
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Personal informations</h3>
                                <button className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-medium py-1.5 px-4 rounded-md transition-colors">
                                    Edit
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">First name</p>
                                    <p className="font-semibold text-gray-900">zebabdja</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">last name</p>
                                    <p className="font-semibold text-gray-900">Amel</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Email</p>
                                    <p className="font-semibold text-gray-900">amelamel55@gmail.com</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Address</p>
                                    <p className="font-semibold text-gray-900">alger</p>
                                </div>
                            </div>
                        </div>

                        {/* Motivation */}
                        <div className="border border-gray-200 rounded-md p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900">Motivation</h3>
                                <button className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-medium py-1.5 px-4 rounded-md transition-colors">
                                    Edit
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                                I am motivated to volunteer because I strongly believe in giving back to the community and making a positive impact on people's lives. Volunteering allows me to use my skills, learn new ones, and contribute to meaningful causes while gaining valuable experience. I am committed, responsible, and eager to support initiatives that promote solidarity, inclusion, and social development.
                            </p>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};
