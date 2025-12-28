import React from 'react';

const MissionContent: React.FC = () => {
    return (
        <div className="space-y-12">
            <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Mission discription:</h2>
                <div className="prose prose-sm md:prose-base max-w-none text-gray-600 leading-relaxed">
                    <p>
                        Driver responsible for safely transporting persons with disabilities to appointments and
                        daily activities. provides respectful assistance during boarding, seating, and mobility
                        support as needed, ensures vehicle accessibility, cleanliness, and adherence to safety
                        regulations. Demonstrates patience, reliability, and strong communication skills at all
                        times.
                    </p>
                </div>
            </section>

            <section>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">Required competencies:</h2>
                <ul className="space-y-3 list-none">
                    {[
                        "Valid driving license and good driving record.",
                        "Experience or willingness to assist persons with disabilities.",
                        "Patience, empathy, and strong sense of responsibility.",
                        "Ability to ensure passenger safety and comfort.",
                        "Good communication skills and punctuality."
                    ].map((item, index) => (
                        <li key={index} className="flex items-start">
                            <span className="mr-3 text-black text-xl leading-none mt-[-2px]">•</span>
                            <span className="text-gray-600 text-[15px]">{item}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default MissionContent;
