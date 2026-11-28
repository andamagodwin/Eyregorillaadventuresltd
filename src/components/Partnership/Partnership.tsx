import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';

const partnerTypes = [
    'Travel Agencies',
    'Tour Operators',
    'Independent Travel Consultants',
    'Tourism Professionals',
];

const groundServices = [
    'Carefully selected accommodation',
    'Private 4x4 safari transportation',
    'Gorilla & chimpanzee trekking permits',
    'Wildlife & cultural experiences',
    'Professional licensed tour guides',
    'Customised private & group itineraries',
];

const Partnership = () => {
    const scrollToContact = () => {
        const el = document.getElementById('contact');
        if (el) {
            window.scrollTo({
                top: el.getBoundingClientRect().top + window.pageYOffset - 80,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section
            id="partnership"
            className="relative bg-zinc-50 py-16 md:py-24 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100"
        >
            <div className="max-w-7xl mx-auto">
                <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-12 lg:p-16 shadow-2xl overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        {/* Left Copy */}
                        <div className="lg:col-span-7 space-y-5">
                            <span className="inline-flex items-center rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                                Travel Trade &amp; Partnerships
                            </span>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                                Become an Eyre Travel Partner
                            </h2>

                            <p className="text-xl font-medium text-orange-300 leading-relaxed">
                                Let&rsquo;s create unforgettable African journeys together.
                            </p>

                            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                                At Eyre Gorilla Adventures Ltd, we believe that meaningful partnerships are the foundation of exceptional travel experiences.
                            </p>

                            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                                We welcome travel agencies, tour operators, independent travel consultants and tourism professionals from around the world to partner with us in showcasing the beauty of Uganda, Rwanda and Tanzania.
                            </p>

                            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                                As your trusted local safari partner, we take care of the ground arrangements, including accommodation, transportation, gorilla and chimpanzee trekking permits, wildlife experiences, professional tour guides and customized safari itineraries.
                            </p>

                            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
                                Whether you are planning a private safari, a group adventure or a tailor-made African holiday, our team is ready to work alongside you to deliver memorable experiences for your clients.
                            </p>

                            <p className="text-base md:text-lg text-zinc-200 leading-relaxed">
                                Let&rsquo;s grow together, create opportunities and bring more travellers closer to Africa.
                            </p>

                            <p className="text-base md:text-lg font-bold text-white pt-1">
                                Eyre Gorilla Adventures Ltd &ndash; Uncovering Hidden Gems.
                            </p>
                        </div>

                        {/* Right Highlights & CTAs */}
                        <div className="lg:col-span-5 rounded-2xl bg-white/5 border border-white/10 p-7 md:p-8 space-y-6">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-orange-400">
                                    Who We Partner With
                                </h3>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {partnerTypes.map((type) => (
                                        <span
                                            key={type}
                                            className="rounded-full bg-white/10 border border-white/10 px-3.5 py-1.5 text-xs md:text-sm font-medium text-zinc-100"
                                        >
                                            {type}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="border-t border-white/10 pt-6">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-orange-400">
                                    Ground Handling in Uganda, Rwanda &amp; Tanzania
                                </h3>
                                <ul className="mt-4 space-y-3">
                                    {groundServices.map((service) => (
                                        <li key={service} className="flex items-start gap-3 text-sm md:text-base text-zinc-200">
                                            <HugeiconsIcon
                                                icon={CheckmarkCircle02Icon}
                                                size={20}
                                                strokeWidth={1.75}
                                                className="text-orange-400 shrink-0 mt-0.5"
                                            />
                                            <span>{service}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="border-t border-white/10 pt-6 flex flex-col gap-3">
                                <button
                                    type="button"
                                    onClick={scrollToContact}
                                    className="w-full px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    Partner With Us
                                </button>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20am%20interested%20in%20becoming%20an%20Eyre%20Travel%20Partner."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    WhatsApp Partnership Team
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partnership;
