import { useState } from 'react';

const experiences = [
    'Mountain gorilla trekking and habituation experiences.',
    'Chimpanzee tracking and forest adventures.',
    'Wildlife safaris and game drives.',
    'Birdwatching and nature experiences.',
    'Boat cruises and scenic excursions.',
    'Cultural encounters and community experiences.',
    'Hiking, adventure tours and private transfers.',
    'Carefully selected accommodation and personalised safari arrangements.',
];

const About = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const scrollToContact = () => {
        const targetElement = document.getElementById('contact');
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="about" className="relative bg-white -mt-1 z-10">
            {/* Content */}
            <div className="relative pt-24 md:pt-32 pb-20 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                        {/* Left Content */}
                        <div className="space-y-6">
                            <div className="inline-block">
                                <span
                                    className="text-orange-500 font-bold text-sm md:text-base uppercase font-['Campuni']"
                                >
                                    About Eyre Gorilla Adventures Ltd
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                                A Journey Born from Passion, Inspired by Nature
                            </h2>

                            <p className="text-xl font-medium text-gray-800 leading-relaxed">
                                More than a safari. A connection to Africa, its wildlife, people and extraordinary landscapes.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                Eyre Gorilla Adventures Ltd is a Uganda-based tour and travel company founded on a genuine passion for nature, wildlife, adventure and cultural discovery. What began as a personal dream to share the beauty of Uganda with the world has grown into a vision of creating meaningful travel experiences across East Africa.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                Rooted in the heart of Uganda, the home of mountain gorillas, our journey is inspired by the remarkable landscapes, rich biodiversity and welcoming cultures that make this part of Africa truly special.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                We believe every traveller deserves more than simply visiting a destination. They deserve to experience it, understand it and connect with the people and places that make it unique.
                            </p>

                            <div className="pt-2 flex flex-wrap items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => setIsExpanded((prev) => !prev)}
                                    aria-expanded={isExpanded}
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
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

                                {!isExpanded && (
                                    <button
                                        type="button"
                                        onClick={scrollToContact}
                                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm md:text-base transition-colors duration-300"
                                    >
                                        Let&rsquo;s start your Journey Together
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Right Content - Premium Collage */}
                        <div className="relative h-[520px] sm:h-[600px] lg:h-[680px] w-full">

                            {/* Main tall image - left of collage */}
                            <div className="absolute left-0 top-0 w-[58%] h-[75%] overflow-hidden rounded-3xl shadow-2xl">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293870/eyre_gorilla/images/culture.jpg"
                                    alt="Ugandan Culture"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Top-right small image */}
                            <div className="absolute right-0 top-0 w-[38%] h-[36%] overflow-hidden rounded-3xl shadow-xl">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293925/eyre_gorilla/images/image2.jpg"
                                    alt="Wildlife"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Mid-right image */}
                            <div className="absolute right-0 top-[40%] w-[38%] h-[32%] overflow-hidden rounded-3xl shadow-xl">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293844/eyre_gorilla/images/adventure.jpg"
                                    alt="Adventure Safari"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Bottom-left image, overlaps the main image slightly */}
                            <div className="absolute left-[5%] bottom-0 w-[42%] h-[30%] overflow-hidden rounded-3xl shadow-xl border-4 border-white">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293924/eyre_gorilla/images/image1.jpg"
                                    alt="Chimpanzee"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Bottom-right image */}
                            <div className="absolute right-0 bottom-0 w-[55%] h-[26%] overflow-hidden rounded-3xl shadow-xl border-4 border-white">
                                <img
                                    src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293926/eyre_gorilla/images/image4.jpg"
                                    alt="Safari Experience"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Detailed Story, Offerings, Difference & Commitment */}
                    {isExpanded && (
                        <>
                            <div className="mt-16 lg:mt-20 grid md:grid-cols-2 gap-8 lg:gap-10">
                                {/* Our Story */}
                                <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900">Our Story</h3>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        Eyre Gorilla Adventures was established with a simple but meaningful ambition: to showcase the beauty of East Africa while creating memorable experiences for travellers from around the world.
                                    </p>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        Our passion for tourism goes beyond wildlife sightings. It comes from the excitement of exploring new landscapes, encountering extraordinary wildlife, learning from local communities and discovering the stories behind every destination.
                                    </p>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        From the mist-covered forests of Bwindi to the vast savannahs of Queen Elizabeth National Park, the chimpanzee habitats of Kibale and the beautiful lakes and mountains of the region, we invite travellers to discover East Africa through experiences that are thoughtfully planned and personally meaningful.
                                    </p>
                                </div>

                                {/* What We Do */}
                                <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900">What We Do</h3>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        We specialise in tailor-made safari and travel experiences across Uganda, Rwanda and Tanzania.
                                    </p>
                                    <p className="text-base md:text-lg font-medium text-gray-800">
                                        Our experiences include:
                                    </p>
                                    <ul className="space-y-2.5 text-base text-gray-600">
                                        {experiences.map((item) => (
                                            <li key={item} className="flex items-start gap-3">
                                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                                                <span className="leading-relaxed">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed pt-1">
                                        Whether you are planning a private luxury safari, a comfortable mid-range holiday or a journey designed around a particular interest, we work to create an experience that reflects your expectations, travel style and budget.
                                    </p>
                                </div>

                                {/* The Eyre Difference */}
                                <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900">The Eyre Difference</h3>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        We believe exceptional travel is built on genuine care, local knowledge and attention to detail.
                                    </p>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        At Eyre Gorilla Adventures, we take time to understand what our travellers want before designing their journeys. We work with trusted accommodation partners, experienced local professionals and licensed safari guides to coordinate each experience with care.
                                    </p>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        From your first inquiry to the end of your journey, our goal is to make your African adventure enjoyable, comfortable and memorable.
                                    </p>
                                </div>

                                {/* Our Commitment Beyond Adventure */}
                                <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100 space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900">Our Commitment Beyond Adventure</h3>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        We believe tourism should create positive connections between travellers, nature and local communities.
                                    </p>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        Through our vision for responsible tourism and the Eyre Children Foundation, we aspire to extend the benefits of travel beyond the destinations themselves by supporting vulnerable children and contributing to meaningful community initiatives.
                                    </p>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        For us, discovering Africa is not only about the places we visit, but also about the lives we touch along the way.
                                    </p>
                                </div>
                            </div>

                            {/* Closing Tagline & CTA */}
                            <div className="mt-14 text-center space-y-4">
                                <p className="text-xl md:text-2xl font-bold text-gray-900">
                                    Eyre Gorilla Adventures Ltd &mdash; Uncovering Hidden Gems.
                                </p>
                                <p className="text-base md:text-lg font-medium text-orange-600 tracking-wide">
                                    Discover Africa. Connect with Nature. Experience More.
                                </p>
                                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                                    <button
                                        type="button"
                                        onClick={scrollToContact}
                                        className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-base transition-colors duration-300"
                                    >
                                        Let&rsquo;s start your Journey Together
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsExpanded(false)}
                                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                    >
                                        Read Less
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default About;
