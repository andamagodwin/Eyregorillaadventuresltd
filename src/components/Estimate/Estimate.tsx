import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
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
    Car03Icon,
    GlobalIcon,
    Leaf01Icon,
} from '@hugeicons/core-free-icons';
import {
    defaultRateCard,
    destinationsList,
    visitorCategories,
    estimatorLimits,
    estimatorContact,
    loadStoredRateCard,
    saveRateCard,
    resetStoredRateCard,
    formatUSD,
    formatUGX,
    type AccommodationTierId,
    type DestinationId,
    type EstimatorRateCard,
    type FuelRouteProfileId,
    type VisitorCategoryId,
} from '../../data/estimation';
import {
    calculateSafariEstimate,
    getChildAccommodationRate,
    resolveParkUnitFee,
    resolvePermitUnitPrice,
    type ChildTraveler,
    type SelectedParkEntry,
} from '../../data/estimationEngine';
import AdminPricingModal from './AdminPricingModal';

const estimatorHowItWorks = [
    {
        step: '1',
        title: 'Choose Your Destination',
        detail: 'Select the country or safari destination you would like to explore.',
    },
    {
        step: '2',
        title: 'Select Your Travel Date',
        detail: 'Enter your intended safari start date.',
    },
    {
        step: '3',
        title: 'Choose Your Visitor Category',
        detail: 'Select the applicable visitor category.',
    },
    {
        step: '4',
        title: 'Enter Your Group Size',
        detail: 'Indicate the number of adults and children travelling.',
    },
    {
        step: '5',
        title: 'Choose Your Safari Duration',
        detail: 'Select how many days you would like to spend exploring.',
    },
    {
        step: '6',
        title: 'Select Your Accommodation Style',
        detail: 'Explore budget, mid-range or luxury accommodation options.',
    },
    {
        step: '7',
        title: 'Review Your Estimate',
        detail: 'Receive an estimated cost breakdown based on your selections.',
    },
];

const estimateCoverage = [
    {
        label: 'Accommodation',
        detail: 'Your selected accommodation category and meal arrangements.',
    },
    {
        label: 'Transportation',
        detail: 'Safari vehicle and professional driver-guide services.',
    },
    {
        label: 'Fuel',
        detail: 'An estimated fuel contribution based on the safari arrangements.',
    },
    {
        label: 'Gorilla and Chimpanzee Permits',
        detail: 'Where applicable, based on your selected activities and visitor category.',
    },
    {
        label: 'National Park Entrance Fees',
        detail: 'Applicable conservation and park entry charges.',
    },
    {
        label: 'Wildlife Activities',
        detail: 'Selected game drives, boat cruises and other safari experiences.',
    },
    {
        label: 'Additional Experiences',
        detail: 'Cultural encounters and other activities selected for your journey.',
    },
];

const notIncluded = [
    'International flights & regional/domestic flights (available on request)',
    'Visas & comprehensive travel / medical insurance',
    'Tips, laundry, alcoholic drinks & personal expenses',
    'Optional activities not selected in your estimate',
];

const clamp = (value: number, min: number, max: number): number =>
    Math.min(max, Math.max(min, value));

const getDefaultTravelDate = (): string => {
    const d = new Date();
    d.setMonth(d.getMonth() + 2);
    return d.toISOString().slice(0, 10);
};

