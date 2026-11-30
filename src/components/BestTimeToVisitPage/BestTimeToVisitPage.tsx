import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, InformationCircleIcon, WhatsappIcon } from '@hugeicons/core-free-icons';
import { ugandaMonths, ratingConfig, seasonOverview } from '../../data/whenToVisit';

const heroImage =
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293941/eyre_gorilla/images/safari2.jpg';

const BestTimeToVisitPage = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.replace('#', '');
            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) {
                    window.scrollTo({
                        top: el.getBoundingClientRect().top + window.pageYOffset - 100,
                        behavior: 'smooth',
                    });
                }
            }, 120);
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    const scrollToMonth = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            window.scrollTo({
                top: el.getBoundingClientRect().top + window.pageYOffset - 100,
                behavior: 'smooth',
            });
        }
    };

    return (
        <main className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
                <img
                    src={heroImage}
                    alt="Uganda safari landscapes across the seasons"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/75 to-[#0f0f0f]/55" />

                <div className="relative z-10 max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        When to Visit Uganda
                    </span>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        Month-by-Month Safari Guide
                    </h1>

                    <div className="mt-6 space-y-4 text-base md:text-lg text-zinc-200 max-w-3xl leading-relaxed">
                        <p>
                            Uganda is a year-round travel destination, offering extraordinary experiences in every season. From tracking mountain gorillas in ancient rainforests to watching elephants roam across open savannahs, cruising along wildlife-rich waterways and discovering beautiful lakes and cultures, every month brings something special.
                        </p>
                        <p>
                            Understanding Uganda&rsquo;s seasons can help you choose the best time for your preferred activities. While the country generally experiences two drier periods and two rainy periods, weather conditions vary across different regions.
                        </p>
                        <p className="text-orange-300 font-medium">
                            At Eyre Gorilla Adventures Ltd, we help travellers plan their journeys around their interests, preferred travel dates and desired experiences.
                        </p>
                    </div>

                    {/* Quick-Jump 12 Month Pills */}
                    <div className="mt-8 flex flex-wrap gap-2">
                        {ugandaMonths.map((m) => (
                            <button
                                key={m.id}
                                type="button"
                                onClick={() => scrollToMonth(m.id)}
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm hover:bg-orange-500 hover:border-orange-500 text-white text-xs font-semibold px-4 py-2 transition-colors"
                            >
                                <span className={`w-2 h-2 rounded-full ${ratingConfig[m.rating].dot}`} />
                                {m.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Season Summary Table */}
            <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20 bg-[#f5f0e8] border-b border-[#e8e0d0]">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-8">
                        <span className="text-orange-600 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            At a Glance
                        </span>
                        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-2">
                            The Best Time to Visit Uganda
                        </h2>
                        <p className="text-gray-600 mt-3 leading-relaxed">
                            Uganda welcomes travellers throughout the year, and every season offers something different. The best time to visit ultimately depends on the experiences you wish to enjoy.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white border border-[#e8e0d0] shadow-sm">
                        <div className="grid grid-cols-1 sm:grid-cols-12 bg-[#0f0f0f] text-white text-xs font-bold uppercase tracking-wider px-6 py-4">
                            <div className="sm:col-span-4">Travel Period</div>
                            <div className="sm:col-span-8 mt-1 sm:mt-0">What Makes It Special</div>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {seasonOverview.map((row) => (
                                <div
                                    key={row.period}
                                    className="grid grid-cols-1 sm:grid-cols-12 px-6 py-4 text-sm md:text-base items-center"
                                >
                                    <div className="sm:col-span-4 font-bold text-gray-900">{row.period}</div>
                                    <div className="sm:col-span-8 text-gray-600 mt-1 sm:mt-0">{row.highlight}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 rounded-2xl bg-white/80 border border-orange-200 p-5 flex items-start gap-3">
                        <HugeiconsIcon
                            icon={InformationCircleIcon}
                            size={22}
                            className="text-orange-600 shrink-0 mt-0.5"
                        />
                        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                            Please remember that Uganda&rsquo;s weather is tropical and can be unpredictable. Conditions differ between destinations, and rainfall can occur even during the traditionally drier months.
                        </p>
                    </div>
                </div>
            </section>

            {/* 12 Months Detailed Breakdown */}
            <section className="py-14 md:py-20 px-6 md:px-12 lg:px-20 bg-zinc-50">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* Sticky Month Sidebar (Desktop) */}
                    <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-6">
                        <div className="rounded-2xl bg-white border border-gray-200 p-6">
                            <p className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-4 font-['Campuni']">
                                Jump to Month
                            </p>
                            <nav className="grid grid-cols-2 gap-1.5">
                                {ugandaMonths.map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => scrollToMonth(m.id)}
                                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors text-left"
                                    >
                                        <span className={`w-2 h-2 rounded-full shrink-0 ${ratingConfig[m.rating].dot}`} />
                                        <span>{m.name}</span>
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="rounded-2xl bg-[#0f0f0f] text-white p-6 space-y-4">
                            <h3 className="text-base font-bold">Not sure which month fits?</h3>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                                Tell us your preferred dates and must-see wildlife — we will check gorilla permit availability and suggest the best route.
                            </p>
                            <div className="flex flex-col gap-2.5">
                                <Link
                                    to="/estimate"
                                    className="w-full text-center py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                                >
                                    Estimate Safari Cost
                                </Link>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20advice%20on%20the%20best%20month%20to%20visit%20Uganda."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={15} />
                                    WhatsApp Team Eyre
                                </a>
                            </div>
                        </div>
                    </aside>

                    {/* Month Articles */}
                    <div className="lg:col-span-9 space-y-8">
                        {ugandaMonths.map((month) => {
                            const cfg = ratingConfig[month.rating];
                            return (
                                <article
                                    key={month.id}
                                    id={month.id}
                                    className="rounded-3xl bg-white border border-gray-200 p-7 md:p-10 shadow-sm space-y-6"
                                >
                                    {/* Month Header */}
                                    <div className="border-b border-gray-100 pb-5">
                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <span className="inline-flex items-center rounded-full bg-orange-500/10 text-orange-600 font-bold text-xs uppercase tracking-wider px-3.5 py-1">
                                                {month.season}
                                            </span>
                                            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${cfg.badge}`}>
                                                <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                                                {month.rating} &middot; {month.rainfall} Rainfall
                                            </span>
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-3">
                                            {month.headline}
                                        </h2>
                                    </div>

                                    {/* Intro Paragraphs */}
                                    <div className="space-y-3 text-base text-gray-600 leading-relaxed">
                                        {month.paragraphs.map((p) => (
                                            <p key={p.slice(0, 36)}>{p}</p>
                                        ))}
                                    </div>

                                    {/* Why Visit + Recommended Destinations */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="rounded-2xl bg-zinc-50 border border-gray-200/80 p-6 space-y-3">
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                                                Why visit in {month.name}?
                                            </h3>
                                            <ul className="space-y-2.5 text-sm text-gray-700">
                                                {month.whyVisit.map((item) => (
                                                    <li key={item} className="flex items-start gap-2.5">
                                                        <HugeiconsIcon
                                                            icon={CheckmarkCircle02Icon}
                                                            size={18}
                                                            className="text-orange-500 shrink-0 mt-0.5"
                                                        />
                                                        <span className="leading-relaxed">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="rounded-2xl bg-zinc-50 border border-gray-200/80 p-6 space-y-3">
                                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                                                Recommended destinations &amp; experiences
                                            </h3>
                                            <ul className="space-y-2.5 text-sm text-gray-700">
                                                {month.destinations.map((dest) => (
                                                    <li key={dest} className="flex items-start gap-2.5">
                                                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                                                        <span className="leading-relaxed">{dest}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Best Suited For */}
                                    <div className="rounded-2xl bg-orange-50 border border-orange-100 px-5 py-4 text-sm md:text-base text-gray-800 leading-relaxed">
                                        <span className="font-bold text-gray-900">Best suited for: </span>
                                        {month.bestSuitedFor}
                                    </div>
                                </article>
                            );
                        })}

                        {/* Plan Your Uganda Adventure With Eyre */}
                        <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-12 space-y-5">
                            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                Plan Your Uganda Adventure With Eyre
                            </span>
                            <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                                Your African adventure should be planned around the experiences that matter most to you.
                            </h2>
                            <div className="space-y-3 text-base text-zinc-300 leading-relaxed">
                                <p>
                                    Whether you dream of standing face-to-face with mountain gorillas in Bwindi, discovering chimpanzees in Kibale, watching elephants in Queen Elizabeth National Park, searching for the famous shoebill in Mabamba or exploring the breathtaking landscapes of Murchison Falls, Eyre Gorilla Adventures Ltd is here to help make your journey memorable.
                                </p>
                                <p>
                                    We organise personalised safari experiences across Uganda, Rwanda and Tanzania, helping travellers choose suitable destinations, accommodation, activities and travel arrangements.
                                </p>
                                <p>
                                    From luxury escapes and romantic honeymoons to family holidays, wildlife photography trips and cultural adventures, we believe every journey deserves thoughtful planning.
                                </p>
                                <p className="text-white font-semibold pt-1">
                                    Your journey begins with a conversation. Let us help you discover Africa.
                                </p>
                                <p className="text-orange-400 font-bold text-sm uppercase tracking-wider">
                                    Eyre Gorilla Adventures Ltd &ndash; Uncovering Hidden Gems.
                                </p>
                            </div>
                            <div className="pt-3 flex flex-wrap gap-3">
                                <Link
                                    to="/#contact"
                                    className="px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    Start an Enquiry
                                </Link>
                                <Link
                                    to="/estimate"
                                    className="px-8 py-4 rounded-full border border-white/30 text-white hover:bg-white/10 font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    Estimate Safari Cost
                                </Link>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20help%20planning%20my%20Uganda%20safari."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    WhatsApp Us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default BestTimeToVisitPage;
