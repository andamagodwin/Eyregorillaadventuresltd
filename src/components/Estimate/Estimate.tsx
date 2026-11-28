import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
    Calculator01Icon,
    UserGroupIcon,
    Calendar01Icon,
    BedDoubleIcon,
    Tick02Icon,
    WhatsappIcon,
    Mail01Icon,
    InformationCircleIcon,
} from '@hugeicons/core-free-icons';
import {
    accommodationTiers,
    estimatorActivities,
    estimatorLimits,
    estimatorContact,
    formatUSD,
    type AccommodationTierId,
} from '../../data/estimation';

const included = [
    '4x4 safari vehicle with fuel and driver/guide',
    'Accommodation in your chosen tier',
    'Meals while on safari',
    'Park entry fees and bottled water',
];

const notIncluded = [
    'International and domestic flights',
    'Visas and travel insurance',
    'Tips and personal items',
    'Activities outside your itinerary',
];

const clamp = (value: number, min: number, max: number): number =>
    Math.min(max, Math.max(min, value));

const Stepper = ({
    label,
    value,
    min,
    max,
    singular,
    plural,
    onChange,
}: {
    label: string;
    value: number;
    min: number;
    max: number;
    singular: string;
    plural: string;
    onChange: (value: number) => void;
}) => (
    <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-gray-900">{label}</span>
        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={() => onChange(clamp(value - 1, min, max))}
                disabled={value <= min}
                aria-label={`Decrease ${label.toLowerCase()}`}
                className="w-10 h-10 rounded-full border border-gray-200 text-xl font-bold text-gray-700 flex items-center justify-center hover:border-orange-400 hover:text-orange-600 disabled:opacity-30 disabled:hover:border-gray-200 disabled:hover:text-gray-700 transition-colors"
            >
                −
            </button>
            <span className="min-w-28 text-center font-bold text-gray-900 tabular-nums" aria-live="polite">
                {value} {value === 1 ? singular : plural}
            </span>
            <button
                type="button"
                onClick={() => onChange(clamp(value + 1, min, max))}
                disabled={value >= max}
                aria-label={`Increase ${label.toLowerCase()}`}
                className="w-10 h-10 rounded-full border border-gray-200 text-xl font-bold text-gray-700 flex items-center justify-center hover:border-orange-400 hover:text-orange-600 disabled:opacity-30 disabled:hover:border-gray-200 disabled:hover:text-gray-700 transition-colors"
            >
                +
            </button>
        </div>
    </div>
);

