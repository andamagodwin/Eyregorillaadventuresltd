import { useEffect } from 'react';
import { Link } from 'react-router-dom';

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

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="bg-white">
            {/* Dark Hero Header */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-14 lg:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        About Eyre Gorilla Adventures Ltd
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        A Journey Born from Passion, Inspired by Nature
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-300 mt-5 max-w-3xl leading-relaxed">
                        More than a safari. A connection to Africa, its wildlife, people and extraordinary landscapes.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <Link
                            to="/estimate"
                            className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase text-sm transition-colors"
                        >
                            Estimate cost
                        </Link>
                        <Link
                            to="/"
                            className="px-8 py-3 rounded-full border border-white/30 text-white font-semibold uppercase text-sm hover:bg-white/10 transition-colors"
                        >
                            Back to home
                        </Link>
                    </div>
                </div>
            </section>

            {/* Intro & Photo Collage */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-6">
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Eyre Gorilla Adventures Ltd is a Uganda-based tour and travel company founded on a genuine passion for nature, wildlife, adventure and cultural discovery. What began as a personal dream to share the beauty of Uganda with the world has grown into a vision of creating meaningful travel experiences across East Africa.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Rooted in the heart of Uganda, the home of mountain gorillas, our journey is inspired by the remarkable landscapes, rich biodiversity and welcoming cultures that make this part of Africa truly special.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            We believe every traveller deserves more than simply visiting a destination. They deserve to experience it, understand it and connect with the people and places that make it unique.
                        </p>
                    </div>

                    {/* Collage */}
                    <div className="relative h-[480px] sm:h-[560px] lg:h-[620px] w-full">
                        <div className="absolute left-0 top-0 w-[58%] h-[75%] overflow-hidden rounded-3xl shadow-2xl">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293870/eyre_gorilla/images/culture.jpg"
                                alt="Ugandan Culture"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute right-0 top-0 w-[38%] h-[36%] overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293925/eyre_gorilla/images/image2.jpg"
                                alt="Wildlife"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute right-0 top-[40%] w-[38%] h-[32%] overflow-hidden rounded-3xl shadow-xl">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293844/eyre_gorilla/images/adventure.jpg"
                                alt="Adventure Safari"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute left-[5%] bottom-0 w-[42%] h-[30%] overflow-hidden rounded-3xl shadow-xl border-4 border-white">
                            <img
                                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293924/eyre_gorilla/images/image1.jpg"
                                alt="Chimpanzee"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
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
            </section>

            {/* Our Story, What We Do, The Eyre Difference & Commitment */}
            <section className="bg-zinc-50 py-16 md:py-24 px-6 md:px-12 lg:px-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-10">
                    {/* Our Story */}
                    <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Story</h2>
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
                    <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">What We Do</h2>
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
                    <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">The Eyre Difference</h2>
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
                    <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Our Commitment Beyond Adventure</h2>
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
            </section>

            {/* Closing Tagline & CTA */}
            <section className="py-16 md:py-20 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-4xl mx-auto text-center space-y-4">
                    <p className="text-2xl md:text-3xl font-bold text-gray-900">
                        Eyre Gorilla Adventures Ltd &mdash; Uncovering Hidden Gems.
                    </p>
                    <p className="text-base md:text-lg font-medium text-orange-600 tracking-wide">
                        Discover Africa. Connect with Nature. Experience More.
                    </p>
                    <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
                        <Link
                            to="/#contact"
                            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-base transition-colors duration-300"
                        >
                            Let&rsquo;s start your Journey Together
                        </Link>
                        <Link
                            to="/donate"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                        >
                            Eyre Children Foundation
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
