import React from 'react';
import mission2 from '../../../assets/images/slide2.jpg';
import mission7 from '../../../assets/images/slide7.jpg';
import mission9 from '../../../assets/images/slide9.jpg';

const relatedMissions = [
    {
        id: 1,
        title: "Fundraising for Cancer Patients",
        description: "Organize or participate in campaigns to collect donations that support cancer patients.",
        image: mission2, // Placeholder
    },
    {
        id: 2,
        title: "Food Distribution for Families in Need",
        description: "Help prepare and distribute food packages to vulnerable families.",
        image: mission9, // Placeholder
    },
    {
        id: 3,
        title: "Blood Donation Campaign",
        description: "Encourage and organize blood donations to save lives and support hospitals.",
        image: mission7, // Placeholder
    }
];

const RelatedMissions: React.FC = () => {
    return (
        <section className="mt-20">
            <h2 className="text-3xl font-bold text-black mb-10">Missions you may be intrested in</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedMissions.map((mission) => (
                    <div key={mission.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="h-48 overflow-hidden">
                            <img
                                src={mission.image}
                                alt={mission.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-5">
                            <h3 className="font-bold text-lg mb-2 text-gray-900">{mission.title}</h3>
                            <p className="text-gray-500 text-xs mb-4 line-clamp-2 md:line-clamp-3 leading-relaxed">
                                {mission.description}
                            </p>
                            <div className="flex justify-end">
                                <a href="#" className="text-primary text-xs font-medium underline hover:text-primary-dark">
                                    read more
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RelatedMissions;
