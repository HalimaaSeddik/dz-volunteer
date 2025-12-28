import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    fullWidth = true,
    className = '',
    id,
    ...props
}) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className={`${fullWidth ? 'w-full' : ''} ${className}`}>
            <label
                htmlFor={inputId}
                className="block text-sm font-medium text-gray-700 mb-1"
            >
                {label}
            </label>
            <input
                id={inputId}
                className={`
          w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-100 text-gray-900 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200
          ${error ? 'border-red-500 focus:ring-red-200 focus:border-red-500' : ''}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};
