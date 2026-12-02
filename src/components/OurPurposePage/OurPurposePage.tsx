import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { WhatsappIcon } from '@hugeicons/core-free-icons';

const partnershipNetwork = [
    {
        number: '01',
        title: 'International Travel Agencies and Tour Operators',
        description:
            'We welcome travel agencies and tour operators from around the world looking for a reliable local partner in Uganda and East Africa. We can assist with safari planning, accommodation arrangements, gorilla and chimpanzee permits, transportation, activities and ground operations.',
    },
    {
        number: '02',
        title: 'Independent Travel Consultants and Travel Agents',
        description:
            'We work with independent travel professionals who want to offer their clients authentic African safari experiences. We are open to discussing suitable partnership and commission arrangements.',
    },
    {
        number: '03',
        title: 'Wildlife and Travel Photographers',
        description:
            'We welcome photographers, photography communities and content creators interested in exploring Africa’s wildlife, landscapes, cultures and conservation stories. We are also interested in developing shared photographic safari experiences.',
    },
    {
        number: '04',
        title: 'Lodges, Hotels and Accommodation Providers',
        description:
            'We value relationships with accommodation providers who share our commitment to hospitality, quality service and memorable guest experiences.',
    },
    {
        number: '05',
        title: 'Professional Tour Guides and Local Tourism Suppliers',
        description:
            'We work with professional guides, transport providers and trusted local suppliers to coordinate quality experiences and support tourism within the destinations we operate.',
    },
    {
        number: '06',
        title: 'Investors and Tourism Development Partners',
        description:
            'We are open to connecting with individuals and organisations interested in responsible tourism development, hospitality projects and opportunities within Uganda and the wider East African region.',
    },
];

const OurPurposePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        More Than Safaris &bull; A Greater Purpose
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        Discover. Connect. Make a Difference.
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-300 mt-5 max-w-3xl leading-relaxed">
                        Building partnerships beyond borders and extending the positive impact of tourism to communities, conservation, and vulnerable children across East Africa.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <Link
                            to="/travel-partners"
                            className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            Apply to Partner
                        </Link>
                        <Link
                            to="/donate"
                            className="px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-colors"
                        >
                            Eyre Children Foundation
                        </Link>
                    </div>
                </div>
            </section>

            {/* Section 1: Who We Work With – Building Partnerships Beyond Borders */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl space-y-4">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Who We Work With
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            Building Partnerships Beyond Borders
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            At Eyre Gorilla Adventures Ltd, we understand that meaningful experiences and successful tourism businesses are built through strong relationships.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            We believe in collaboration, trust, professionalism and creating opportunities that benefit everyone involved. As a Uganda-based tour operator, we welcome partnerships with individuals, businesses and organisations interested in promoting and experiencing East Africa.
                        </p>
                    </div>

                    <p className="text-sm font-bold uppercase tracking-wider text-gray-900 mt-10 mb-5">
                        Our partnership network includes:
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {partnershipNetwork.map((item) => (
                            <div
                                key={item.number}
                                className="rounded-3xl bg-zinc-50 border border-gray-200 p-7 space-y-3"
                            >
                                <span className="inline-flex items-center justify-center rounded-full bg-orange-500/10 text-orange-600 font-bold text-xs px-3 py-1">
                                    {item.number}.
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 leading-snug">
                                    {item.title}
                                </h3>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Let's Build Something Together */}
                    <div className="mt-12 rounded-3xl bg-[#f8f5f0] border border-[#eae2d4] p-8 md:p-10">
                        <div className="grid lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-8 space-y-3">
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                                    Let&rsquo;s Build Something Together
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Whether you represent a travel agency, are an independent travel consultant, a photographer, a tourism professional or a potential development partner, we would be happy to explore opportunities for collaboration.
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    Eyre Gorilla Adventures Ltd is committed to building lasting relationships founded on trust, shared opportunities and a passion for showcasing Africa. Together, we can connect more people to Africa&rsquo;s extraordinary experiences.
                                </p>
                                <p className="text-sm font-semibold text-gray-800">
                                    For partnership enquiries, please contact us through our official communication channels.
                                </p>
                            </div>
                            <div className="lg:col-span-4 flex flex-col gap-3">
                                <Link
                                    to="/travel-partners"
                                    className="w-full text-center px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    Partnership Application
                                </Link>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20discuss%20a%20partnership%20opportunity."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    WhatsApp Partnership Team
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Beyond Adventure, A Heart for Humanity */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-t border-gray-100">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="max-w-3xl space-y-4">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            What We Stand For
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            Beyond Adventure, A Heart for Humanity
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            At Eyre Gorilla Adventures Ltd, we believe that the true value of tourism goes beyond destinations, wildlife encounters and beautiful landscapes. We believe that tourism can also create opportunities, support communities and contribute to a better future.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            Our vision is not only to introduce travellers to the beauty of Africa but also to make a meaningful difference in the communities connected to the places we explore.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                        {/* Introducing Eyre Children Foundation */}
                        <div className="rounded-3xl bg-orange-50 border border-orange-100 p-8 md:p-10 flex flex-col justify-between space-y-5">
                            <div className="space-y-3">
                                <span className="text-orange-600 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Our Foundation
                                </span>
                                <h3 className="text-2xl font-bold text-gray-900">
                                    Introducing Eyre Children Foundation
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Eyre Children Foundation represents our commitment to extending kindness and opportunity beyond tourism.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    Through this initiative, we aim to support vulnerable children by contributing towards their educational needs, school materials and other essential requirements that can help them pursue a better future.
                                </p>
                                <p className="text-gray-800 font-medium leading-relaxed">
                                    We believe every child deserves an opportunity to learn, grow and discover their potential, regardless of their circumstances.
                                </p>
                            </div>
                            <div>
                                <Link
                                    to="/donate"
                                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                >
                                    Support Eyre Children Foundation
                                </Link>
                            </div>
                        </div>

                        {/* Supporting Communities + Responsible Tourism + A Greater Purpose */}
                        <div className="space-y-6">
                            <div className="rounded-3xl bg-white border border-gray-200 p-7 space-y-3">
                                <h3 className="text-xl font-bold text-gray-900">Supporting Communities</h3>
                                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                    Our vision also recognises the importance of the communities that make our destinations special. We value local participation, community partnerships and opportunities that allow tourism to contribute positively to people&rsquo;s lives.
                                </p>
                                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                    We want our work to support not only memorable travel experiences but also meaningful connections between visitors, local communities and the natural environment.
                                </p>
                            </div>

                            <div className="rounded-3xl bg-white border border-gray-200 p-7 space-y-3">
                                <h3 className="text-xl font-bold text-gray-900">
                                    Responsible Tourism and Conservation
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                    Africa&rsquo;s wildlife and natural heritage are treasures worth protecting. We believe in promoting responsible travel, respecting wildlife, appreciating local cultures and encouraging visitors to understand the importance of conservation.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* A Greater Purpose Closing Banner */}
                    <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-12 text-center space-y-5">
                        <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            A Greater Purpose
                        </span>
                        <h3 className="text-2xl md:text-4xl font-bold text-white max-w-3xl mx-auto leading-tight">
                            Impact That Extends Beyond the Journeys We Organise
                        </h3>
                        <p className="text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                            We are still growing, learning and developing this vision, but our commitment is clear: we want Eyre to become a company whose impact can be seen beyond the journeys we organise. Every step towards this vision matters. Every opportunity to support a child, encourage a community initiative or promote responsible tourism brings us closer to the future we want to create.
                        </p>
                        <p className="text-sm md:text-base font-bold text-orange-400 pt-1">
                            Eyre Gorilla Adventures Ltd &ndash; More Than Safaris. Beyond Adventure, A Heart for Humanity.
                        </p>
                        <div className="pt-3 flex flex-wrap justify-center gap-3">
                            <Link
                                to="/contact"
                                className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                            >
                                Get In Touch
                            </Link>
                            <Link
                                to="/donate"
                                className="px-8 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 font-semibold uppercase tracking-wider text-sm transition-colors"
                            >
                                Donate to the Foundation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default OurPurposePage;
