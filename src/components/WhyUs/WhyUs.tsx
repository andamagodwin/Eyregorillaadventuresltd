import { useState } from 'react';
import MagicBento from '../MagicBento';

const features = [
    {
        label: '01.',
        icon: '/icons/tour.png',
        title: 'Local Knowledge & Experienced Guides',
        summary: 'Our journeys are built around a genuine understanding of the destinations we explore.',
        description:
            'Our journeys are built around a genuine understanding of the destinations we explore. Working with knowledgeable local guides who understand the wildlife, landscapes and cultures of East Africa, we help travellers discover more than just the popular attractions. Every journey offers opportunities to learn, explore and experience Africa from a local perspective.',
        color: '#0f0f0f',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293923/eyre_gorilla/images/guide.jpg',
    },
    {
        label: '02.',
        icon: '/icons/ecology.png',
        title: 'Responsible & Sustainable Tourism',
        summary: 'We believe travelling should contribute positively to the places we visit.',
        description:
            'We believe travelling should contribute positively to the places we visit. We encourage responsible wildlife encounters, respect natural habitats and work with local communities and tourism partners. Through our approach, we aim to support conservation and promote tourism that benefits both nature and people.',
        color: '#0f0f0f',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293838/eyre_gorilla/images/activity2.jpg',
    },
    {
        label: '03.',
        icon: '/icons/adjust.png',
        title: 'Personalised Safari Experiences',
        summary: 'No two travellers are alike, and neither should their journeys be.',
        description:
            'No two travellers are alike, and neither should their journeys be. We take time to understand your interests, travel style, budget and expectations before designing an itinerary that reflects your vision. From private wildlife safaris to romantic honeymoons and family adventures, every experience is thoughtfully planned around you.',
        color: '#0f0f0f',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293941/eyre_gorilla/images/safari2.jpg',
    },
    {
        label: '04.',
        icon: '/icons/crown.png',
        title: 'Carefully Selected Accommodation & Comfort',
        summary: 'We work with carefully selected lodges, hotels and safari camps across all budgets.',
        description:
            'Your comfort matters throughout your journey. We work with carefully selected lodges, hotels and safari camps, offering luxury, mid-range and budget-friendly accommodation options. Whether overlooking a forest, relaxing beside a lake or staying close to the wilderness, we help you find accommodation that complements your safari experience.',
        color: '#0f0f0f',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293952/eyre_gorilla/images/tour-car-2.jpg',
    },
    {
        label: '05.',
        icon: '/icons/image.png',
        title: 'Photography & Authentic Wildlife Encounters',
        summary: 'Africa offers extraordinary opportunities for wildlife and nature photography.',
        description:
            'Africa offers extraordinary opportunities for wildlife and nature photography. From mountain gorillas in the misty forests of Bwindi to elephants, lions, birds and breathtaking landscapes, we help travellers make the most of their time in nature. Our journeys can also be tailored to photography enthusiasts seeking memorable moments and unique perspectives.',
        color: '#0f0f0f',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293931/eyre_gorilla/images/photo.jpg',
    },
    {
        label: '06.',
        icon: '/icons/shield.png',
        title: 'Safety, Reliability & Personal Attention',
        summary: 'From the first enquiry to the end of your safari, every detail is carefully coordinated.',
        description:
            'Your peace of mind is important to us. From the first enquiry to the end of your safari, we pay attention to the details that make travel smooth and enjoyable. We work with trusted transport providers, experienced guides and established tourism partners, while carefully coordinating permits, accommodation and activities to ensure your journey is well organised.',
        color: '#0f0f0f',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293829/eyre_gorilla/car-1.jpg',
    },
];

const WhyUs = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const displayedFeatures = features.map((f) => ({
        ...f,
        description: isExpanded ? f.description : f.summary,
    }));

    return (
        <section className="relative bg-zinc-50 py-16 md:py-20 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                        Why Travel With Us
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
                        Your Adventure, Our Expertise
                    </h2>
                    <div className="mt-5 space-y-3 text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        <p>
                            Choosing the right safari company makes all the difference. At Eyre Gorilla Adventures Ltd, we combine local knowledge, personalised planning and genuine hospitality to create journeys that go beyond ordinary travel.
                        </p>
                        {isExpanded && (
                            <p>
                                Whether you dream of encountering mountain gorillas, exploring Africa&rsquo;s wilderness, discovering local cultures or enjoying a relaxing nature escape, we are committed to making every journey meaningful, comfortable and memorable.
                            </p>
                        )}
                    </div>
                </div>

                {/* Magic Bento Grid */}
                <MagicBento
                    textAutoHide={!isExpanded}
                    enableStars={true}
                    enableSpotlight={true}
                    enableBorderGlow={true}
                    enableTilt={true}
                    enableMagnetism={true}
                    clickEffect={true}
                    spotlightRadius={300}
                    particleCount={12}
                    glowColor="249, 115, 22"
                    cardsData={displayedFeatures}
                />

                {/* Closing Statement (expanded) */}
                {isExpanded && (
                    <p className="mt-10 text-center text-base md:text-lg font-semibold text-gray-800 max-w-3xl mx-auto leading-relaxed">
                        At Eyre Gorilla Adventures Ltd, we don&rsquo;t simply plan trips; we create meaningful connections between travellers, nature, wildlife and the people of Africa.
                    </p>
                )}

                {/* Read More / Read Less Toggle */}
                <div className="mt-10 text-center">
                    <button
                        type="button"
                        onClick={() => setIsExpanded((prev) => !prev)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors duration-300"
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
            </div>
        </section>
    );
};

export default WhyUs;