const Estimate = () => {
    const [travelers, setTravelers] = useState(2);
    const [days, setDays] = useState(7);
    const [tierId, setTierId] = useState<AccommodationTierId>('midrange');
    const [selectedActivities, setSelectedActivities] = useState<string[]>(['gorilla-uganda']);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const tier = accommodationTiers.find((option) => option.id === tierId) ?? accommodationTiers[1];
    const activities = estimatorActivities.filter((activity) => selectedActivities.includes(activity.id));

    const baseCost = days * travelers * tier.dailyRatePerPerson;
    const activitiesCost = activities.reduce(
        (sum, activity) => sum + activity.pricePerPerson * travelers,
        0,
    );
    const total = baseCost + activitiesCost;

    const quoteMessage = useMemo(() => {
        const activityList = activities.length > 0
            ? activities.map((activity) => activity.name).join(', ')
            : 'none yet';
        return `Hello Eyre Gorilla Adventures, I would like an exact quote for my safari.\n\nMy estimate: ${travelers} ${travelers === 1 ? 'traveler' : 'travelers'}, ${days} days, ${tier.name} accommodation.\nActivities: ${activityList}.\nEstimated total: ${formatUSD(total)} (${formatUSD(total / travelers)} per person).`;
    }, [travelers, days, tier, activities, total]);

    const whatsappLink = `https://wa.me/${estimatorContact.whatsappNumber}?text=${encodeURIComponent(quoteMessage)}`;
    const chatLink = `https://wa.me/${estimatorContact.whatsappNumber}?text=${encodeURIComponent('Hello Eyre Gorilla Adventures, I have a question about my safari estimate.')}`;
    const emailLink = `mailto:${estimatorContact.email}?subject=${encodeURIComponent('Safari quote request')}&body=${encodeURIComponent(quoteMessage)}`;

    const toggleActivity = (id: string) => {
        setSelectedActivities((current) =>
            current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
        );
    };

    return (
        <main className="bg-white">
            {/* Hero */}
            <section className="relative bg-[#0f0f0f] pt-32 pb-14 lg:pt-40 lg:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        <HugeiconsIcon icon={Calculator01Icon} size={16} />
                        Price Estimator
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-3xl">
                        What will your safari cost?
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-300 mt-5 max-w-2xl leading-relaxed">
                        Tell us your group size, trip length, comfort level and the activities
                        you want. You get an instant estimate, then we confirm an exact quote.
                    </p>
                </div>
            </section>

            {/* Calculator */}
            <section className="bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-start">
                    {/* Inputs */}
                    <div className="space-y-8">
                        {/* Travelers + days */}
                        <div className="rounded-2xl border border-gray-200 p-6 md:p-8 space-y-6">
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={UserGroupIcon} size={20} />
                                </span>
                                Your group and trip length
                            </h2>
                            <Stepper
                                label="Travelers"
                                value={travelers}
                                min={estimatorLimits.minTravelers}
                                max={estimatorLimits.maxTravelers}
                                singular="traveler"
                                plural="travelers"
                                onChange={setTravelers}
                            />
                            <Stepper
                                label="Days"
                                value={days}
                                min={estimatorLimits.minDays}
                                max={estimatorLimits.maxDays}
                                singular="day"
                                plural="days"
                                onChange={setDays}
                            />
                            <p className="text-sm text-gray-500">
                                Groups larger than {estimatorLimits.maxTravelers} or trips outside{' '}
                                {estimatorLimits.minDays}–{estimatorLimits.maxDays} days?{' '}
                                <Link to="/#contact" className="font-semibold text-orange-600 hover:text-orange-700">
                                    Talk to us
                                </Link>{' '}
                                for a tailored quote.
                            </p>
                        </div>

                        {/* Accommodation tier */}
                        <fieldset className="rounded-2xl border border-gray-200 p-6 md:p-8">
                            <legend className="sr-only">Accommodation tier</legend>
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={BedDoubleIcon} size={20} />
                                </span>
                                Where do you want to sleep?
                            </h2>
                            <div className="grid sm:grid-cols-3 gap-4 mt-6">
                                {accommodationTiers.map((option) => {
                                    const selected = option.id === tierId;
                                    return (
                                        <button
                                            key={option.id}
                                            type="button"
                                            onClick={() => setTierId(option.id)}
                                            aria-pressed={selected}
                                            className={`rounded-2xl border-2 p-5 text-left transition-colors duration-200 ${
                                                selected
                                                    ? 'border-orange-500 bg-orange-50'
                                                    : 'border-gray-200 hover:border-orange-300'
                                            }`}
                                        >
                                            <span className="flex items-center justify-between gap-2">
                                                <span className="font-bold text-gray-900">{option.name}</span>
                                                {selected && (
                                                    <span className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0">
                                                        <HugeiconsIcon icon={Tick02Icon} size={14} />
                                                    </span>
                                                )}
                                            </span>
                                            <span className="block text-2xl font-bold text-orange-600 mt-3 tabular-nums">
                                                {formatUSD(option.dailyRatePerPerson)}
                                                <span className="text-sm font-semibold text-gray-500"> /day</span>
                                            </span>
                                            <span className="block text-sm text-gray-600 mt-2 leading-relaxed">
                                                {option.description}
                                            </span>
                                            <span className="block text-xs text-gray-500 mt-2">
                                                {option.examples}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                            <p className="text-sm text-gray-500 mt-4">
                                Per person per day, covering vehicle, guide, lodging, meals and park entries.
                            </p>
                        </fieldset>

                        {/* Activities */}
                        <fieldset className="rounded-2xl border border-gray-200 p-6 md:p-8">
                            <legend className="sr-only">Activities</legend>
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={Calendar01Icon} size={20} />
                                </span>
                                Which activities do you want?
                            </h2>
                            <div className="space-y-3 mt-6">
                                {estimatorActivities.map((activity) => {
                                    const selected = selectedActivities.includes(activity.id);
                                    return (
                                        <button
                                            key={activity.id}
                                            type="button"
                                            onClick={() => toggleActivity(activity.id)}
                                            aria-pressed={selected}
                                            className={`w-full rounded-2xl border-2 p-5 flex items-center gap-4 text-left transition-colors duration-200 ${
                                                selected
                                                    ? 'border-orange-500 bg-orange-50'
                                                    : 'border-gray-200 hover:border-orange-300'
                                            }`}
                                        >
                                            <span
                                                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                                                    selected ? 'border-orange-500 bg-orange-500 text-white' : 'border-gray-300 text-transparent'
                                                }`}
                                            >
                                                <HugeiconsIcon icon={Tick02Icon} size={14} />
                                            </span>
                                            <span className="flex-1">
                                                <span className="block font-bold text-gray-900">{activity.name}</span>
                                                <span className="block text-sm text-gray-500 mt-0.5">{activity.note}</span>
                                            </span>
                                            <span className="font-bold text-gray-900 tabular-nums shrink-0">
                                                {formatUSD(activity.pricePerPerson)}
                                                <span className="text-sm font-semibold text-gray-500"> pp</span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    </div>

                    {/* Result */}
                    <div>
                    <div className="lg:sticky lg:top-24 rounded-2xl bg-[#0f0f0f] text-white p-6 md:p-8 shadow-sm">
                        <span className="text-orange-400 font-bold text-sm uppercase inline-block font-['Campuni']">
                            Your Estimate
                        </span>
                        <p className="text-5xl font-bold mt-3 tabular-nums" aria-live="polite">
                            {formatUSD(total)}
                        </p>
                        <p className="text-zinc-300 mt-2">
                            {formatUSD(total / travelers)} per person · {travelers}{' '}
                            {travelers === 1 ? 'traveler' : 'travelers'} · {days} days · {tier.name}
                        </p>

                        <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10 text-sm">
                            <div className="flex items-start justify-between gap-4 py-3">
                                <dt className="text-zinc-300">
                                    Safari base — {days} days × {travelers}{' '}
                                    {travelers === 1 ? 'traveler' : 'travelers'} × {formatUSD(tier.dailyRatePerPerson)}
                                </dt>
                                <dd className="font-semibold tabular-nums shrink-0">{formatUSD(baseCost)}</dd>
                            </div>
                            {activities.map((activity) => (
                                <div key={activity.id} className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-zinc-300">
                                        {activity.name} — {travelers} × {formatUSD(activity.pricePerPerson)}
                                    </dt>
                                    <dd className="font-semibold tabular-nums shrink-0">
                                        {formatUSD(activity.pricePerPerson * travelers)}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <div className="flex flex-col gap-3 mt-6">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                            >
                                <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                Request Exact Quote
                            </a>
                            <a
                                href={emailLink}
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/20 transition-colors duration-300"
                            >
                                <HugeiconsIcon icon={Mail01Icon} size={18} />
                                Email This Estimate
                            </a>
                        </div>

                        <p className="flex gap-2 text-xs text-zinc-400 mt-6 leading-relaxed">
                            <HugeiconsIcon icon={InformationCircleIcon} size={16} className="shrink-0 mt-0.5" />
                            A rough guide only. The final price depends on season, lodge
                            availability and permit fees at booking time — your exact quote
                            is confirmed when you contact us.
                        </p>
                    </div>
                    <a
                        href={chatLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm px-6 py-4 shadow-sm transition-colors duration-300 lg:sticky lg:top-auto"
                    >
                        <HugeiconsIcon icon={WhatsappIcon} size={20} />
                        Chat on WhatsApp
                    </a>
                    </div>
                </div>
            </section>

            {/* Included / excluded */}
            <section className="bg-zinc-50 py-12 md:py-16 px-6 md:px-12 lg:px-20 border-t border-gray-100">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-white border border-gray-200 p-8">
                        <h2 className="text-xl font-bold text-gray-900">What the daily rate covers</h2>
                        <ul className="mt-5 space-y-3">
                            {included.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-gray-600">
                                    <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <HugeiconsIcon icon={Tick02Icon} size={14} />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-2xl bg-white border border-gray-200 p-8">
                        <h2 className="text-xl font-bold text-gray-900">Not included</h2>
                        <ul className="mt-5 space-y-3">
                            {notIncluded.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-gray-600">
                                    <span className="w-6 h-6 rounded-full bg-zinc-100 text-zinc-500 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                                        −
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Estimate;