const Stepper = ({
    label,
    subtitle,
    value,
    min,
    max,
    singular,
    plural,
    onChange,
}: {
    label: string;
    subtitle?: string;
    value: number;
    min: number;
    max: number;
    singular: string;
    plural: string;
    onChange: (value: number) => void;
}) => (
    <div className="flex items-center justify-between gap-4">
        <div>
            <span className="font-semibold text-gray-900 block">{label}</span>
            {subtitle && <span className="text-xs text-gray-500">{subtitle}</span>}
        </div>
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
    const [rateCard, setRateCard] = useState<EstimatorRateCard>(() => loadStoredRateCard());
    const [isAdminOpen, setIsAdminOpen] = useState(false);

    // Core Trip Inputs
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientPhone, setClientPhone] = useState('');
    const [specialRequests, setSpecialRequests] = useState('');
    const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
    const [bookingStatus, setBookingStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [destination, setDestination] = useState<DestinationId>('uganda');
    const [visitorCategory, setVisitorCategory] = useState<VisitorCategoryId>('fnr');
    const [travelDate, setTravelDate] = useState<string>(() => getDefaultTravelDate());
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState<ChildTraveler[]>([]);
    const [days, setDays] = useState(7);
    const [tierId, setTierId] = useState<AccommodationTierId>('midrange');
    const [fuelProfile, setFuelProfile] = useState<FuelRouteProfileId>('standard');
    const [customFuelUsd, setCustomFuelUsd] = useState<number>(500);

    // Selections
    const [selectedPermitIds, setSelectedPermitIds] = useState<string[]>(['gorilla-uganda']);
    const [selectedParks, setSelectedParks] = useState<SelectedParkEntry[]>([
        { parkId: 'ug-bwindi', days: 1 },
        { parkId: 'ug-queen-elizabeth', days: 2 },
    ]);
    const [selectedOtherActivityIds, setSelectedOtherActivityIds] = useState<string[]>([
        'act-boat-cruise',
    ]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Switch destination cleanly with sensible defaults
    const handleDestinationChange = (nextDest: DestinationId) => {
        setDestination(nextDest);
        if (nextDest === 'uganda') {
            setSelectedPermitIds(['gorilla-uganda']);
            setSelectedParks([
                { parkId: 'ug-bwindi', days: 1 },
                { parkId: 'ug-queen-elizabeth', days: 2 },
            ]);
        } else if (nextDest === 'rwanda') {
            setSelectedPermitIds(['gorilla-rwanda']);
            setSelectedParks([
                { parkId: 'rw-volcanoes', days: 1 },
                { parkId: 'rw-akagera', days: 2 },
            ]);
        } else {
            setSelectedPermitIds([]);
            setSelectedParks([
                { parkId: 'tz-serengeti', days: 3 },
                { parkId: 'tz-ngorongoro', days: 1 },
            ]);
        }
    };

    const handleChildrenCountChange = (nextCount: number) => {
        setChildren((prev) => {
            if (nextCount > prev.length) {
                const additions: ChildTraveler[] = [];
                for (let i = prev.length; i < nextCount; i++) {
                    additions.push({ id: `child-${Date.now()}-${i}`, age: 8 });
                }
                return [...prev, ...additions];
            }
            return prev.slice(0, nextCount);
        });
    };

    const updateChildAge = (id: string, age: number) => {
        setChildren((prev) => prev.map((c) => (c.id === id ? { ...c, age: clamp(age, 0, 17) } : c)));
    };

    const updateChildCustomRate = (id: string, raw: string) => {
        setChildren((prev) =>
            prev.map((c) =>
                c.id === id
                    ? { ...c, customNightlyRate: raw === '' ? undefined : Math.max(0, Number(raw)) }
                    : c
            )
        );
    };

    const togglePermit = (id: string) => {
        setSelectedPermitIds((cur) =>
            cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]
        );
    };

    const togglePark = (parkId: string) => {
        setSelectedParks((cur) => {
            const exists = cur.some((p) => p.parkId === parkId);
            if (exists) return cur.filter((p) => p.parkId !== parkId);
            return [...cur, { parkId, days: 1 }];
        });
    };

    const updateParkDays = (parkId: string, nextDays: number) => {
        setSelectedParks((cur) =>
            cur.map((p) => (p.parkId === parkId ? { ...p, days: clamp(nextDays, 1, days) } : p))
        );
    };

    const toggleOtherActivity = (id: string) => {
        setSelectedOtherActivityIds((cur) =>
            cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]
        );
    };

    const activeTier =
        rateCard.accommodationTiers.find((t) => t.id === tierId) ?? rateCard.accommodationTiers[1];
    const destinationObj =
        destinationsList.find((d) => d.id === destination) ?? destinationsList[0];
    const visitorObj =
        visitorCategories.find((v) => v.id === visitorCategory) ?? visitorCategories[0];

    const destPermits = useMemo(
        () => rateCard.permits.filter((p) => p.destination === destination),
        [rateCard.permits, destination]
    );
    const destParks = useMemo(
        () => rateCard.parks.filter((p) => p.destination === destination),
        [rateCard.parks, destination]
    );
    const destOtherActivities = useMemo(
        () => rateCard.otherActivities.filter((a) => a.destinations.includes(destination)),
        [rateCard.otherActivities, destination]
    );

    const parksCoveredBySelectedPermits = useMemo(() => {
        const covered = new Set<string>();
        destPermits
            .filter((p) => selectedPermitIds.includes(p.id))
            .forEach((p) => p.includedParkIds?.forEach((pid) => covered.add(pid)));
        return covered;
    }, [destPermits, selectedPermitIds]);

    const result = useMemo(
        () =>
            calculateSafariEstimate(
                {
                    destination,
                    visitorCategory,
                    travelDate,
                    adults,
                    children,
                    days,
                    tierId,
                    fuelProfile,
                    customFuelUsd,
                    selectedPermitIds,
                    selectedParks,
                    selectedOtherActivityIds,
                },
                rateCard
            ),
        [
            destination,
            visitorCategory,
            travelDate,
            adults,
            children,
            days,
            tierId,
            fuelProfile,
            customFuelUsd,
            selectedPermitIds,
            selectedParks,
            selectedOtherActivityIds,
            rateCard,
        ]
    );

    // Rich WhatsApp & Email quotation message (Requirement 14)
    const quoteMessage = useMemo(() => {
        const parksSummary =
            result.parkLineItems.length > 0
                ? result.parkLineItems
                      .map((p) =>
                          p.includedByPermit
                              ? `${p.label} (included with permit)`
                              : `${p.label} (${p.detail})`
                      )
                      .join(', ')
                : 'None selected';

        const activitiesSummary = [
            ...result.permitLineItems.map((p) => p.label),
            ...result.otherActivityLineItems.map((a) => a.label),
        ];

        const childAgesText =
            children.length > 0
                ? children.map((c) => `${c.age} yrs`).join(', ')
                : 'None';

        const lines = [
            'Hello Eyre Gorilla Adventures Ltd, I would like an exact safari quotation.',
            '',
            `Client Name: ${clientName.trim() || 'Not provided'}`,
            `Destination: ${destinationObj.name}`,
            `Visitor Category: ${visitorObj.label}`,
            `Preferred Travel Date: ${travelDate || 'Flexible'}`,
            `Adults: ${adults}`,
            `Children: ${children.length}${children.length > 0 ? ` (Ages: ${childAgesText})` : ''}`,
            `Safari Duration: ${days} days (${result.nights} nights)`,
            `Accommodation Category: ${activeTier.name} (Full Board)`,
            `Selected National Parks: ${parksSummary}`,
            `Selected Activities & Permits: ${activitiesSummary.length > 0 ? activitiesSummary.join(', ') : 'None selected'}`,
            '',
            '--- ESTIMATE BREAKDOWN ---',
            `Accommodation (Full Board): ${formatUSD(result.accommodationTotalUsd)}`,
            `Vehicle & Driver-Guide: ${formatUSD(result.vehicleTotalUsd)}`,
            `Estimated Fuel: ${formatUSD(result.fuelTotalUsd)}`,
            `Permits & Wildlife Tracking: ${formatUSD(result.permitsTotalUsd)}`,
            `National Park Entrance Fees: ${formatUSD(result.parksTotalUsd)}`,
            `Other Safari Activities: ${formatUSD(result.otherActivitiesTotalUsd)}`,
            `Estimated Total Cost: ${formatUSD(result.grandTotalUsd)}`,
            `Estimated Cost Per Person: ${formatUSD(result.perPersonUsd)}`,
        ];

        if (result.totalUgxReference) {
            lines.push(`(Includes East African Citizen fees totalling ${formatUGX(result.totalUgxReference)})`);
        }

        return lines.join('\n');
    }, [
        clientName,
        destinationObj.name,
        visitorObj.label,
        travelDate,
        adults,
        children,
        days,
        activeTier.name,
        result,
    ]);

    const whatsappLink = `https://wa.me/${estimatorContact.whatsappNumber}?text=${encodeURIComponent(quoteMessage)}`;
    const chatLink = `https://wa.me/${estimatorContact.whatsappNumber}?text=${encodeURIComponent(
        'Hello Eyre Gorilla Adventures, I have a question about my safari estimate.'
    )}`;
    const emailLink = `mailto:${estimatorContact.email}?subject=${encodeURIComponent(
        `Safari Quote Request – ${destinationObj.name} (${days} Days)`
    )}&body=${encodeURIComponent(quoteMessage)}`;

    const handleBookingSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsBookingSubmitting(true);
        setBookingStatus('idle');

        const fullMessage = [
            quoteMessage,
            '',
            '--- SPECIAL REQUESTS / NOTES ---',
            specialRequests.trim() || 'None provided',
        ].join('\n');

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_BOOKING_TEMPLATE_ID || 'template_xmbf09r',
                {
                    from_name: clientName.trim() || 'Safari Estimator Guest',
                    from_email: clientEmail.trim(),
                    phone: clientPhone.trim(),
                    tour_interest: `${destinationObj.name} Safari Estimate (${days} Days, ${activeTier.name})`,
                    travelers: `${result.totalTravelers} (${adults} adults, ${children.length} children)`,
                    preferred_date: travelDate || 'Flexible',
                    message: fullMessage,
                    to_email: estimatorContact.email,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            );

            setBookingStatus('success');
            setSpecialRequests('');
        } catch (error) {
            void error;
            setBookingStatus('error');
        } finally {
            setIsBookingSubmitting(false);
        }
    };

    return (
        <main className="bg-white">
            {/* Hero */}
            <section className="relative bg-[#0f0f0f] pt-32 pb-14 lg:pt-40 lg:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            <HugeiconsIcon icon={Calculator01Icon} size={16} />
                            Safari Price Estimator
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-3xl">
                            What will your safari cost?
                        </h1>
                        <p className="text-lg md:text-xl text-zinc-300 mt-5 max-w-2xl leading-relaxed">
                            Build your Uganda, Rwanda, or Tanzania itinerary with transparent, itemized estimates for accommodation, private 4x4 transport, fuel, permits, park entrance fees, and activities.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsAdminOpen(true)}
                        className="self-start lg:self-end rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-zinc-200 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                        Admin Pricing Controls
                    </button>
                </div>
            </section>

            {/* Intro: Your Safari Budget, Made Simple */}
            <section className="bg-[#f8f5f0] py-10 md:py-12 px-6 md:px-12 lg:px-20 border-b border-[#ece5d8]">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                    <div className="lg:col-span-4">
                        <span className="text-orange-600 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Easy Safari Planning
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 leading-tight">
                            Your Safari Budget, Made Simple
                        </h2>
                    </div>
                    <div className="lg:col-span-8 space-y-3 text-sm md:text-base text-gray-600 leading-relaxed">
                        <p>
                            Planning an African safari involves more than choosing a destination. It means considering accommodation, transportation, park fees, wildlife experiences, permits and the little details that make your journey comfortable and memorable.
                        </p>
                        <p>
                            At Eyre Gorilla Adventures Ltd, our Safari Price Estimator helps you get an initial understanding of what your safari could cost before making a booking. Whether you are travelling alone, as a couple, with family or in a group, you can use the estimator to explore different travel options across Uganda, Rwanda and Tanzania.
                        </p>
                    </div>
                </div>
            </section>

            {/* Calculator */}
            <section className="bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-8 lg:gap-12 items-start">
                    {/* Left Column: Inputs */}
                    <div className="space-y-8">
                        {/* 1. Destination, Visitor Category & Travel Date */}
                        <div className="rounded-2xl border border-gray-200 p-6 md:p-8 space-y-6">
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={GlobalIcon} size={20} />
                                </span>
                                Destination, dates &amp; visitor category
                            </h2>

                            {/* Destination selector */}
                            <div className="grid sm:grid-cols-3 gap-3">
                                {destinationsList.map((dest) => {
                                    const active = dest.id === destination;
                                    return (
                                        <button
                                            key={dest.id}
                                            type="button"
                                            onClick={() => handleDestinationChange(dest.id)}
                                            aria-pressed={active}
                                            className={`rounded-2xl border-2 p-4 text-left transition-colors ${
                                                active
                                                    ? 'border-orange-500 bg-orange-50'
                                                    : 'border-gray-200 hover:border-orange-300'
                                            }`}
                                        >
                                            <span className="font-bold text-gray-900 block">{dest.name}</span>
                                            <span className="text-xs text-gray-500 mt-0.5 block">{dest.tagline}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="grid sm:grid-cols-3 gap-4">
                                <label className="block text-sm font-semibold text-gray-800">
                                    Your Name (for quote)
                                    <input
                                        type="text"
                                        value={clientName}
                                        onChange={(e) => setClientName(e.target.value)}
                                        placeholder="e.g. Sarah Johnson"
                                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </label>
                                <label className="block text-sm font-semibold text-gray-800">
                                    Travel Start Date
                                    <input
                                        type="date"
                                        value={travelDate}
                                        onChange={(e) => setTravelDate(e.target.value)}
                                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </label>
                                <label className="block text-sm font-semibold text-gray-800">
                                    Visitor Category
                                    <select
                                        value={visitorCategory}
                                        onChange={(e) => setVisitorCategory(e.target.value as VisitorCategoryId)}
                                        className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    >
                                        {visitorCategories.map((vc) => (
                                            <option key={vc.id} value={vc.id}>
                                                {vc.label}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            {result.isLowSeason && (
                                <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
                                    Low-season travel month detected (April, May, or November) — applicable low-season permit &amp; park tariffs are automatically applied.
                                </p>
                            )}
                        </div>

                        {/* 2. Group Size & Trip Length */}
                        <div className="rounded-2xl border border-gray-200 p-6 md:p-8 space-y-6">
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={UserGroupIcon} size={20} />
                                </span>
                                Your group &amp; trip length
                            </h2>

                            <Stepper
                                label="Adults"
                                subtitle="18 years and older"
                                value={adults}
                                min={estimatorLimits.minAdults}
                                max={estimatorLimits.maxAdults}
                                singular="adult"
                                plural="adults"
                                onChange={setAdults}
                            />
                            <Stepper
                                label="Children"
                                subtitle="Discounted accommodation & child park rates"
                                value={children.length}
                                min={estimatorLimits.minChildren}
                                max={estimatorLimits.maxChildren}
                                singular="child"
                                plural="children"
                                onChange={handleChildrenCountChange}
                            />

                            {/* Per-child ages & optional custom accommodation rate */}
                            {children.length > 0 && (
                                <div className="rounded-xl bg-zinc-50 border border-gray-200 p-4 space-y-3">
                                    <p className="text-xs font-bold uppercase tracking-wider text-gray-700">
                                        Children&rsquo;s Ages &amp; Accommodation Rates ({activeTier.name})
                                    </p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {children.map((child, idx) => {
                                            const effectiveRate = getChildAccommodationRate(child, activeTier);
                                            return (
                                                <div
                                                    key={child.id}
                                                    className="rounded-xl bg-white border border-gray-200 p-3 flex items-center gap-3"
                                                >
                                                    <span className="text-xs font-bold text-orange-600 shrink-0">
                                                        Child {idx + 1}
                                                    </span>
                                                    <label className="text-xs text-gray-600 flex-1">
                                                        Age
                                                        <input
                                                            type="number"
                                                            min={0}
                                                            max={17}
                                                            value={child.age}
                                                            onChange={(e) =>
                                                                updateChildAge(child.id, Number(e.target.value))
                                                            }
                                                            className="mt-0.5 w-full rounded-lg border border-gray-300 px-2 py-1 text-sm font-semibold text-gray-900"
                                                        />
                                                    </label>
                                                    <label className="text-xs text-gray-600 flex-1">
                                                        $/night
                                                        <input
                                                            type="number"
                                                            min={0}
                                                            placeholder={String(effectiveRate)}
                                                            value={child.customNightlyRate ?? ''}
                                                            onChange={(e) =>
                                                                updateChildCustomRate(child.id, e.target.value)
                                                            }
                                                            className="mt-0.5 w-full rounded-lg border border-gray-300 px-2 py-1 text-sm font-semibold text-gray-900"
                                                        />
                                                    </label>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        Leave $/night blank to use the {activeTier.name} child rate by age (&lt;5: {formatUSD(activeTier.childUnder5Nightly)}, 5–11: {formatUSD(activeTier.child5To11Nightly)}, 12–17: {formatUSD(activeTier.child12To17Nightly)}), or enter a custom lodge rate.
                                    </p>
                                </div>
                            )}

                            <Stepper
                                label="Safari Days"
                                subtitle={`${result.nights} ${result.nights === 1 ? 'night' : 'nights'} accommodation`}
                                value={days}
                                min={estimatorLimits.minDays}
                                max={estimatorLimits.maxDays}
                                singular="day"
                                plural="days"
                                onChange={setDays}
                            />

                            <p className="text-sm text-gray-500">
                                Planning a larger group or multi-country itinerary?{' '}
                                <Link to="/contact" className="font-semibold text-orange-600 hover:text-orange-700">
                                    Talk to us
                                </Link>{' '}
                                for a tailored quote.
                            </p>
                        </div>

                        {/* 3. Accommodation & Full-Board Pricing */}
                        <fieldset className="rounded-2xl border border-gray-200 p-6 md:p-8">
                            <legend className="sr-only">Accommodation &amp; Full Board</legend>
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={BedDoubleIcon} size={20} />
                                </span>
                                Accommodation &amp; full board
                            </h2>
                            <div className="grid sm:grid-cols-3 gap-4 mt-6">
                                {rateCard.accommodationTiers.map((option) => {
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
                                                {formatUSD(option.nightlyRatePerAdult)}
                                                <span className="text-xs font-semibold text-gray-500"> /person/night</span>
                                            </span>
                                            <span className="block text-xs font-semibold text-emerald-700 mt-1">
                                                Includes Breakfast, Lunch &amp; Supper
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
                            <p className="text-xs md:text-sm text-gray-600 mt-4 bg-zinc-50 border border-gray-200 rounded-xl px-4 py-3">
                                <span className="font-semibold text-gray-900">Accommodation &amp; full board only:</span>{' '}
                                Rates above cover lodging plus breakfast, lunch, and supper. Vehicle hire, fuel, permits, park entrance fees, and activities are calculated separately below.
                            </p>
                        </fieldset>

                        {/* 4. Vehicle, Driver-Guide & Fuel */}
                        <div className="rounded-2xl border border-gray-200 p-6 md:p-8 space-y-5">
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={Car03Icon} size={20} />
                                </span>
                                Safari vehicle, driver-guide &amp; fuel
                            </h2>

                            <div className="rounded-xl bg-orange-50/70 border border-orange-100 p-4 flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">
                                        Private 4x4 Vehicle + Driver-Guide (Shared Group Cost)
                                    </p>
                                    <p className="text-xs text-gray-600 mt-0.5">
                                        {formatUSD(rateCard.vehicleDailyRatePerGroup)}/day per vehicle × {days} days
                                        {result.vehiclesCount > 1 ? ` × ${result.vehiclesCount} vehicles` : ''} — automatically split across {result.totalTravelers}{' '}
                                        {result.totalTravelers === 1 ? 'traveller' : 'travellers'} ({formatUSD(result.vehiclePerPersonPerDayUsd)}/person/day)
                                    </p>
                                </div>
                                <span className="text-lg font-bold text-gray-900 tabular-nums">
                                    {formatUSD(result.vehicleTotalUsd)}
                                </span>
                            </div>

                            <div className="space-y-3">
                                <p className="text-sm font-semibold text-gray-900">
                                    Itinerary Fuel Estimate (Shared Group Cost — Separate from Vehicle Hire)
                                </p>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {rateCard.fuelProfiles.map((fp) => {
                                        const active = fuelProfile === fp.id;
                                        return (
                                            <button
                                                key={fp.id}
                                                type="button"
                                                onClick={() => setFuelProfile(fp.id)}
                                                aria-pressed={active}
                                                className={`rounded-xl border-2 p-3.5 text-left transition-colors ${
                                                    active
                                                        ? 'border-orange-500 bg-orange-50'
                                                        : 'border-gray-200 hover:border-orange-300'
                                                }`}
                                            >
                                                <span className="font-bold text-sm text-gray-900 block">{fp.label}</span>
                                                <span className="text-xs text-gray-500 mt-0.5 block">{fp.description}</span>
                                            </button>
                                        );
                                    })}
                                    <div
                                        className={`rounded-xl border-2 p-3.5 text-left transition-colors ${
                                            fuelProfile === 'custom'
                                                ? 'border-orange-500 bg-orange-50'
                                                : 'border-gray-200'
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setFuelProfile('custom')}
                                            className="font-bold text-sm text-gray-900 block w-full text-left"
                                        >
                                            Custom Fuel Budget (USD)
                                        </button>
                                        <input
                                            type="number"
                                            min={0}
                                            value={customFuelUsd}
                                            onFocus={() => setFuelProfile('custom')}
                                            onChange={(e) => {
                                                setFuelProfile('custom');
                                                setCustomFuelUsd(Math.max(0, Number(e.target.value)));
                                            }}
                                            className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-sm font-semibold text-gray-900"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 5. Gorilla, Chimpanzee & Ziwa Rhino Permits */}
                        {destPermits.length > 0 && (
                            <fieldset className="rounded-2xl border border-gray-200 p-6 md:p-8">
                                <legend className="sr-only">Permits and wildlife tracking</legend>
                                <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                    <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                        <HugeiconsIcon icon={Calendar01Icon} size={20} />
                                    </span>
                                    Permits &amp; wildlife tracking ({destinationObj.name})
                                </h2>
                                <div className="space-y-3 mt-6">
                                    {destPermits.map((permit) => {
                                        const selected = selectedPermitIds.includes(permit.id);
                                        const adultPrice = resolvePermitUnitPrice(
                                            permit,
                                            travelDate,
                                            visitorCategory,
                                            false,
                                            rateCard.ugxPerUsd
                                        );
                                        return (
                                            <button
                                                key={permit.id}
                                                type="button"
                                                onClick={() => togglePermit(permit.id)}
                                                aria-pressed={selected}
                                                className={`w-full rounded-2xl border-2 p-5 flex items-start sm:items-center gap-4 text-left transition-colors duration-200 ${
                                                    selected
                                                        ? 'border-orange-500 bg-orange-50'
                                                        : 'border-gray-200 hover:border-orange-300'
                                                }`}
                                            >
                                                <span
                                                    className={`w-6 h-6 mt-0.5 sm:mt-0 rounded-md border-2 flex items-center justify-center shrink-0 ${
                                                        selected
                                                            ? 'border-orange-500 bg-orange-500 text-white'
                                                            : 'border-gray-300 text-transparent'
                                                    }`}
                                                >
                                                    <HugeiconsIcon icon={Tick02Icon} size={14} />
                                                </span>
                                                <span className="flex-1">
                                                    <span className="block font-bold text-gray-900">{permit.name}</span>
                                                    <span className="block text-xs md:text-sm text-gray-500 mt-0.5 leading-relaxed">
                                                        {permit.note}
                                                    </span>
                                                </span>
                                                <span className="font-bold text-gray-900 tabular-nums shrink-0 text-right">
                                                    {adultPrice.ugx
                                                        ? formatUGX(adultPrice.ugx)
                                                        : formatUSD(adultPrice.usd)}
                                                    <span className="block text-[11px] font-semibold text-gray-500">
                                                        {adultPrice.tariffLabel}
                                                    </span>
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </fieldset>
                        )}

                        {/* 6. Dedicated National Park Entrance Fees Section */}
                        <fieldset className="rounded-2xl border border-gray-200 p-6 md:p-8">
                            <legend className="sr-only">National Park Entrance Fees</legend>
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={Leaf01Icon} size={20} />
                                </span>
                                National park entrance fees ({destinationObj.name})
                            </h2>
                            <p className="text-sm text-gray-500 mt-2">
                                Select every park in your itinerary and how many days you will spend inside each park. Parks already covered by a selected gorilla or chimpanzee permit are automatically marked <span className="font-semibold text-emerald-700">Included with permit</span> so you are never charged twice.
                            </p>

                            <div className="space-y-3 mt-5">
                                {destParks.map((park) => {
                                    const entry = selectedParks.find((p) => p.parkId === park.id);
                                    const selected = Boolean(entry);
                                    const coveredByPermit = parksCoveredBySelectedPermits.has(park.id);
                                    const adultFee = resolveParkUnitFee(
                                        park,
                                        travelDate,
                                        visitorCategory,
                                        false,
                                        rateCard.ugxPerUsd
                                    );
                                    const childFee = resolveParkUnitFee(
                                        park,
                                        travelDate,
                                        visitorCategory,
                                        true,
                                        rateCard.ugxPerUsd
                                    );

                                    return (
                                        <div
                                            key={park.id}
                                            className={`rounded-2xl border-2 p-4 transition-colors ${
                                                selected
                                                    ? 'border-orange-500 bg-orange-50/60'
                                                    : 'border-gray-200 hover:border-orange-300'
                                            }`}
                                        >
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => togglePark(park.id)}
                                                    aria-pressed={selected}
                                                    className="flex items-start gap-3 text-left flex-1"
                                                >
                                                    <span
                                                        className={`w-6 h-6 mt-0.5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                                                            selected
                                                                ? 'border-orange-500 bg-orange-500 text-white'
                                                                : 'border-gray-300 text-transparent'
                                                        }`}
                                                    >
                                                        <HugeiconsIcon icon={Tick02Icon} size={14} />
                                                    </span>
                                                    <div>
                                                        <span className="font-bold text-gray-900 block text-sm md:text-base">
                                                            {park.name}
                                                        </span>
                                                        <span className="text-xs text-gray-500 block mt-0.5">
                                                            {park.note}
                                                        </span>
                                                    </div>
                                                </button>

                                                <div className="flex items-center justify-between sm:justify-end gap-3 pl-9 sm:pl-0 shrink-0">
                                                    {coveredByPermit ? (
                                                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                                                            Included with permit
                                                        </span>
                                                    ) : (
                                                        <div className="text-right text-xs">
                                                            <span className="font-bold text-gray-900 block tabular-nums">
                                                                {adultFee.ugx
                                                                    ? `${formatUGX(adultFee.ugx)}/day`
                                                                    : `${formatUSD(adultFee.usd)}/adult/day`}
                                                            </span>
                                                            <span className="text-gray-500 tabular-nums">
                                                                Child:{' '}
                                                                {childFee.ugx
                                                                    ? formatUGX(childFee.ugx)
                                                                    : formatUSD(childFee.usd)}
                                                            </span>
                                                        </div>
                                                    )}

                                                    {selected && !coveredByPermit && entry && (
                                                        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-2 py-1">
                                                            <button
                                                                type="button"
                                                                onClick={() => updateParkDays(park.id, entry.days - 1)}
                                                                disabled={entry.days <= 1}
                                                                className="w-6 h-6 rounded-full text-sm font-bold text-gray-700 hover:bg-gray-100 disabled:opacity-30"
                                                            >
                                                                −
                                                            </button>
                                                            <span className="text-xs font-bold text-gray-900 min-w-12 text-center tabular-nums">
                                                                {entry.days} {entry.days === 1 ? 'day' : 'days'}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => updateParkDays(park.id, entry.days + 1)}
                                                                disabled={entry.days >= days}
                                                                className="w-6 h-6 rounded-full text-sm font-bold text-gray-700 hover:bg-gray-100 disabled:opacity-30"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </fieldset>

                        {/* 7. Other Safari Activities */}
                        <fieldset className="rounded-2xl border border-gray-200 p-6 md:p-8">
                            <legend className="sr-only">Other safari activities</legend>
                            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900">
                                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                    <HugeiconsIcon icon={Calendar01Icon} size={20} />
                                </span>
                                Additional safari activities
                            </h2>
                            <div className="space-y-3 mt-6">
                                {destOtherActivities.map((act) => {
                                    const selected = selectedOtherActivityIds.includes(act.id);
                                    return (
                                        <button
                                            key={act.id}
                                            type="button"
                                            onClick={() => toggleOtherActivity(act.id)}
                                            aria-pressed={selected}
                                            className={`w-full rounded-2xl border-2 p-4 flex items-center gap-4 text-left transition-colors duration-200 ${
                                                selected
                                                    ? 'border-orange-500 bg-orange-50'
                                                    : 'border-gray-200 hover:border-orange-300'
                                            }`}
                                        >
                                            <span
                                                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 ${
                                                    selected
                                                        ? 'border-orange-500 bg-orange-500 text-white'
                                                        : 'border-gray-300 text-transparent'
                                                }`}
                                            >
                                                <HugeiconsIcon icon={Tick02Icon} size={14} />
                                            </span>
                                            <span className="flex-1">
                                                <span className="block font-bold text-gray-900 text-sm md:text-base">
                                                    {act.name}
                                                </span>
                                                <span className="block text-xs text-gray-500 mt-0.5">{act.note}</span>
                                            </span>
                                            <span className="font-bold text-gray-900 tabular-nums shrink-0 text-right text-sm">
                                                {formatUSD(act.adultPrice)}
                                                <span className="block text-[11px] font-normal text-gray-500">
                                                    Child: {formatUSD(act.childPrice)}
                                                </span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    </div>

                    {/* Right Column: Sticky Quotation Summary */}
                    <div>
                        <div className="lg:sticky lg:top-24 space-y-4">
                            <div className="rounded-2xl bg-[#0f0f0f] text-white p-6 md:p-8 shadow-sm">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-orange-400 font-bold text-sm uppercase inline-block font-['Campuni']">
                                        Your Safari Estimate
                                    </span>
                                    <span className="text-xs font-semibold text-zinc-400">
                                        {destinationObj.name} · {visitorObj.shortLabel}
                                    </span>
                                </div>

                                <p className="text-5xl font-bold mt-3 tabular-nums" aria-live="polite">
                                    {formatUSD(result.grandTotalUsd)}
                                </p>
                                <p className="text-zinc-300 mt-2 text-sm">
                                    <span className="font-bold text-orange-300">
                                        {formatUSD(result.perPersonUsd)} per person
                                    </span>{' '}
                                    · {result.totalTravelers}{' '}
                                    {result.totalTravelers === 1 ? 'traveller' : 'travellers'} · {days} days ({result.nights}{' '}
                                    {result.nights === 1 ? 'night' : 'nights'}) · {activeTier.name}
                                </p>

                                {/* Clear Itemized Breakdown */}
                                <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10 text-sm">
                                    {/* Accommodation */}
                                    <div className="flex items-start justify-between gap-4 py-3">
                                        <dt className="text-zinc-300">
                                            <span className="font-semibold text-white block">
                                                Accommodation ({activeTier.name}, Full Board)
                                            </span>
                                            <span className="text-xs text-zinc-400">
                                                {adults} {adults === 1 ? 'adult' : 'adults'} × {result.nights} nights ×{' '}
                                                {formatUSD(activeTier.nightlyRatePerAdult)}
                                                {children.length > 0
                                                    ? ` + ${children.length} ${children.length === 1 ? 'child' : 'children'} (${formatUSD(result.accommodationChildrenUsd)})`
                                                    : ''}
                                            </span>
                                        </dt>
                                        <dd className="font-semibold tabular-nums shrink-0">
                                            {formatUSD(result.accommodationTotalUsd)}
                                        </dd>
                                    </div>

                                    {/* Vehicle & Driver-Guide */}
                                    <div className="flex items-start justify-between gap-4 py-3">
                                        <dt className="text-zinc-300">
                                            <span className="font-semibold text-white block">
                                                Vehicle &amp; Driver-Guide (Shared)
                                            </span>
                                            <span className="text-xs text-zinc-400">
                                                {days} days × {formatUSD(rateCard.vehicleDailyRatePerGroup)}/day
                                                {result.vehiclesCount > 1 ? ` × ${result.vehiclesCount} vehicles` : ''} (
                                                {formatUSD(result.vehiclePerPersonPerDayUsd)} pp/day)
                                            </span>
                                        </dt>
                                        <dd className="font-semibold tabular-nums shrink-0">
                                            {formatUSD(result.vehicleTotalUsd)}
                                        </dd>
                                    </div>

                                    {/* Fuel */}
                                    <div className="flex items-start justify-between gap-4 py-3">
                                        <dt className="text-zinc-300">
                                            <span className="font-semibold text-white block">
                                                Estimated Fuel (Shared)
                                            </span>
                                            <span className="text-xs text-zinc-400">
                                                {formatUSD(result.fuelPerPersonUsd)} per person
                                            </span>
                                        </dt>
                                        <dd className="font-semibold tabular-nums shrink-0">
                                            {formatUSD(result.fuelTotalUsd)}
                                        </dd>
                                    </div>

                                    {/* Permits */}
                                    {result.permitLineItems.length > 0 && (
                                        <div className="py-3 space-y-2">
                                            <div className="flex items-center justify-between gap-4">
                                                <dt className="font-semibold text-white">Permits &amp; Tracking</dt>
                                                <dd className="font-semibold tabular-nums">
                                                    {formatUSD(result.permitsTotalUsd)}
                                                </dd>
                                            </div>
                                            {result.permitLineItems.map((item) => (
                                                <div key={item.id} className="flex items-start justify-between gap-3 text-xs text-zinc-400 pl-2">
                                                    <span>
                                                        {item.label} ({item.detail})
                                                    </span>
                                                    <span className="tabular-nums shrink-0 text-zinc-200">
                                                        {item.amountUgx
                                                            ? `${formatUSD(item.amountUsd)} (${formatUGX(item.amountUgx)})`
                                                            : formatUSD(item.amountUsd)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Park Entrance Fees */}
                                    {result.parkLineItems.length > 0 && (
                                        <div className="py-3 space-y-2">
                                            <div className="flex items-center justify-between gap-4">
                                                <dt className="font-semibold text-white">National Park Entrance Fees</dt>
                                                <dd className="font-semibold tabular-nums">
                                                    {formatUSD(result.parksTotalUsd)}
                                                </dd>
                                            </div>
                                            {result.parkLineItems.map((item) => (
                                                <div key={item.id} className="flex items-start justify-between gap-3 text-xs text-zinc-400 pl-2">
                                                    <span>
                                                        {item.label} — {item.detail}
                                                    </span>
                                                    <span className="tabular-nums shrink-0 text-zinc-200">
                                                        {item.includedByPermit
                                                            ? 'Included'
                                                            : item.amountUgx
                                                              ? `${formatUSD(item.amountUsd)} (${formatUGX(item.amountUgx)})`
                                                              : formatUSD(item.amountUsd)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Other Activities */}
                                    {result.otherActivityLineItems.length > 0 && (
                                        <div className="py-3 space-y-2">
                                            <div className="flex items-center justify-between gap-4">
                                                <dt className="font-semibold text-white">Other Safari Activities</dt>
                                                <dd className="font-semibold tabular-nums">
                                                    {formatUSD(result.otherActivitiesTotalUsd)}
                                                </dd>
                                            </div>
                                            {result.otherActivityLineItems.map((item) => (
                                                <div key={item.id} className="flex items-start justify-between gap-3 text-xs text-zinc-400 pl-2">
                                                    <span>
                                                        {item.label} ({item.detail})
                                                    </span>
                                                    <span className="tabular-nums shrink-0 text-zinc-200">
                                                        {formatUSD(item.amountUsd)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </dl>

                                <div className="flex flex-col gap-3 mt-6">
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                    >
                                        <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                        Send Quote via WhatsApp
                                    </a>
                                    <a
                                        href={emailLink}
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 border border-white/20 text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/20 transition-colors duration-300"
                                    >
                                        <HugeiconsIcon icon={Mail01Icon} size={18} />
                                        Email This Estimate
                                    </a>
                                </div>

                                {/* Official Estimate Disclaimer (Requirement 15) */}
                                <p className="flex gap-2 text-xs text-zinc-400 mt-6 leading-relaxed">
                                    <HugeiconsIcon icon={InformationCircleIcon} size={16} className="shrink-0 mt-0.5 text-orange-400" />
                                    The displayed price is an estimate, not a confirmed booking quotation. Final prices depend on permit availability, accommodation availability, the selected itinerary, applicable government tariffs and supplier confirmation.
                                </p>
                            </div>

                            <a
                                href={chatLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm px-6 py-4 shadow-sm transition-colors duration-300"
                            >
                                <HugeiconsIcon icon={WhatsappIcon} size={20} />
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works, Coverage, Understanding Your Cost & Next Steps */}
            <section className="bg-zinc-50 py-14 md:py-20 px-6 md:px-12 lg:px-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto space-y-14">
                    {/* How Does the Price Estimator Work? */}
                    <div>
                        <div className="text-center max-w-3xl mx-auto">
                            <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                                Step by Step
                            </span>
                            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-2">
                                How Does the Price Estimator Work?
                            </h2>
                            <p className="text-gray-600 mt-3 leading-relaxed">
                                Our estimator is designed to make the planning process easier. Simply provide a few details about your preferred journey:
                            </p>
                        </div>

                        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {estimatorHowItWorks.map((item) => (
                                <div
                                    key={item.step}
                                    className="rounded-2xl bg-white border border-gray-200 p-5 space-y-2"
                                >
                                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-500 text-white text-xs font-bold">
                                        {item.step}
                                    </span>
                                    <h3 className="font-bold text-gray-900 text-base">{item.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* What Does Your Safari Estimate Cover? + Understanding / Not Included */}
                    <div className="grid lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-7 rounded-2xl bg-white border border-gray-200 p-7 md:p-8">
                            <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                                What Does Your Safari Estimate Cover?
                            </h2>
                            <p className="text-sm md:text-base text-gray-600 mt-2">
                                Depending on your selected destination and safari preferences, your estimate may include:
                            </p>
                            <ul className="mt-5 space-y-3">
                                {estimateCoverage.map((item) => (
                                    <li key={item.label} className="flex items-start gap-3 text-gray-600 text-sm md:text-base">
                                        <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                                            <HugeiconsIcon icon={Tick02Icon} size={14} />
                                        </span>
                                        <span>
                                            <span className="font-semibold text-gray-900">{item.label}:</span>{' '}
                                            {item.detail}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:col-span-5 space-y-6">
                            <div className="rounded-2xl bg-white border border-gray-200 p-7">
                                <h2 className="text-xl font-bold text-gray-900">Understanding Your Estimated Cost</h2>
                                <p className="text-sm md:text-base text-gray-600 mt-3 leading-relaxed">
                                    The amount displayed is an initial planning estimate based on the information you provide. It helps you understand the potential cost of your safari and compare different travel styles.
                                </p>
                                <p className="text-sm md:text-base text-gray-600 mt-3 leading-relaxed">
                                    Your final safari quotation may vary depending on accommodation availability, permit availability, travel dates, group arrangements and the activities you choose.
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white border border-gray-200 p-7">
                                <h2 className="text-xl font-bold text-gray-900">Not included</h2>
                                <ul className="mt-4 space-y-2.5">
                                    {notIncluded.map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                                            <span className="w-5 h-5 rounded-full bg-zinc-100 text-zinc-500 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                                                −
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Booking & Exact Quote Request Form */}
                    <div
                        id="estimate-booking-form"
                        className="rounded-3xl bg-white border border-gray-200 p-7 md:p-10 shadow-sm"
                    >
                        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                            <div className="lg:col-span-5 space-y-4">
                                <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Book Your Safari
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                                    Request an Exact Quotation &amp; Start Booking
                                </h2>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    Submit your details below and we will automatically include your full estimate breakdown above ({destinationObj.name}, {days} days, {result.totalTravelers}{' '}
                                    {result.totalTravelers === 1 ? 'traveller' : 'travellers'}, {activeTier.name} — {formatUSD(result.grandTotalUsd)}).
                                </p>
                                <div className="rounded-2xl bg-[#f8f5f0] border border-[#eae2d4] p-5 space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Destination</span>
                                        <span className="font-bold text-gray-900">{destinationObj.name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Group</span>
                                        <span className="font-bold text-gray-900">
                                            {adults} {adults === 1 ? 'adult' : 'adults'}
                                            {children.length > 0 ? `, ${children.length} ${children.length === 1 ? 'child' : 'children'}` : ''}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Duration</span>
                                        <span className="font-bold text-gray-900">
                                            {days} days ({result.nights} nights)
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-t border-[#e0d7c7] pt-2 mt-2">
                                        <span className="font-semibold text-gray-900">Estimated Total</span>
                                        <span className="font-bold text-orange-600 tabular-nums">
                                            {formatUSD(result.grandTotalUsd)} ({formatUSD(result.perPersonUsd)} pp)
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-7">
                                {bookingStatus === 'success' && (
                                    <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
                                        <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                                            <HugeiconsIcon icon={Tick02Icon} size={14} />
                                        </span>
                                        <div>
                                            <p className="font-bold text-emerald-900">Booking request submitted!</p>
                                            <p className="text-sm text-emerald-800 mt-1">
                                                Thank you! Your safari estimate and booking details have been sent to Team Eyre. We will reply within 24 hours with a confirmed itinerary and exact quotation.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {bookingStatus === 'error' && (
                                    <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-5 text-sm text-red-800">
                                        Could not submit right now. Please use the{' '}
                                        <span className="font-semibold">Send Quote via WhatsApp</span> button above or email{' '}
                                        <span className="font-semibold">{estimatorContact.email}</span>.
                                    </div>
                                )}

                                <form onSubmit={handleBookingSubmit} className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <label className="block text-sm font-semibold text-gray-900">
                                            Full Name <span className="text-orange-500">*</span>
                                            <input
                                                type="text"
                                                required
                                                value={clientName}
                                                onChange={(e) => setClientName(e.target.value)}
                                                placeholder="Your full name"
                                                className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                            />
                                        </label>
                                        <label className="block text-sm font-semibold text-gray-900">
                                            Email Address <span className="text-orange-500">*</span>
                                            <input
                                                type="email"
                                                required
                                                value={clientEmail}
                                                onChange={(e) => setClientEmail(e.target.value)}
                                                placeholder="you@example.com"
                                                className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <label className="block text-sm font-semibold text-gray-900">
                                            WhatsApp / Phone Number <span className="text-orange-500">*</span>
                                            <input
                                                type="tel"
                                                required
                                                value={clientPhone}
                                                onChange={(e) => setClientPhone(e.target.value)}
                                                placeholder="Include country code"
                                                className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                            />
                                        </label>
                                        <label className="block text-sm font-semibold text-gray-900">
                                            Preferred Travel Date
                                            <input
                                                type="date"
                                                value={travelDate}
                                                onChange={(e) => setTravelDate(e.target.value)}
                                                className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                            />
                                        </label>
                                    </div>

                                    <label className="block text-sm font-semibold text-gray-900">
                                        Special Requests or Questions
                                        <textarea
                                            rows={4}
                                            value={specialRequests}
                                            onChange={(e) => setSpecialRequests(e.target.value)}
                                            placeholder="Dietary needs, lodge preferences, multi-country requests, or questions about permits..."
                                            className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                        />
                                    </label>

                                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                        <button
                                            type="submit"
                                            disabled={isBookingSubmitting}
                                            className="flex-1 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                        >
                                            {isBookingSubmitting
                                                ? 'Submitting Booking Request...'
                                                : 'Submit Booking Request'}
                                        </button>
                                        <a
                                            href={whatsappLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                        >
                                            <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                            WhatsApp Quote
                                        </a>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* What Happens After Your Estimate? & Why Plan with Eyre */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="rounded-3xl bg-white border border-gray-200 p-7 md:p-9 space-y-4">
                            <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                Next Steps
                            </span>
                            <h2 className="text-2xl font-bold text-gray-900">
                                What Happens After Your Estimate?
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                                Your safari planning does not end with the calculator. Once you have generated your estimate, you can share it with our team through WhatsApp or email. We will review your preferences, help clarify the costs and work with you to develop a more detailed safari itinerary and quotation.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                We also understand that every traveller has different interests and budgets. If you have special requests, are travelling with children or would like to combine multiple African destinations, our team can help tailor the arrangements.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-[#0f0f0f] text-white p-7 md:p-9 space-y-4 flex flex-col justify-between">
                            <div className="space-y-4">
                                <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Why Plan with Eyre Gorilla Adventures?
                                </span>
                                <h2 className="text-2xl font-bold text-white">
                                    Meaningful, Well-Organised &amp; Personal
                                </h2>
                                <p className="text-zinc-300 leading-relaxed">
                                    At Eyre Gorilla Adventures Ltd, we believe every journey should be meaningful, well organised and personal. We work with trusted accommodation providers, experienced licensed tour guides and reliable transport partners to create memorable safari experiences.
                                </p>
                                <p className="text-zinc-300 leading-relaxed">
                                    From the first inquiry to the end of your adventure, we aim to make your African journey comfortable, enjoyable and unforgettable.
                                </p>
                            </div>
                            <p className="text-orange-300 font-bold text-base pt-2">
                                Your adventure starts with a plan. Let us help you bring it to life.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Admin Pricing Modal */}
            {isAdminOpen && (
                <AdminPricingModal
                    rateCard={rateCard}
                    onSave={(updated) => {
                        setRateCard(updated);
                        saveRateCard(updated);
                    }}
                    onReset={() => {
                        setRateCard(defaultRateCard);
                        resetStoredRateCard();
                    }}
                    onClose={() => setIsAdminOpen(false)}
                />
            )}
        </main>
    );
};

export default Estimate;
