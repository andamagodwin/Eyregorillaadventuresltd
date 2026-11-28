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
                                A Journey Born from Passion, Inspired by Nature.
                            </h2>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                Eyre Gorilla Adventures Ltd was founded in Uganda with a simple but meaningful vision: to share the beauty, wildlife, cultures and extraordinary experiences of East Africa with travellers from around the world.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                What began as a personal passion for tourism and adventure has grown into a journey of building meaningful travel experiences that connect people with nature, wildlife and local communities.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                Rooted in Uganda, the home of mountain gorillas and some of Africa’s most remarkable natural treasures, we specialise in creating personalised safari experiences across Uganda, Rwanda and Tanzania. From unforgettable gorilla trekking and chimpanzee encounters to exciting wildlife safaris, scenic landscapes and cultural experiences, every journey is thoughtfully designed around our guests.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                At Eyre Gorilla Adventures, we believe a safari is more than simply visiting destinations. It is about discovering new perspectives, creating lasting memories, connecting with people and appreciating the natural world.
                            </p>

                            <p className="text-lg text-gray-600 leading-relaxed">
                                Our journey is guided by a commitment to authentic experiences, responsible tourism and genuine hospitality. Through our growing network of professional guides and trusted local partners, we aim to make every adventure special.
                            </p>

                            <p className="text-lg font-bold text-gray-900 leading-relaxed">
                                Eyre Gorilla Adventures – Uncovering Hidden Gems.
                            </p>

                            <div className="pt-8">
                                <button
                                    type="button"
                                    onClick={scrollToContact}
                                    className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-base transition-colors duration-300"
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
