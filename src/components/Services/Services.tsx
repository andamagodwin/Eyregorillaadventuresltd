import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';
import { completeTravelArrangements } from '../../data/serviceDetailsCopy';

const services = [
    {
        id: 'gorilla-trekking',
        number: '01',
        title: 'Gorilla Trekking Experiences',
        subtitle: 'Come Face-to-Face with the Mountain Gorillas',
        description:
            'Encounter endangered mountain gorillas in Bwindi, Mgahinga, and Rwanda’s Volcanoes National Park with permits, lodges, transport, and expert guiding handled.',
        icon: '/icons/gorilla-facing-right.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293926/eyre_gorilla/images/image3.jpg',
    },
    {
        id: 'wildlife-safari',
        number: '02',
        title: 'Wildlife Safaris',
        subtitle: 'Discover Africa’s Extraordinary Wildlife',
        description:
            'Guided game drives, Big Five encounters, tree-climbing lions, rhino tracking, and boat cruises across Uganda, Rwanda, and Tanzania’s iconic parks.',
        icon: '/icons/jeep.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293911/eyre_gorilla/images/elephant.jpg',
    },
    {
        id: 'bird-watching',
        number: '03',
        title: 'Birdwatching Tours',
        subtitle: 'Discover Africa Through Its Remarkable Birdlife',
        description:
            'Explore over 1,000 recorded bird species — from the iconic shoebill stork in Mabamba Swamp to rare Albertine Rift endemics in Bwindi and Kibale.',
        icon: '/icons/binocular.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293845/eyre_gorilla/images/bird.jpg',
    },
    {
        id: 'chimpanzee-tracking',
        number: '04',
        title: 'Chimpanzee Tracking',
        subtitle: 'Meet Our Closest Relatives in the Wild',
        description:
            'Follow wild chimpanzees through lush tropical forests in Kibale, Kyambura Gorge, Budongo, and Kalinzu with experienced trackers and guides.',
        icon: '/icons/monkey.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293927/eyre_gorilla/images/image5.jpg',
    },
    {
        id: 'cultural-tours',
        number: '05',
        title: 'Cultural Tours & Community Experiences',
        subtitle: 'Connect with Africa Beyond Wildlife',
        description:
            'Batwa forest heritage, community visits, traditional music, local cuisine, and authentic human connections across Uganda, Rwanda, and Tanzania.',
        icon: '/icons/theater.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293870/eyre_gorilla/images/culture.jpg',
    },
    {
        id: 'adventure-activities',
        number: '06',
        title: 'Adventure Activities & Hiking Safaris',
        subtitle: 'Step Beyond the Ordinary',
        description:
            'Rwenzori and Mount Elgon trekking, white-water rafting on the Nile in Jinja, Lake Bunyonyi canoeing, golden monkeys, and Mount Kilimanjaro.',
        icon: '/icons/zipline.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293844/eyre_gorilla/images/adventure.jpg',
    },
    {
        id: 'private-tours',
        number: '07',
        title: 'Private & Tailor-Made Safaris',
        subtitle: 'Your Journey, Your Interests, Your Own Pace',
        description:
            'Fully personalised luxury, mid-range, honeymoon, family, photography, and multi-country safaris with your own 4x4 vehicle and private driver-guide.',
        icon: '/icons/tour.png',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293830/eyre_gorilla/car01.jpg',
    },
];

const Services = () => {
    return (
        <section id="services" className="relative bg-zinc-50 py-14 md:py-20 px-6 md:px-12 lg:px-20 z-10">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-14">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                        Our Services
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
                        Tailored Safari Experiences &ndash; Discover Africa Your Way
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
                        At Eyre Gorilla Adventures Ltd, we organise personalised safari experiences across Uganda, Rwanda and Tanzania &mdash; carefully designed around your interests, travel style, and budget. Select any experience below to explore full details and sample itineraries.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            to={`/services/${service.id}`}
                            className="group relative block h-[390px] rounded-2xl transition-all duration-500 hover:-translate-y-1 overflow-hidden shadow-sm hover:shadow-xl bg-white border border-gray-100"
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                style={{ backgroundImage: `url(${service.image})` }}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/55 to-black/20 opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

                            {/* Card Content */}
                            <div className="relative h-full p-7 flex flex-col justify-between text-white z-10">
                                {/* Top Number + Icon */}
                                <div className="flex items-center justify-between">
                                    <span className="rounded-full bg-black/45 backdrop-blur-sm border border-white/15 px-3 py-1 text-xs font-bold text-orange-400 tracking-wider">
                                        {service.number}.
                                    </span>
                                    <img
                                        src={service.icon}
                                        alt={service.title}
                                        className="w-7 h-7 filter brightness-0 invert opacity-90"
                                    />
                                </div>

                                {/* Bottom Details */}
                                <div className="transform transition-all duration-500 group-hover:-translate-y-1 space-y-2">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
                                        {service.subtitle}
                                    </p>
                                    <h3 className="text-xl font-bold leading-snug">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-gray-200 leading-relaxed line-clamp-3">
                                        {service.description}
                                    </p>
                                    <div className="pt-2 flex items-center justify-between">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-orange-400 group-hover:text-orange-300 transition-colors">
                                            Explore Details &amp; Itineraries &rarr;
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* More Than a Safari – Complete Travel Arrangements */}
                <div className="mt-14 rounded-3xl bg-white border border-gray-200 p-8 md:p-10 shadow-sm">
                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-5 space-y-3">
                            <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                More Than a Safari
                            </span>
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                                Complete Travel Arrangements
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Beyond our main safari experiences, Eyre Gorilla Adventures Ltd coordinates the essential arrangements that bring every part of your East African journey together smoothly.
                            </p>
                            <p className="text-sm font-bold text-gray-900 pt-1">
                                Eyre Gorilla Adventures Ltd &ndash; Uncovering Hidden Gems.
                            </p>
                            <div className="pt-3 flex flex-wrap gap-3">
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20help%20planning%20my%20East%20African%20safari%20and%20travel%20arrangements."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors duration-300"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    WhatsApp Us
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                            {completeTravelArrangements.map((item) => (
                                <div key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                                    <HugeiconsIcon
                                        icon={CheckmarkCircle02Icon}
                                        size={18}
                                        className="text-orange-500 shrink-0 mt-0.5"
                                    />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
