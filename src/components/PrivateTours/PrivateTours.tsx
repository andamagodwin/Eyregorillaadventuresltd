import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Car03Icon, UserStar01Icon, Calendar03Icon, Route01Icon, WhatsappIcon, ArrowRight01Icon } from '@hugeicons/core-free-icons';

const startingPrice = '$2,500';

const perks = [
    { icon: Car03Icon, label: 'Private 4x4 vehicle' },
    { icon: UserStar01Icon, label: 'Your own driver-guide' },
    { icon: Calendar03Icon, label: 'Travel on your dates' },
    { icon: Route01Icon, label: 'Itinerary built around you' },
];

const whatsappLink =
    'https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20plan%20a%20private%20tour.';

const PrivateTours = () => {
    return (
        <section id="private-tours" className="relative overflow-hidden bg-[#0f0f0f] py-16 md:py-24 px-6 md:px-12 lg:px-20 z-10">
            {/* Background photo */}
            <img
                src="https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293830/eyre_gorilla/car01.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[30%_62%]"
            />
            <div className="absolute inset-0 bg-black/50 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/70 lg:via-black/40 lg:to-transparent" />

            <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-center">
                {/* Price stamp */}
                <div className="flex justify-start lg:justify-center lg:order-last">
                    <div className="group relative w-52 h-52 md:w-64 md:h-64 -rotate-6 hover:rotate-0 transition-transform duration-500">
                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-orange-400/80" />
                        <div className="absolute inset-3 rounded-full border border-orange-400/60 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-orange-300 font-['Campuni']">
                                Private Tours
                            </span>
                            <span className="text-sm md:text-base italic text-zinc-300 mt-2">from</span>
                            <span className="text-5xl md:text-6xl font-extrabold text-white leading-none mt-1 font-['Campuni']">
                                {startingPrice}
                            </span>
                            <span className="w-12 h-px bg-orange-400/60 mt-3" />
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-orange-300 mt-3 font-['Campuni']">
                                Starting Price
                            </span>
                        </div>
                    </div>
                </div>

                {/* Text */}
                <div>
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                        Private Tours
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 leading-tight drop-shadow-lg">
                        Your own safari, at your own pace.
                    </h2>
                    <p className="text-lg text-zinc-100 mt-5 leading-relaxed max-w-xl drop-shadow-md">
                        Travel with a 4x4 and driver-guide that are yours alone, on dates that suit you. Linger
                        at a sighting, take the scenic route, or change the plan as you go. Private tours start
                        from <span className="font-bold text-orange-400">{startingPrice}</span>.
                    </p>

                    <ul className="grid grid-cols-2 gap-3 mt-8 max-w-xl">
                        {perks.map((perk) => (
                            <li key={perk.label} className="flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 rounded-xl bg-black/40 backdrop-blur-sm border border-white/15 px-4 py-3">
                                <span className="w-9 h-9 rounded-lg bg-orange-500/15 text-orange-400 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={perk.icon} size={20} />
                                </span>
                                <span className="text-sm font-semibold text-white">{perk.label}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-4 mt-10">
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                        >
                            <HugeiconsIcon icon={WhatsappIcon} size={18} />
                            Plan My Private Tour
                        </a>
                        <Link
                            to="/services/private-tours"
                            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-white/30 text-white font-semibold uppercase tracking-wider text-sm hover:border-orange-400 hover:text-orange-400 transition-colors duration-300"
                        >
                            See What's Included
                            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                        </Link>
                    </div>

                    <p className="text-xs text-zinc-200 mt-5 drop-shadow-md">
                        Final price depends on trip length, group size and your choice of lodges.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PrivateTours;
