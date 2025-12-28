import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Input } from '../components/ui/Input';
import Button from '../components/ui/Button';

interface FormData {
    firstName: string;
    lastName: string;
    birthdate: string;
    gender: string;
    email: string;
    address: string;
    password: string;
}

type UserType = 'volunteer' | 'organisation';

interface SignupPageProps {
    onNavigateToSignin: () => void;
}

export const SignupPage: React.FC<SignupPageProps> = ({ onNavigateToSignin }) => {
    const [userType, setUserType] = useState<UserType>('volunteer');
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        birthdate: '',
        gender: '',
        email: '',
        address: '',
        password: '',
    });

    const [errors, setErrors] = useState<Partial<FormData>>({});

    const getPasswordError = (password: string): string => {
        const issues: string[] = [];
        if (password.length < 8) issues.push("at least 8 characters");
        if (!/[A-Z]/.test(password)) issues.push("uppercase letter");
        if (!/[a-z]/.test(password)) issues.push("lowercase letter");
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) issues.push("punctuation");

        if (issues.length === 0) return "";
        return `Password must contain: ${issues.join(', ')}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user types
        if (errors[name as keyof FormData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: Partial<FormData> = {};

        // Basic required checks
        if (!formData.firstName) newErrors.firstName = "First name is required";
        if (!formData.lastName) newErrors.lastName = "Last name is required";
        if (!formData.email) newErrors.email = "Email is required";

        // Password Validation
        const passwordError = getPasswordError(formData.password);
        if (passwordError) {
            newErrors.password = passwordError;
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        console.log('Form Submitted', { userType, formData });
        alert('Sign up successful!');
    };

    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Header simple />

            <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col items-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Sign up</h1>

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

                <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-8">
                    {/* Personal Informations Section */}
                    <section>
                        <h2 className="text-lg font-semibold text-gray-900 mb-6">Personal informations</h2>
                        <div className="space-y-6">
                            <Input
                                label="First Name"
                                name="firstName"
                                placeholder="Your first name"
                                value={formData.firstName}
                                onChange={handleChange}
                                error={errors.firstName}
                            />
                            <Input
                                label="Last Name"
                                name="lastName"
                                placeholder="Your last name"
                                value={formData.lastName}
                                onChange={handleChange}
                                error={errors.lastName}
                            />
                            <Input
                                label="Birthdate"
                                name="birthdate"
                                type="date" // Simple date input
                                placeholder="your Birthdate"
                                value={formData.birthdate}
                                onChange={handleChange}
                            />
                            <Input
                                label="Gender"
                                name="gender"
                                placeholder="your Gender"
                                value={formData.gender}
                                onChange={handleChange}
                            />
                            <Input
                                label="Email"
                                name="email"
                                type="email"
                                placeholder="your Email"
                                value={formData.email}
                                onChange={handleChange}
                                error={errors.email}
                            />
                            <Input
                                label="Full address"
                                name="address"
                                placeholder="your Full Address"
                                value={formData.address}
                                onChange={handleChange}
                            />
                        </div>
                    </section>

                    {/* Security Section */}
                    <section>
                        <h2 className="text-lg font-semibold text-gray-900 mb-6">security</h2>
                        <div>
                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="your Password"
                                value={formData.password}
                                onChange={handleChange}
                                error={errors.password}
                            />
                            {/* Optional: Real-time password requirements feedback could go here */}
                        </div>
                    </section>

                    <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4">
                        <Button
                            type="submit"
                            className="w-full md:w-auto px-12 py-3"
                        >
                            Sign up
                        </Button>

                        <button
                            type="button"
                            onClick={onNavigateToSignin}
                            className="text-sm text-primary hover:text-primary-dark hover:underline"
                        >
                            New user? Already a users? sign in
                        </button>
                    </div>
                </form>
            </main>

            <Footer />
        </div>
    );
};
