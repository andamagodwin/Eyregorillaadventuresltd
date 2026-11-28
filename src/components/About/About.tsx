import { Link } from 'react-router-dom';

const About = () => {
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
                                <Link
                                    to="/about"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    Read More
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

                                <button
                                    type="button"
                                    onClick={scrollToContact}
                                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm md:text-base transition-colors duration-300"
                                >
                                    Let&rsquo;s start your Journey Together
                                </button>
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
                </div>
            </div>
        </section>
    );
};

export default About;
