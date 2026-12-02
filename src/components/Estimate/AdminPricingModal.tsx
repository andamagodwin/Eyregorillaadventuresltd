import { useState } from 'react';
import {
    defaultRateCard,
    destinationsList,
    type DestinationId,
    type EstimatorRateCard,
} from '../../data/estimation';

type AdminTab = 'accommodation' | 'transport' | 'permits' | 'parks' | 'activities';

interface AdminPricingModalProps {
    rateCard: EstimatorRateCard;
    onSave: (updated: EstimatorRateCard) => void;
    onReset: () => void;
    onClose: () => void;
}

const numVal = (raw: string, fallback = 0): number => {
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
};

const AdminPricingModal = ({ rateCard, onSave, onReset, onClose }: AdminPricingModalProps) => {
    const [draft, setDraft] = useState<EstimatorRateCard>(() => JSON.parse(JSON.stringify(rateCard)));
    const [activeTab, setActiveTab] = useState<AdminTab>('accommodation');
    const [parkCountry, setParkCountry] = useState<DestinationId>('uganda');

    const tabs: { id: AdminTab; label: string }[] = [
        { id: 'accommodation', label: 'Accommodation & Kids' },
        { id: 'transport', label: 'Vehicle & Fuel' },
        { id: 'permits', label: 'Permits & Ziwa' },
        { id: 'parks', label: 'Park Entrance Fees' },
        { id: 'activities', label: 'Other Activities' },
    ];

    const handleReset = () => {
        const fresh = JSON.parse(JSON.stringify(defaultRateCard)) as EstimatorRateCard;
        setDraft(fresh);
        onReset();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Administrator Pricing Controls"
        >
            <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-gray-200">
                {/* Header */}
                <div className="bg-[#0f0f0f] text-white px-6 py-5 flex items-center justify-between gap-4">
                    <div>
                        <span className="text-orange-400 text-xs font-bold uppercase tracking-wider font-['Campuni']">
                            Administrator Controls
                        </span>
                        <h2 className="text-xl font-bold mt-0.5">Safari Estimator Pricing Manager</h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close pricing controls"
                        className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg font-bold transition-colors"
                    >
                        ×
                    </button>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200 px-6 py-3 flex flex-wrap gap-2 bg-zinc-50">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
                                activeTab === tab.id
                                    ? 'bg-orange-500 text-white'
                                    : 'bg-white border border-gray-200 text-gray-700 hover:border-orange-300'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {activeTab === 'accommodation' && (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-600">
                                Nightly full-board accommodation rates (Breakfast, Lunch &amp; Supper). Adjust adult and child age-bracket rates per category.
                            </p>
                            {draft.accommodationTiers.map((tier, idx) => (
                                <div key={tier.id} className="rounded-2xl border border-gray-200 p-5 space-y-4">
                                    <h3 className="font-bold text-gray-900">{tier.name} Accommodation</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        <label className="block text-xs font-semibold text-gray-600">
                                            Adult ($/night)
                                            <input
                                                type="number"
                                                min={0}
                                                value={tier.nightlyRatePerAdult}
                                                onChange={(e) => {
                                                    const next = [...draft.accommodationTiers];
                                                    next[idx] = { ...tier, nightlyRatePerAdult: numVal(e.target.value) };
                                                    setDraft({ ...draft, accommodationTiers: next });
                                                }}
                                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                            />
                                        </label>
                                        <label className="block text-xs font-semibold text-gray-600">
                                            Child &lt;5 ($/night)
                                            <input
                                                type="number"
                                                min={0}
                                                value={tier.childUnder5Nightly}
                                                onChange={(e) => {
                                                    const next = [...draft.accommodationTiers];
                                                    next[idx] = { ...tier, childUnder5Nightly: numVal(e.target.value) };
                                                    setDraft({ ...draft, accommodationTiers: next });
                                                }}
                                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                            />
                                        </label>
                                        <label className="block text-xs font-semibold text-gray-600">
                                            Child 5–11 ($/night)
                                            <input
                                                type="number"
                                                min={0}
                                                value={tier.child5To11Nightly}
                                                onChange={(e) => {
                                                    const next = [...draft.accommodationTiers];
                                                    next[idx] = { ...tier, child5To11Nightly: numVal(e.target.value) };
                                                    setDraft({ ...draft, accommodationTiers: next });
                                                }}
                                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                            />
                                        </label>
                                        <label className="block text-xs font-semibold text-gray-600">
                                            Child 12–17 ($/night)
                                            <input
                                                type="number"
                                                min={0}
                                                value={tier.child12To17Nightly}
                                                onChange={(e) => {
                                                    const next = [...draft.accommodationTiers];
                                                    next[idx] = { ...tier, child12To17Nightly: numVal(e.target.value) };
                                                    setDraft({ ...draft, accommodationTiers: next });
                                                }}
                                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                            />
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'transport' && (
                        <div className="space-y-5">
                            <div className="grid sm:grid-cols-3 gap-4 rounded-2xl border border-gray-200 p-5">
                                <label className="block text-xs font-semibold text-gray-600">
                                    Vehicle + Driver-Guide ($/day/group)
                                    <input
                                        type="number"
                                        min={0}
                                        value={draft.vehicleDailyRatePerGroup}
                                        onChange={(e) =>
                                            setDraft({ ...draft, vehicleDailyRatePerGroup: numVal(e.target.value) })
                                        }
                                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                    />
                                </label>
                                <label className="block text-xs font-semibold text-gray-600">
                                    Max Travellers per 4x4 Vehicle
                                    <input
                                        type="number"
                                        min={1}
                                        value={draft.maxPassengersPerVehicle}
                                        onChange={(e) =>
                                            setDraft({
                                                ...draft,
                                                maxPassengersPerVehicle: Math.max(1, numVal(e.target.value, 7)),
                                            })
                                        }
                                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                    />
                                </label>
                                <label className="block text-xs font-semibold text-gray-600">
                                    UGX per 1 USD (for EA Citizen tariffs)
                                    <input
                                        type="number"
                                        min={1000}
                                        value={draft.ugxPerUsd}
                                        onChange={(e) =>
                                            setDraft({ ...draft, ugxPerUsd: Math.max(1000, numVal(e.target.value, 3700)) })
                                        }
                                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                    />
                                </label>
                            </div>

                            <div className="rounded-2xl border border-gray-200 p-5 space-y-4">
                                <h3 className="font-bold text-gray-900">Fuel Route Baselines (7-Day Estimate in USD)</h3>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    {draft.fuelProfiles.map((fp, idx) => (
                                        <label key={fp.id} className="block text-xs font-semibold text-gray-600">
                                            {fp.label} ($ / 7 days)
                                            <input
                                                type="number"
                                                min={0}
                                                value={fp.sevenDayEstimate}
                                                onChange={(e) => {
                                                    const next = [...draft.fuelProfiles];
                                                    next[idx] = { ...fp, sevenDayEstimate: numVal(e.target.value) };
                                                    setDraft({ ...draft, fuelProfiles: next });
                                                }}
                                                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'permits' && (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-600">
                                Update Gorilla, Chimpanzee, and Ziwa Rhino tariffs. Effective dates apply future tariffs automatically for trips on or after that date.
                            </p>
                            {draft.permits.map((permit, idx) => (
                                <div key={permit.id} className="rounded-2xl border border-gray-200 p-5 space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-bold text-gray-900">{permit.name}</h3>
                                        <span className="text-xs uppercase font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
                                            {permit.destination}
                                        </span>
                                    </div>

                                    {permit.visitorRates ? (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            <label className="block text-xs font-semibold text-gray-600">
                                                FNR Adult ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.visitorRates.fnrAdult}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            visitorRates: { ...permit.visitorRates!, fnrAdult: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                FNR Child ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.visitorRates.fnrChild}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            visitorRates: { ...permit.visitorRates!, fnrChild: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                FR Adult ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.visitorRates.frAdult}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            visitorRates: { ...permit.visitorRates!, frAdult: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                FR Child ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.visitorRates.frChild}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            visitorRates: { ...permit.visitorRates!, frChild: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                EA Adult (UGX)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.visitorRates.eaAdultUgx}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            visitorRates: { ...permit.visitorRates!, eaAdultUgx: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                EA Child (UGX)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.visitorRates.eaChildUgx}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            visitorRates: { ...permit.visitorRates!, eaChildUgx: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                            <label className="block text-xs font-semibold text-gray-600">
                                                Standard ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.standardRate}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = { ...permit, standardRate: numVal(e.target.value) };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                Low Season ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.lowSeasonRate ?? ''}
                                                    placeholder="None"
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            lowSeasonRate: e.target.value === '' ? undefined : numVal(e.target.value),
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                Effective Date
                                                <input
                                                    type="date"
                                                    value={permit.effectiveDate ?? ''}
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = { ...permit, effectiveDate: e.target.value || undefined };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-xs font-semibold text-gray-600">
                                                Future Std ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={permit.futureStandardRate ?? ''}
                                                    placeholder="None"
                                                    onChange={(e) => {
                                                        const next = [...draft.permits];
                                                        next[idx] = {
                                                            ...permit,
                                                            futureStandardRate: e.target.value === '' ? undefined : numVal(e.target.value),
                                                        };
                                                        setDraft({ ...draft, permits: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
                                                />
                                            </label>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'parks' && (
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {destinationsList.map((d) => (
                                    <button
                                        key={d.id}
                                        type="button"
                                        onClick={() => setParkCountry(d.id)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase ${
                                            parkCountry === d.id
                                                ? 'bg-gray-900 text-white'
                                                : 'bg-zinc-100 text-gray-700 hover:bg-zinc-200'
                                        }`}
                                    >
                                        {d.name}
                                    </button>
                                ))}
                            </div>

                            {draft.parks
                                .map((park, originalIdx) => ({ park, originalIdx }))
                                .filter(({ park }) => park.destination === parkCountry)
                                .map(({ park, originalIdx }) => (
                                    <div key={park.id} className="rounded-2xl border border-gray-200 p-4 space-y-3">
                                        <h3 className="font-bold text-gray-900 text-sm">{park.name}</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
                                            <label className="block text-[11px] font-semibold text-gray-600">
                                                FNR Adult ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={park.rates.fnrAdult}
                                                    onChange={(e) => {
                                                        const next = [...draft.parks];
                                                        next[originalIdx] = {
                                                            ...park,
                                                            rates: { ...park.rates, fnrAdult: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, parks: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-[11px] font-semibold text-gray-600">
                                                FNR Child ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={park.rates.fnrChild}
                                                    onChange={(e) => {
                                                        const next = [...draft.parks];
                                                        next[originalIdx] = {
                                                            ...park,
                                                            rates: { ...park.rates, fnrChild: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, parks: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-[11px] font-semibold text-gray-600">
                                                FR Adult ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={park.rates.frAdult}
                                                    onChange={(e) => {
                                                        const next = [...draft.parks];
                                                        next[originalIdx] = {
                                                            ...park,
                                                            rates: { ...park.rates, frAdult: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, parks: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-[11px] font-semibold text-gray-600">
                                                FR Child ($)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={park.rates.frChild}
                                                    onChange={(e) => {
                                                        const next = [...draft.parks];
                                                        next[originalIdx] = {
                                                            ...park,
                                                            rates: { ...park.rates, frChild: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, parks: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-[11px] font-semibold text-gray-600">
                                                EA Adult (UGX)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={park.rates.eaAdultUgx}
                                                    onChange={(e) => {
                                                        const next = [...draft.parks];
                                                        next[originalIdx] = {
                                                            ...park,
                                                            rates: { ...park.rates, eaAdultUgx: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, parks: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                                />
                                            </label>
                                            <label className="block text-[11px] font-semibold text-gray-600">
                                                EA Child (UGX)
                                                <input
                                                    type="number"
                                                    min={0}
                                                    value={park.rates.eaChildUgx}
                                                    onChange={(e) => {
                                                        const next = [...draft.parks];
                                                        next[originalIdx] = {
                                                            ...park,
                                                            rates: { ...park.rates, eaChildUgx: numVal(e.target.value) },
                                                        };
                                                        setDraft({ ...draft, parks: next });
                                                    }}
                                                    className="mt-1 w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                                />
                                            </label>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    )}

                    {activeTab === 'activities' && (
                        <div className="space-y-4">
                            {draft.otherActivities.map((act, idx) => (
                                <div key={act.id} className="rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-sm">{act.name}</h3>
                                        <p className="text-xs text-gray-500">{act.note}</p>
                                    </div>
                                    <div className="flex gap-3 shrink-0">
                                        <label className="block text-xs font-semibold text-gray-600">
                                            Adult ($)
                                            <input
                                                type="number"
                                                min={0}
                                                value={act.adultPrice}
                                                onChange={(e) => {
                                                    const next = [...draft.otherActivities];
                                                    next[idx] = { ...act, adultPrice: numVal(e.target.value) };
                                                    setDraft({ ...draft, otherActivities: next });
                                                }}
                                                className="mt-1 w-24 rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                            />
                                        </label>
                                        <label className="block text-xs font-semibold text-gray-600">
                                            Child ($)
                                            <input
                                                type="number"
                                                min={0}
                                                value={act.childPrice}
                                                onChange={(e) => {
                                                    const next = [...draft.otherActivities];
                                                    next[idx] = { ...act, childPrice: numVal(e.target.value) };
                                                    setDraft({ ...draft, otherActivities: next });
                                                }}
                                                className="mt-1 w-24 rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm text-gray-900"
                                            />
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 px-6 py-4 bg-zinc-50 flex flex-wrap items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                        Reset to Official Defaults
                    </button>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs font-semibold uppercase tracking-wider transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onSave(draft);
                                onClose();
                            }}
                            className="px-7 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                        >
                            Save Pricing Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPricingModal;
