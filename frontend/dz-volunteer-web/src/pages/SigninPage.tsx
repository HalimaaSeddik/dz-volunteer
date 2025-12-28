import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Input } from '../components/ui/Input';
import Button from '../components/ui/Button';

interface SigninPageProps {
    onNavigateToSignup: () => void;
    onNavigateToForgotPassword: () => void;
}

type UserType = 'volunteer' | 'organisation';

export const SigninPage: React.FC<SigninPageProps> = ({ onNavigateToSignup, onNavigateToForgotPassword }) => {
    const [userType, setUserType] = useState<UserType>('volunteer');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        password: '',
    });

    const [attemptCount, setAttemptCount] = useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setAttemptCount(prev => prev + 1);

        // Logic to visually indicate failure or success would go here
        console.log("Sign in attempt", attemptCount + 1, formData);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Header simple />

            <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Sign in</h1>

                {/* User Type Toggle */}
                <div className="flex bg-white border border-gray-200 rounded-lg p-1 mb-12 shadow-sm">
                    <button
                        onClick={() => setUserType('volunteer')}
                        className={`px-8 py-2 rounded-md text-sm font-medium transition-colors ${userType === 'volunteer'
                            ? 'bg-primary text-white'
                            : 'text-gray-500 hover:text-gray-900'
                            }`}
                    >
                        volunteer
                    </button>
                    <button
                        onClick={() => setUserType('organisation')}
                        className={`px-8 py-2 rounded-md text-sm font-medium transition-colors ${userType === 'organisation'
                            ? 'bg-primary text-white'
                            : 'text-gray-500 hover:text-gray-900'
                            }`}
                    >
                        organisation
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-6">
                    <Input
                        label="First Name"
                        name="firstName"
                        placeholder="Your first name"
                        value={formData.firstName}
                        onChange={handleChange}
                    />
                    <Input
                        label="Last Name"
                        name="lastName"
                        placeholder="Your last name"
                        value={formData.lastName}
                        onChange={handleChange}
                    />
                    <div>
                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="your Password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        {/* Conditional Forgot Password Link */}
                        {attemptCount > 2 && (
                            <div className="mt-2 text-right">
                                <button
                                    type="button"
                                    onClick={onNavigateToForgotPassword}
                                    className="text-sm text-red-600 hover:underline"
                                >
                                    Forgot password?
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="pt-6 flex flex-row items-center justify-between">
                        <Button
                            type="submit"
                            className="px-12 py-3"
                        >
                            Sign in
                        </Button>

                        <button
                            type="button"
                            onClick={onNavigateToSignup}
                            className="text-xs sm:text-sm text-primary hover:text-primary-dark hover:underline"
                        >
                            you dont have a count ? sign up
                        </button>
                    </div>
                </form>
            </main>

            <Footer />
        </div>
    );
};
