import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Input } from '../components/ui/Input';
import Button from '../components/ui/Button';

export const ForgotPasswordPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Reset password for:", email);
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Header simple />

            <main className="flex-grow pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center">
                <div className="w-full max-w-lg text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Forgot your password ?</h1>
                    <p className="text-gray-500 mb-12">
                        Enter your email address and we'll send you a link to reset it
                    </p>

                    {!isSubmitted ? (
                        <form onSubmit={handleSubmit} className="w-full text-left space-y-8">
                            <Input
                                label="Email"
                                name="email"
                                type="email"
                                placeholder="Type of your organisation"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                            <div className="flex justify-start">
                                <Button
                                    type="submit"
                                    className="px-12 py-3"
                                >
                                    Send email
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center text-green-800">
                            <p className="font-medium">Check your email</p>
                            <p className="text-sm mt-1">We have sent a password reset link to {email}</p>
                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="mt-4 text-sm text-green-700 hover:underline"
                            >
                                Try another email
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};
