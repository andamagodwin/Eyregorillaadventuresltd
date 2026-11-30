import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, InformationCircleIcon, WhatsappIcon } from '@hugeicons/core-free-icons';
import { gorillaGuideChapters, gorillaGuideHeroImage } from '../../data/gorillaGuide';

const GorillaTrekkingGuide = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToChapter = (id: string) => {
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
                    src={gorillaGuideHeroImage}
                    alt="Mountain gorilla trekking in East Africa rainforest"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/75 to-[#0f0f0f]/55" />

                <div className="relative z-10 max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        Gorilla Trekking Preparation Guide
                    </span>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        Get Ready for an Unforgettable Encounter
                    </h1>

                    <div className="mt-6 space-y-4 text-base md:text-lg text-zinc-200 max-w-3xl leading-relaxed">
                        <p>
                            Meeting mountain gorillas in their natural habitat is one of Africa&rsquo;s most extraordinary wildlife experiences. Deep in the ancient rainforests of Uganda and Rwanda, these gentle giants offer a rare opportunity to connect with nature in a truly unforgettable way.
                        </p>
                        <p>
                            However, a successful gorilla trekking experience begins long before you enter the forest. From understanding permit requirements and choosing the right clothing to preparing physically and knowing what to expect on the trail, a little preparation goes a long way.
                        </p>
                        <p>
                            At Eyre Gorilla Adventures Ltd, we want you to feel confident, comfortable and well prepared for every step of your journey. Explore our practical tips and recommendations to prepare for the adventure of a lifetime.
                        </p>
                        <p className="font-semibold text-orange-300">
                            The forest is waiting. Are you ready?
                        </p>
                    </div>

                    {/* Quick-Jump Chapter Pills */}
                    <div className="mt-8 flex flex-wrap gap-2">
                        {gorillaGuideChapters.map((ch) => (
                            <button
                                key={ch.id}
                                type="button"
                                onClick={() => scrollToChapter(ch.id)}
                                className="rounded-full border border-white/20 bg-white/10 backdrop-blur-sm hover:bg-orange-500 hover:border-orange-500 text-white text-xs font-semibold px-4 py-2 transition-colors"
                            >
                                <span className="text-orange-300 mr-1.5">{ch.number}.</span>
                                {ch.shortTitle}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content + Sticky Sidebar TOC */}
            <section className="py-14 md:py-20 px-6 md:px-12 lg:px-20 bg-zinc-50">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* Sticky Table of Contents (Desktop) */}
                    <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-6">
                        <div className="rounded-2xl bg-white border border-gray-200 p-6">
                            <p className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-4 font-['Campuni']">
                                Guide Chapters
                            </p>
                            <nav className="space-y-1.5">
                                {gorillaGuideChapters.map((ch) => (
                                    <button
                                        key={ch.id}
                                        type="button"
                                        onClick={() => scrollToChapter(ch.id)}
                                        className="w-full text-left flex items-start gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                    >
                                        <span className="font-bold text-orange-500 shrink-0">{ch.number}.</span>
                                        <span className="font-medium leading-snug">{ch.shortTitle}</span>
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="rounded-2xl bg-[#0f0f0f] text-white p-6 space-y-4">
                            <h3 className="text-base font-bold">Need help planning your trek?</h3>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                                We secure your gorilla permits, recommend the right sector &amp; lodge, and arrange porters or accessibility support in advance.
                            </p>
                            <div className="flex flex-col gap-2.5">
                                <Link
                                    to="/estimate"
                                    className="w-full text-center py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                                >
                                    Estimate Safari Cost
                                </Link>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20have%20questions%20about%20preparing%20for%20gorilla%20trekking."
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

                    {/* 8 Guide Chapters */}
                    <div className="lg:col-span-9 space-y-10">
                        {gorillaGuideChapters.map((chapter) => (
                            <article
                                key={chapter.id}
                                id={chapter.id}
                                className="rounded-3xl bg-white border border-gray-200 p-7 md:p-10 shadow-sm space-y-6"
                            >
                                {/* Chapter Header */}
                                <div className="border-b border-gray-100 pb-6">
                                    <span className="inline-flex items-center rounded-full bg-orange-500/10 text-orange-600 font-bold text-xs uppercase tracking-wider px-3.5 py-1">
                                        Chapter {chapter.number}
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-3">
                                        {chapter.number}. {chapter.title}
                                    </h2>
                                    <p className="text-base md:text-lg font-medium text-orange-600 mt-1">
                                        {chapter.subtitle}
                                    </p>
                                </div>

                                {/* Chapter Image */}
                                <figure className="overflow-hidden rounded-2xl border border-gray-100 bg-zinc-50">
                                    <div className="aspect-[16/9] w-full overflow-hidden">
                                        <img
                                            src={chapter.image}
                                            alt={chapter.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-700"
                                        />
                                    </div>
                                    <figcaption className="px-4 py-2.5 text-xs text-gray-500">
                                        {chapter.imageCaption}
                                    </figcaption>
                                </figure>

                                {/* Intro Paragraphs */}
                                <div className="space-y-3 text-base text-gray-600 leading-relaxed">
                                    {chapter.intro.map((p) => (
                                        <p key={p.slice(0, 36)}>{p}</p>
                                    ))}
                                </div>

                                {/* Numbered Items */}
                                <div>
                                    {chapter.itemsHeading && (
                                        <h3 className="text-lg font-bold text-gray-900 mb-4">
                                            {chapter.itemsHeading}
                                        </h3>
                                    )}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {chapter.items.map((item, idx) => (
                                            <div
                                                key={item.title}
                                                className="rounded-2xl bg-zinc-50 border border-gray-200/80 p-5 space-y-2"
                                            >
                                                <div className="flex items-start gap-2.5">
                                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white mt-0.5">
                                                        {idx + 1}
                                                    </span>
                                                    <h4 className="text-base font-bold text-gray-900 leading-snug">
                                                        {item.title}
                                                    </h4>
                                                </div>
                                                <p className="text-sm text-gray-600 leading-relaxed pl-8">
                                                    {item.description}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Extra Subsections */}
                                {chapter.subSections && chapter.subSections.length > 0 && (
                                    <div className="space-y-5 pt-2">
                                        {chapter.subSections.map((sub) => (
                                            <div
                                                key={sub.heading}
                                                className="rounded-2xl bg-[#f8f5f0] border border-[#eae2d4] p-6 space-y-3"
                                            >
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    {sub.heading}
                                                </h3>
                                                {sub.paragraphs?.map((p) => (
                                                    <p key={p.slice(0, 32)} className="text-sm md:text-base text-gray-700 leading-relaxed">
                                                        {p}
                                                    </p>
                                                ))}
                                                {sub.bullets && (
                                                    <div className="grid sm:grid-cols-2 gap-5 pt-1">
                                                        {sub.bullets.map((group) => (
                                                            <div key={group.label} className="space-y-2">
                                                                {group.label && (
                                                                    <p className="text-sm font-bold text-gray-900">
                                                                        {group.label}:
                                                                    </p>
                                                                )}
                                                                <ul className="space-y-2">
                                                                    {group.items.map((b) => (
                                                                        <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                                                                            <HugeiconsIcon
                                                                                icon={CheckmarkCircle02Icon}
                                                                                size={17}
                                                                                className="text-orange-500 shrink-0 mt-0.5"
                                                                            />
                                                                            <span>{b}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* A Helpful Tip from Eyre */}
                                <div className="rounded-2xl bg-orange-50 border border-orange-200/80 p-6 flex items-start gap-3.5">
                                    <HugeiconsIcon
                                        icon={InformationCircleIcon}
                                        size={24}
                                        className="text-orange-600 shrink-0 mt-0.5"
                                    />
                                    <div className="space-y-2">
                                        <p className="text-sm font-bold uppercase tracking-wider text-orange-700">
                                            A Helpful Tip from Eyre
                                        </p>
                                        {chapter.eyreTip.map((tip) => (
                                            <p key={tip.slice(0, 32)} className="text-sm md:text-base text-gray-800 leading-relaxed">
                                                {tip}
                                            </p>
                                        ))}
                                    </div>
                                </div>

                                {/* Chapter Closing */}
                                <p className="text-sm md:text-base font-medium text-gray-800 italic border-l-4 border-orange-500 pl-4">
                                    {chapter.closing}
                                </p>
                            </article>
                        ))}

                        {/* Bottom CTA Banner */}
                        <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-12 text-center space-y-5">
                            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                Ready for the Forest?
                            </span>
                            <h2 className="text-2xl md:text-4xl font-bold text-white">
                                Let Eyre Gorilla Adventures Plan Your Trek
                            </h2>
                            <p className="text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                                From securing your gorilla trekking permits and selecting the right lodge to arranging porters or mobility support, our team takes care of every detail.
                            </p>
                            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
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
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20help%20planning%20my%20gorilla%20trekking%20safari."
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

export default GorillaTrekkingGuide;
