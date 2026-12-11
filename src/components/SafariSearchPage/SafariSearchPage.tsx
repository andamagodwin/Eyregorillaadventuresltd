import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon, Calculator01Icon } from '@hugeicons/core-free-icons';
import SafariSearchBar from '../SafariSearchBar';
import {
    safariCatalog,
    filterSafaris,
    destinationOptions,
    categoryOptions,
    durationOptions,
    priceRangeOptions,
    type SafariSearchFilters,
    type SearchDestination,
    type SearchCategory,
    type SearchDuration,
    type SearchPriceRange,
} from '../../data/safariCatalog';

type SortMode = 'recommended' | 'price-asc' | 'price-desc' | 'duration-asc';

const destinationNames: Record<string, string> = {
    uganda: 'Uganda',
    rwanda: 'Rwanda',
    tanzania: 'Tanzania',
};

const SafariSearchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [sortMode, setSortMode] = useState<SortMode>('recommended');

    const filters: SafariSearchFilters = useMemo(
        () => ({
            destination: (searchParams.get('destination') as SearchDestination) || '',
            category: (searchParams.get('category') as SearchCategory) || '',
            duration: (searchParams.get('duration') as SearchDuration) || '',
            price: (searchParams.get('price') as SearchPriceRange) || '',
        }),
        [searchParams]
    );

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [searchParams]);

    const applyFilters = (next: SafariSearchFilters) => {
        const params = new URLSearchParams();
        if (next.destination) params.set('destination', next.destination);
        if (next.category) params.set('category', next.category);
        if (next.duration) params.set('duration', next.duration);
        if (next.price) params.set('price', next.price);
        setSearchParams(params);
    };

    const clearAll = () => {
        setSearchParams(new URLSearchParams());
    };

    const removeFilter = (key: keyof SafariSearchFilters) => {
        applyFilters({ ...filters, [key]: '' });
    };

    const results = useMemo(() => {
        const matched = filterSafaris(safariCatalog, filters);
        if (sortMode === 'price-asc') return [...matched].sort((a, b) => a.priceUsd - b.priceUsd);
        if (sortMode === 'price-desc') return [...matched].sort((a, b) => b.priceUsd - a.priceUsd);
        if (sortMode === 'duration-asc') return [...matched].sort((a, b) => a.days - b.days);
        return matched;
    }, [filters, sortMode]);

    const activeChips = useMemo(() => {
        const chips: { key: keyof SafariSearchFilters; label: string }[] = [];
        if (filters.destination) {
            const label = destinationOptions.find((o) => o.value === filters.destination)?.label;
            if (label) chips.push({ key: 'destination', label });
        }
        if (filters.category) {
            const label = categoryOptions.find((o) => o.value === filters.category)?.label;
            if (label) chips.push({ key: 'category', label });
        }
        if (filters.duration) {
            const label = durationOptions.find((o) => o.value === filters.duration)?.label;
            if (label) chips.push({ key: 'duration', label });
        }
        if (filters.price) {
            const label = priceRangeOptions.find((o) => o.value === filters.price)?.label;
            if (label) chips.push({ key: 'price', label });
        }
        return chips;
    }, [filters]);

    const customWhatsappLink = useMemo(() => {
        const summary =
            activeChips.length > 0
                ? activeChips.map((c) => c.label).join(', ')
                : 'East African Safari';
        const msg = `Hello Eyre Gorilla Adventures Ltd, I searched for a safari (${summary}) and would love a custom itinerary and quote.`;
        return `https://wa.me/256750537127?text=${encodeURIComponent(msg)}`;
    }, [activeChips]);

    return (
        <main className="bg-zinc-50 min-h-screen">
            {/* Dark Hero + Embedded Search Bar */}
            <section className="relative bg-[#0f0f0f] pt-32 pb-14 lg:pt-40 lg:pb-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto space-y-8">
                    <div>
                        <span className="inline-flex items-center rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Safari Finder
                        </span>
                        <h1 className="text-3xl sm:text-5xl font-bold text-white mt-4 leading-tight">
                            Explore East African Safaris
                        </h1>
                        <p className="text-base md:text-lg text-zinc-300 mt-3 max-w-2xl leading-relaxed">
                            Filter by destination, category, duration, and price range — every itinerary can be tailored around your dates and travel style.
                        </p>
                    </div>

                    <SafariSearchBar initialFilters={filters} onSearch={applyFilters} />
                </div>
            </section>

            {/* Results Section */}
            <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    {/* Summary + Active Filter Chips + Sort */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200">
                        <div className="space-y-2">
                            <p className="text-lg font-bold text-gray-900">
                                {results.length}{' '}
                                {results.length === 1 ? 'matching safari' : 'matching safaris'}
                            </p>
                            {activeChips.length > 0 && (
                                <div className="flex flex-wrap items-center gap-2">
                                    {activeChips.map((chip) => (
                                        <button
                                            key={chip.key}
                                            type="button"
                                            onClick={() => removeFilter(chip.key)}
                                            className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold px-3 py-1 hover:bg-orange-100 transition-colors"
                                        >
                                            {chip.label}
                                            <span aria-hidden="true" className="font-bold">
                                                ×
                                            </span>
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={clearAll}
                                        className="text-xs font-semibold text-gray-500 hover:text-orange-600 underline underline-offset-2 ml-1"
                                    >
                                        Clear all
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2.5 self-start md:self-auto">
                            <label htmlFor="safari-sort" className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                Sort by
                            </label>
                            <select
                                id="safari-sort"
                                value={sortMode}
                                onChange={(e) => setSortMode(e.target.value as SortMode)}
                                className="rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-800 focus:border-orange-500 focus:outline-none"
                            >
                                <option value="recommended">Recommended</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                                <option value="duration-asc">Duration: Shortest First</option>
                            </select>
                        </div>
                    </div>

                    {/* Matching Cards Grid */}
                    {results.length > 0 ? (
                        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                            {results.map((tour) => {
                                const tourWaLink = `https://wa.me/256750537127?text=${encodeURIComponent(
                                    `Hello Eyre Gorilla Adventures Ltd, I am interested in the "${tour.title}" (${tour.durationLabel}, ${tour.priceLabel}). Please share more details.`
                                )}`;
                                return (
                                    <article
                                        key={tour.id}
                                        className="rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
                                    >
                                        <div className="relative h-56 overflow-hidden">
                                            <img
                                                src={tour.image}
                                                alt={tour.title}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                            />
                                            <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                                                {tour.destinations.map((d) => (
                                                    <span
                                                        key={d}
                                                        className="rounded-full bg-black/75 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white"
                                                    >
                                                        {destinationNames[d]}
                                                    </span>
                                                ))}
                                                <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                                                    {tour.durationLabel}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                                                    {tour.categoryLabel}
                                                </span>
                                                <span className="text-sm font-extrabold text-gray-900 tabular-nums">
                                                    {tour.priceLabel}
                                                </span>
                                            </div>

                                            <h2 className="text-xl font-bold text-gray-900 mt-2 leading-snug">
                                                {tour.title}
                                            </h2>

                                            <p className="text-sm text-gray-600 mt-2.5 leading-relaxed">
                                                {tour.summary}
                                            </p>

                                            <ul className="mt-4 space-y-1.5 text-xs md:text-sm text-gray-700">
                                                {tour.highlights.map((h) => (
                                                    <li key={h} className="flex items-start gap-2">
                                                        <HugeiconsIcon
                                                            icon={CheckmarkCircle02Icon}
                                                            size={16}
                                                            className="text-orange-500 shrink-0 mt-0.5"
                                                        />
                                                        <span>{h}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="mt-auto pt-6 flex items-center gap-2.5">
                                                <Link
                                                    to={tour.route}
                                                    className="flex-1 text-center py-3 px-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                                >
                                                    View Details &rarr;
                                                </Link>
                                                <a
                                                    href={tourWaLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Inquire about ${tour.title} on WhatsApp`}
                                                    className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-xs transition-colors shrink-0"
                                                >
                                                    <HugeiconsIcon icon={WhatsappIcon} size={16} />
                                                    WhatsApp
                                                </a>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        /* Empty State — Tailor-Made Safari Fallback */
                        <div className="mt-10 rounded-3xl bg-white border border-gray-200 p-8 md:p-12 text-center max-w-3xl mx-auto space-y-5">
                            <span className="inline-block rounded-full bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider px-4 py-1.5">
                                Custom Safari Available
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                                No exact pre-built match — we can tailor this trip for you!
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                Every Eyre Gorilla Adventures itinerary can be customized to your exact destination, duration, and budget. Clear your filters to browse all {safariCatalog.length} safaris, estimate your custom trip cost, or chat with our planners directly.
                            </p>
                            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={clearAll}
                                    className="px-7 py-3.5 rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                >
                                    Show All Safaris
                                </button>
                                <Link
                                    to="/estimate"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                >
                                    <HugeiconsIcon icon={Calculator01Icon} size={16} />
                                    Estimate Custom Safari
                                </Link>
                                <a
                                    href={customWhatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={16} />
                                    Request on WhatsApp
                                </a>
                            </div>
                        </div>
                    )}

                    {/* Bottom Custom Estimate Banner */}
                    <div className="mt-14 rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                            <span className="text-orange-400 text-xs font-bold uppercase tracking-wider font-['Campuni']">
                                Want an Exact Breakdown?
                            </span>
                            <h3 className="text-2xl font-bold">
                                Build Your Own Safari Price Estimate
                            </h3>
                            <p className="text-sm md:text-base text-zinc-300">
                                Mix national parks, gorilla &amp; chimpanzee permits, accommodation tiers, and group sizes to get an instant itemized estimate.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link
                                to="/estimate"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors"
                            >
                                <HugeiconsIcon icon={Calculator01Icon} size={18} />
                                Price Estimator
                            </Link>
                            <a
                                href={customWhatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors"
                            >
                                <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default SafariSearchPage;
