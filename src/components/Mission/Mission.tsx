import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Leaf01Icon, HandHeartIcon, Compass01Icon } from '@hugeicons/core-free-icons';

const pillars = [
    {
        number: '01.',
        icon: Leaf01Icon,
        title: 'Conservation & Wildlife Protection',
        summary: 'We believe Africa’s natural heritage is worth protecting.',
        more: 'Through responsible tourism, we encourage respectful wildlife encounters, support conservation initiatives and promote the preservation of natural habitats. Our goal is to ensure that the remarkable wildlife and landscapes we enjoy today remain protected for generations to come.',
    },
    {
        number: '02.',
        icon: HandHeartIcon,
        title: 'Supporting Local Communities',
        summary: 'We believe meaningful tourism should benefit the people who make every destination special.',
        more: 'By working with local guides, communities, accommodation providers and tourism partners, we aim to create opportunities, support local livelihoods and celebrate the traditions, cultures and knowledge that make East Africa unique.',
    },
    {
        number: '03.',
        icon: Compass01Icon,
        title: 'Meaningful & Personalised Travel Experiences',
        summary: 'Every traveller has a different dream, and every journey deserves thoughtful attention.',
        more: 'We create personalised safari experiences shaped around individual interests, comfort and expectations. From wildlife encounters and cultural discoveries to breathtaking landscapes, we focus on genuine hospitality, attention to detail and memories that last a lifetime.',
    },
];

const Mission = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section
            id="mission"
            className="relative text-white py-20 md:py-28 px-6 md:px-12 lg:px-20 z-10 bg-[#0f0f0f] bg-cover bg-center"
            style={{
                backgroundImage:
                    "linear-gradient(to bottom, rgba(15,15,15,0.68), rgba(15,15,15,0.86)), url('https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1795978067/eyre_gorilla/honeymoon/honeymoon-15.jpg')",
            }}
        >
            <div className="max-w-4xl mx-auto text-center">
                <span className="text-orange-400 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                    Our Mission
                </span>

                <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
                    To Share Africa&rsquo;s Natural Wonders, Responsibly and Meaningfully
                </h2>

                <div className="mt-7 space-y-4 text-base md:text-lg text-zinc-200 leading-relaxed max-w-3xl mx-auto">
                    <p>
                        At Eyre Gorilla Adventures Ltd, our mission is to create meaningful, memorable and responsible travel experiences that connect people with the extraordinary beauty of Africa.
                    </p>

                    {isExpanded && (
                        <>
                            <p>
                                We are committed to showcasing the natural treasures of Uganda, Rwanda and Tanzania through thoughtfully designed journeys that bring travellers closer to mountain gorillas, chimpanzees, diverse wildlife, breathtaking landscapes and the rich cultural heritage of East Africa.
                            </p>
                            <p>
                                Beyond creating exceptional safari experiences, we believe tourism should make a positive difference. We strive to promote responsible wildlife encounters, support local communities, work alongside experienced local guides and tourism partners, and encourage the protection of the natural environments that make these destinations special.
                            </p>
                            <p>
                                Through personalised service, genuine hospitality and a passion for exploration, we aim to make every journey more than just a holiday &mdash; creating lasting memories, meaningful connections and a deeper appreciation of Africa.
                            </p>
                            <p className="font-semibold text-white pt-1">
                                Our mission is to share Africa with the world while helping preserve what makes it extraordinary for generations to come.
                            </p>
                        </>
                    )}
                </div>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
                {pillars.map((pillar) => (
                    <div
                        key={pillar.title}
                        className="rounded-2xl bg-black/45 backdrop-blur-sm border border-white/10 p-7 text-left space-y-3"
                    >
                        <div className="flex items-center justify-between">
                            <HugeiconsIcon
                                icon={pillar.icon}
                                size={28}
                                strokeWidth={1.5}
                                className="text-orange-400"
                            />
                            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                                {pillar.number}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-white font-['Campuni'] leading-snug">
                            {pillar.title}
                        </h3>
                        <p className="text-sm text-zinc-200 leading-relaxed">
                            {pillar.summary}
                            {isExpanded && ` ${pillar.more}`}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-10 text-center">
                <button
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-orange-400/70 bg-black/30 backdrop-blur-sm text-orange-300 hover:bg-orange-500 hover:text-white hover:border-orange-500 font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors duration-300"
                >
                    {isExpanded ? 'Read Less' : 'Read More'}
                    <svg
                        className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>
        </section>
    );
};

export default Mission;
