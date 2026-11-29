import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { PassportIcon, GloveIcon, Backpack01Icon, WalkingIcon } from '@hugeicons/core-free-icons';

const categories = [
    {
        icon: PassportIcon,
        title: 'Documents & Permits',
        items: [
            'Valid passport & visa',
            'Gorilla trekking permit',
            'Comprehensive travel insurance',
            'Booking & permit confirmations',
            'Health & respiratory precautions',
        ],
    },
    {
        icon: GloveIcon,
        title: 'What to Wear',
        items: [
            'Long-sleeved shirt & trousers',
            'Broken-in waterproof hiking boots',
            'Lightweight rain jacket',
            'Gardening gloves for undergrowth',
            'Long hiking socks & layers',
        ],
    },
    {
        icon: Backpack01Icon,
        title: 'Essential Packing List',
        items: [
            'Light waterproof daypack & dry bag',
            'Drinking water & energy snacks',
            'Camera / phone (no flash)',
            'Insect repellent & sunscreen',
            'Personal medication & walking stick',
        ],
    },
    {
        icon: WalkingIcon,
        title: 'Fitness, Porters & Rules',
        items: [
            'Minimum trekking age of 15',
            'Local porters & sedan chairs available',
            '10m minimum viewing distance',
            '1-hour viewing limit with rangers',
            'Year-round trekking (dry & lush seasons)',
        ],
    },
];

const guideTopics = [
    '01. Documents & Permits',
    '02. What to Wear',
    '03. Packing List',
    '04. Fitness & Difficulty',
    '05. Porters & Support',
    '06. Rules & Etiquette',
    '07. Weather & Best Time',
    '08. Older & Less-Mobile Travellers',
];

const TrekkingChecklist = () => {
    return (
        <section id="trekking-checklist" className="relative bg-zinc-50 py-14 md:py-20 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-14">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                        Get Ready for an Unforgettable Encounter
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
                        Gorilla Trekking Preparation Guide
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
                        A successful gorilla trekking experience begins long before you enter the forest. From permits and clothing to fitness, porters, rules and seasons, here is what to prepare before you head into the rainforests of Uganda and Rwanda.
                    </p>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <div key={category.title} className="bg-white border border-gray-200 rounded-2xl p-6 lg:p-7">
                            <HugeiconsIcon
                                icon={category.icon}
                                size={30}
                                strokeWidth={1.5}
                                className="text-gray-900"
                            />

                            <h3 className="text-lg font-bold text-gray-900 mt-5 font-['Campuni']">
                                {category.title}
                            </h3>

                            <ul className="mt-4 space-y-2.5">
                                {category.items.map((item) => (
                                    <li key={item} className="text-sm text-gray-600 leading-relaxed pl-3 border-l-2 border-orange-200">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Full 8-Chapter Guide CTA */}
                <div className="mt-10 rounded-3xl bg-white border border-gray-200 p-7 md:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="space-y-3 max-w-3xl">
                        <p className="text-sm font-bold uppercase tracking-wider text-orange-600">
                            Complete 8-Chapter Preparation Guide
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {guideTopics.map((topic) => (
                                <span
                                    key={topic}
                                    className="rounded-full bg-zinc-100 text-gray-700 text-xs font-medium px-3 py-1"
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>

                    <Link
                        to="/gorilla-trekking-guide"
                        className="shrink-0 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                    >
                        Read Full Guide
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default TrekkingChecklist;
