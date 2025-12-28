import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Input } from '../components/ui/Input';
import Button from '../components/ui/Button';

export const ResetPasswordPage: React.FC<{ onNavigateToSignin?: () => void }> = ({ onNavigateToSignin }) => {
    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Validation logic could go here
        console.log("Password reset submitted", formData);
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Header simple />

            <main className="flex-grow pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center">
                <div className="w-full max-w-lg">
                    <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">Reset password</h1>

                    {!isSubmitted ? (
                        <form onSubmit={handleSubmit} className="w-full space-y-6">
                            <Input
                                label="New password"
                                name="newPassword"
                                type="password"
                                placeholder="your new password"
                                value={formData.newPassword}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Re-enter password"
                                name="confirmPassword"
                                type="password"
                                placeholder="renter the new password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />

                            <div className="pt-4 flex justify-start">
                                <Button
                                    type="submit"
                                    className="px-8 py-3 bg-green-700 hover:bg-green-800"
                                >
                                    Change password
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center text-green-800">
                            <p className="font-medium text-lg mb-2">Password Changed Successfully</p>
                            <p className="text-sm">Your password has been updated.</p>
                            <button
                                onClick={onNavigateToSignin}
                                className="mt-6 px-6 py-2 bg-green-700 text-white rounded-md hover:bg-green-800 transition-colors text-sm font-medium"
                            >
                                Back to Sign in
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};
