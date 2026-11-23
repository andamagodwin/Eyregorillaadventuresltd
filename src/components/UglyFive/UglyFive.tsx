const uglyFiveAnimals = [
    {
        name: 'Spotted Hyena',
        subtitle: 'The Misunderstood Hunter',
        description: 'Often written off as a scavenger, the spotted hyena hunts most of its own food. Look for clans in Queen Elizabeth and Murchison Falls National Parks.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1793565647/WhatsApp_Image_2026-11-01_at_23.37.36_2_gkfn9v.jpg',
        position: 'object-[60%_center]',
    },
    {
        name: 'Marabou Stork',
        subtitle: 'The Undertaker Bird',
        description: 'With its bald head, huge bill and dangling throat pouch, the marabou is hard to miss. You will even spot them perched across Kampala.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1793565646/WhatsApp_Image_2026-11-01_at_23.37.36_1_hwdk0t.jpg',
        position: 'object-[38%_center]',
    },
    {
        name: 'Wildebeest',
        subtitle: 'The Clown of the Plains',
        description: 'Shaggy-bearded and oddly built, wildebeest are famous for the Great Migration across the Serengeti and Maasai Mara.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1793565646/WhatsApp_Image_2026-11-01_at_23.37.36_ndk31b.jpg',
        position: 'object-[45%_center]',
    },
    {
        name: 'Vulture',
        subtitle: "Nature's Clean-Up Crew",
        description: 'Vultures clear carcasses quickly, helping to stop the spread of disease. Several species soar over Queen Elizabeth, Murchison Falls and Kidepo Valley.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1793565645/WhatsApp_Image_2026-11-01_at_23.37.35_c0ifyc.jpg',
        position: 'object-[40%_center]',
    },
    {
        name: 'Warthog',
        subtitle: 'The Tusked Grazer',
        description: 'Named for the wart-like bumps on its face, the warthog kneels to graze and runs with its tail held high. A common sight around Mweya in Queen Elizabeth.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1793565646/WhatsApp_Image_2026-11-01_at_23.37.36_3_xj7y4s.jpg',
        position: 'object-[72%_center]',
    },
];

const UglyFive = () => {
    return (
        <section id="ugly-five" className="py-24 px-6 md:px-12 lg:px-20 bg-[#f5f0e8] border-t border-[#e8e0d0] relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-orange-500 font-bold text-sm uppercase mb-4 block">
                        Beyond the Big Five
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                        The Ugly Five
                        <span className="block text-2xl md:text-3xl lg:text-4xl text-orange-500 mt-2">
                            Africa&rsquo;s Unusual Wildlife
                        </span>
                    </h2>
                    <div className="max-w-2xl mx-auto space-y-4 text-gray-600 text-lg leading-relaxed">
                        <p>
                            Not every wildlife encounter is about beauty! Discover Africa&rsquo;s fascinating Ugly Five, a
                            group of five remarkable animals known for their unusual appearances, unique characteristics
                            and important roles in the African ecosystem.
                        </p>
                        <p>
                            Despite their nickname, these animals are an essential part of Africa&rsquo;s wildlife heritage
                            and play important roles in maintaining the balance of nature.
                        </p>
                    </div>
                </div>

                {/* Ugly Five Grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {uglyFiveAnimals.map((animal, index) => (
                        <div
                            key={animal.name}
                            className="group relative h-[420px] md:h-[500px] rounded-2xl overflow-hidden"
                        >
                            {/* Photo */}
                            <img
                                src={animal.image}
                                alt={animal.name}
                                loading="lazy"
                                className={`absolute inset-0 w-full h-full object-cover ${animal.position} transition-transform duration-700 group-hover:scale-110`}
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Number */}
                            <div className="absolute top-5 right-5 w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center">
                                <span className="text-white/70 text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
                            </div>

                            {/* Content: description always shows on phones, slides in on hover on larger screens */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                                <div className="transform transition-all duration-500 md:group-hover:-translate-y-2">
                                    <span className="text-orange-400 text-xs font-bold uppercase block mb-2">
                                        {animal.subtitle}
                                    </span>
                                    <h3 className="text-3xl font-bold mb-3 font-['Campuni']">
                                        {animal.name}
                                    </h3>
                                    <p className="text-sm text-gray-200 leading-relaxed md:max-h-0 md:overflow-hidden md:opacity-0 md:group-hover:max-h-48 md:group-hover:opacity-100 transition-all duration-500">
                                        {animal.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UglyFive;
