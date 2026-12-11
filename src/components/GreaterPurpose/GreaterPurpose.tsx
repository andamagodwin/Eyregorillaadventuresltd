import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { UserGroupIcon, GlobalIcon, HandHeartIcon, WhatsappIcon } from '@hugeicons/core-free-icons';

const pillars = [
    {
        icon: UserGroupIcon,
        title: 'Who We Help',
        description:
            'We create meaningful travel experiences for individuals, families, photographers, adventure seekers and travellers from around the world.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/v1795978040/eyre_gorilla/honeymoon/honeymoon-03.jpg',
    },
    {
        icon: GlobalIcon,
        title: 'Who We Work With',
        description:
            'We believe in strong partnerships with international travel agencies, independent travel professionals, local tourism businesses and development partners.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/v1795978045/eyre_gorilla/honeymoon/honeymoon-05.jpg',
    },
    {
        icon: HandHeartIcon,
        title: 'What We Stand For',
        description:
            'Through Eyre Children Foundation, responsible tourism and community involvement, we aspire to make a difference beyond the destinations we explore.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/v1793470179/WhatsApp_Image_2026-10-29_at_20.08.15_3_tugx7o.jpg',
    },
];

const GreaterPurpose = () => {
    return (
        <section
            id="greater-purpose"
            className="relative bg-[#f8f5f0] pt-14 md:pt-20 pb-16 md:pb-24 px-6 md:px-12 lg:px-20 z-10 border-b border-[#ece5d8]"
        >
            <div className="max-w-7xl mx-auto">
                <div className="max-w-3xl mx-auto text-center">
                    <span className="text-orange-600 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        Beyond Adventure
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                        More Than Safaris. A Greater Purpose.
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                        At Eyre Gorilla Adventures Ltd, our vision extends beyond organising unforgettable journeys. We are building relationships, creating opportunities and working towards a positive impact through tourism.
                    </p>
                </div>

                <div className="mt-12 grid md:grid-cols-3 gap-6 lg:gap-8">
                    {pillars.map((pillar) => (
                        <div
                            key={pillar.title}
                            className="group relative overflow-hidden rounded-3xl min-h-[340px] md:min-h-[380px] flex flex-col justify-end p-7 md:p-8 shadow-md hover:shadow-xl transition-shadow duration-300 border border-black/10"
                        >
                            <img
                                src={pillar.image}
                                alt={pillar.title}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20"
                                aria-hidden="true"
                            />
                            <div className="relative z-10 space-y-3.5">
                                <span className="w-12 h-12 rounded-2xl bg-orange-500/90 backdrop-blur-sm text-white flex items-center justify-center shadow-sm">
                                    <HugeiconsIcon icon={pillar.icon} size={24} strokeWidth={1.6} />
                                </span>
                                <h3 className="text-xl md:text-2xl font-bold text-white drop-shadow-sm">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm md:text-base text-white/90 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center space-y-4 max-w-2xl mx-auto">
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                        We invite you to discover Africa with us, build meaningful partnerships and become part of a vision that goes beyond adventure.
                    </p>
                    <p className="text-sm md:text-base font-bold uppercase tracking-[0.2em] text-orange-600">
                        Discover. Connect. Make a Difference.
                    </p>
                    <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            to="/our-purpose"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300 shadow-sm"
                        >
                            Explore Our Purpose &amp; Partnerships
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
                        <a
                            href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20connect%20about%20safaris%2C%20partnerships%2C%20or%20the%20Eyre%20Children%20Foundation."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300 shadow-sm"
                        >
                            <HugeiconsIcon icon={WhatsappIcon} size={18} />
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GreaterPurpose;
