import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    destinationOptions,
    categoryOptions,
    durationOptions,
    priceRangeOptions,
    type SearchDestination,
    type SearchCategory,
    type SearchDuration,
    type SearchPriceRange,
    type SafariSearchFilters,
} from '../../data/safariCatalog';

interface SafariSearchBarProps {
    floating?: boolean;
    initialFilters?: Partial<SafariSearchFilters>;
    onSearch?: (filters: SafariSearchFilters) => void;
}

const selectBaseClass =
    'w-full appearance-none rounded-lg bg-[#161a18] border border-white/15 px-4 py-3.5 pr-10 text-sm font-medium text-white transition-colors focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/40 cursor-pointer';

const ChevronDown = () => (
    <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

const SafariSearchBar = ({ floating = false, initialFilters, onSearch }: SafariSearchBarProps) => {
    const navigate = useNavigate();

    const [destination, setDestination] = useState<SearchDestination>(
        initialFilters?.destination ?? ''
    );
    const [category, setCategory] = useState<SearchCategory>(initialFilters?.category ?? '');
    const [duration, setDuration] = useState<SearchDuration>(initialFilters?.duration ?? '');
    const [price, setPrice] = useState<SearchPriceRange>(initialFilters?.price ?? '');

    useEffect(() => {
        if (!initialFilters) return;
        setDestination(initialFilters.destination ?? '');
        setCategory(initialFilters.category ?? '');
        setDuration(initialFilters.duration ?? '');
        setPrice(initialFilters.price ?? '');
    }, [
        initialFilters?.destination,
        initialFilters?.category,
        initialFilters?.duration,
        initialFilters?.price,
    ]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const filters: SafariSearchFilters = { destination, category, duration, price };

        if (onSearch) {
            onSearch(filters);
            return;
        }

        const params = new URLSearchParams();
        if (destination) params.set('destination', destination);
        if (category) params.set('category', category);
        if (duration) params.set('duration', duration);
        if (price) params.set('price', price);

        const qs = params.toString();
        navigate(qs ? `/safaris?${qs}` : '/safaris');
    };

    const formContent = (
        <form
            onSubmit={handleSubmit}
            aria-label="Search safaris"
            className="w-full rounded-2xl bg-[#0b1f17] border border-white/10 p-4 sm:p-5 shadow-2xl"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-3 items-center">
                {/* Destination */}
                <div className="relative">
                    <label htmlFor="safari-search-destination" className="sr-only">
                        Destination
                    </label>
                    <select
                        id="safari-search-destination"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value as SearchDestination)}
                        className={selectBaseClass}
                    >
                        {destinationOptions.map((opt) => (
                            <option key={opt.value || 'all'} value={opt.value} className="bg-[#0f1714] text-white">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown />
                </div>

                {/* Category */}
                <div className="relative">
                    <label htmlFor="safari-search-category" className="sr-only">
                        Category
                    </label>
                    <select
                        id="safari-search-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as SearchCategory)}
                        className={selectBaseClass}
                    >
                        {categoryOptions.map((opt) => (
                            <option key={opt.value || 'all'} value={opt.value} className="bg-[#0f1714] text-white">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown />
                </div>

                {/* Duration */}
                <div className="relative">
                    <label htmlFor="safari-search-duration" className="sr-only">
                        Duration
                    </label>
                    <select
                        id="safari-search-duration"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value as SearchDuration)}
                        className={selectBaseClass}
                    >
                        {durationOptions.map((opt) => (
                            <option key={opt.value || 'all'} value={opt.value} className="bg-[#0f1714] text-white">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown />
                </div>

                {/* Price Range */}
                <div className="relative">
                    <label htmlFor="safari-search-price" className="sr-only">
                        Price Range
                    </label>
                    <select
                        id="safari-search-price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value as SearchPriceRange)}
                        className={selectBaseClass}
                    >
                        {priceRangeOptions.map((opt) => (
                            <option key={opt.value || 'all'} value={opt.value} className="bg-[#0f1714] text-white">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown />
                </div>

                {/* Search Button */}
                <button
                    type="submit"
                    className="w-full lg:w-auto sm:col-span-2 lg:col-span-1 px-8 py-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm tracking-wide transition-colors duration-200 cursor-pointer shrink-0"
                >
                    Search
                </button>
            </div>
        </form>
    );

    if (floating) {
        return (
            <div
                className="relative z-30 -mt-[52px] px-4 sm:px-6 md:px-12 lg:px-20"
                style={{
                    background: 'linear-gradient(to bottom, transparent 52px, #f8f5f0 52px)',
                }}
            >
                <div className="max-w-7xl mx-auto">{formContent}</div>
            </div>
        );
    }

    return formContent;
};

export default SafariSearchBar;
