import {
    LOW_SEASON_MONTHS,
    type AccommodationTier,
    type AccommodationTierId,
    type DestinationId,
    type EstimatorRateCard,
    type FuelRouteProfileId,
    type NationalParkConfig,
    type PermitActivityConfig,
    type VisitorCategoryId,
} from './estimation';

export interface ChildTraveler {
    id: string;
    age: number; // 0-17
    customNightlyRate?: number; // Optional per-child override by admin/planner
}

export interface SelectedParkEntry {
    parkId: string;
    days: number;
}

export interface EstimateInput {
    destination: DestinationId;
    visitorCategory: VisitorCategoryId;
    travelDate: string; // YYYY-MM-DD (used for season & effective-date tariff resolution)
    adults: number;
    children: ChildTraveler[];
    days: number;
    tierId: AccommodationTierId;
    fuelProfile: FuelRouteProfileId;
    customFuelUsd?: number;
    selectedPermitIds: string[];
    selectedParks: SelectedParkEntry[];
    selectedOtherActivityIds: string[];
}

export interface LineItemBreakdown {
    id: string;
    label: string;
    detail: string;
    amountUsd: number;
    amountUgx?: number;
    includedByPermit?: boolean;
}

export interface EstimateResult {
    nights: number;
    totalTravelers: number;
    vehiclesCount: number;
    isLowSeason: boolean;
    accommodationAdultsUsd: number;
    accommodationChildrenUsd: number;
    accommodationTotalUsd: number;
    vehicleTotalUsd: number;
    vehiclePerPersonPerDayUsd: number;
    fuelTotalUsd: number;
    fuelPerPersonUsd: number;
    permitsTotalUsd: number;
    permitLineItems: LineItemBreakdown[];
    parksTotalUsd: number;
    parkLineItems: LineItemBreakdown[];
    otherActivitiesTotalUsd: number;
    otherActivityLineItems: LineItemBreakdown[];
    grandTotalUsd: number;
    perPersonUsd: number;
    totalUgxReference?: number;
}

export const isLowSeasonDate = (travelDate: string): boolean => {
    if (!travelDate || travelDate.length < 7) return false;
    const month = Number(travelDate.slice(5, 7));
    return LOW_SEASON_MONTHS.includes(month);
};

export const isOnOrAfterDate = (travelDate: string, effectiveDate?: string): boolean => {
    if (!effectiveDate || !travelDate) return false;
    return travelDate >= effectiveDate;
};

export const getChildAccommodationRate = (
    child: ChildTraveler,
    tier: AccommodationTier
): number => {
    if (typeof child.customNightlyRate === 'number' && !Number.isNaN(child.customNightlyRate)) {
        return Math.max(0, child.customNightlyRate);
    }
    if (child.age < 5) return tier.childUnder5Nightly;
    if (child.age <= 11) return tier.child5To11Nightly;
    return tier.child12To17Nightly;
};

export const resolvePermitUnitPrice = (
    permit: PermitActivityConfig,
    travelDate: string,
    visitorCategory: VisitorCategoryId,
    isChild: boolean,
    ugxPerUsd: number
): { usd: number; ugx?: number; tariffLabel: string } => {
    // Visitor-tiered pricing (e.g. Ziwa Rhino Sanctuary)
    if (permit.visitorRates) {
        const vr = permit.visitorRates;
        if (visitorCategory === 'ea') {
            const ugx = isChild ? vr.eaChildUgx : vr.eaAdultUgx;
            return {
                usd: ugx / ugxPerUsd,
                ugx,
                tariffLabel: isChild ? 'EA Child' : 'EA Adult',
            };
        }
        if (visitorCategory === 'fr') {
            const usd = isChild ? vr.frChild : vr.frAdult;
            return { usd, tariffLabel: isChild ? 'FR Child' : 'FR Adult' };
        }
        const usd = isChild ? vr.fnrChild : vr.fnrAdult;
        return { usd, tariffLabel: isChild ? 'FNR Child' : 'FNR Adult' };
    }

    const lowSeason = isLowSeasonDate(travelDate);
    const useFuture = isOnOrAfterDate(travelDate, permit.effectiveDate);

    if (useFuture && typeof permit.futureStandardRate === 'number') {
        if (lowSeason && typeof permit.futureLowSeasonRate === 'number') {
            return { usd: permit.futureLowSeasonRate, tariffLabel: 'Low-Season Tariff (2027+)' };
        }
        return { usd: permit.futureStandardRate, tariffLabel: 'Standard Tariff (2027+)' };
    }

    if (lowSeason && typeof permit.lowSeasonRate === 'number') {
        return { usd: permit.lowSeasonRate, tariffLabel: 'Low-Season Tariff' };
    }

    return { usd: permit.standardRate, tariffLabel: 'Standard Tariff' };
};

export const resolveParkUnitFee = (
    park: NationalParkConfig,
    travelDate: string,
    visitorCategory: VisitorCategoryId,
    isChild: boolean,
    ugxPerUsd: number
): { usd: number; ugx?: number } => {
    if (visitorCategory === 'ea') {
        const ugx = isChild ? park.rates.eaChildUgx : park.rates.eaAdultUgx;
        return { usd: ugx / ugxPerUsd, ugx };
    }
    if (visitorCategory === 'fr') {
        return { usd: isChild ? park.rates.frChild : park.rates.frAdult };
    }
    if (!isChild && isLowSeasonDate(travelDate) && typeof park.lowSeasonFnrAdult === 'number') {
        return { usd: park.lowSeasonFnrAdult };
    }
    return { usd: isChild ? park.rates.fnrChild : park.rates.fnrAdult };
};

export const calculateFuelEstimate = (
    days: number,
    fuelProfile: FuelRouteProfileId,
    rateCard: EstimatorRateCard,
    customFuelUsd?: number
): number => {
    if (fuelProfile === 'custom' && typeof customFuelUsd === 'number' && !Number.isNaN(customFuelUsd)) {
        return Math.max(0, customFuelUsd);
    }
    const profile =
        rateCard.fuelProfiles.find((p) => p.id === fuelProfile) ?? rateCard.fuelProfiles[1];
    // Exact sevenDayEstimate for 7 days (e.g., $500 for standard 7-day safari), scaled smoothly by days
    const scaled = (profile.sevenDayEstimate / 7) * days;
    return Math.round(scaled / 5) * 5;
};

export const calculateSafariEstimate = (
    input: EstimateInput,
    rateCard: EstimatorRateCard
): EstimateResult => {
    const adults = Math.max(1, input.adults);
    const children = input.children || [];
    const totalTravelers = adults + children.length;
    const days = Math.max(2, input.days);
    const nights = Math.max(1, days - 1);
    const isLowSeason = isLowSeasonDate(input.travelDate);

    const tier =
        rateCard.accommodationTiers.find((t) => t.id === input.tierId) ??
        rateCard.accommodationTiers[1];

    // 1. Accommodation & Full-Board (Adults + Children customized by age)
    const accommodationAdultsUsd = adults * nights * tier.nightlyRatePerAdult;
    const accommodationChildrenUsd = children.reduce(
        (sum, child) => sum + nights * getChildAccommodationRate(child, tier),
        0
    );
    const accommodationTotalUsd = accommodationAdultsUsd + accommodationChildrenUsd;

    // 2. Vehicle & Driver-Guide ($150/day per group/vehicle, shared across travellers)
    const vehiclesCount = Math.max(1, Math.ceil(totalTravelers / rateCard.maxPassengersPerVehicle));
    const vehicleTotalUsd = days * vehiclesCount * rateCard.vehicleDailyRatePerGroup;
    const vehiclePerPersonPerDayUsd = vehicleTotalUsd / days / totalTravelers;

    // 3. Fuel (separate shared group expense based on route & duration)
    const fuelTotalUsd =
        vehiclesCount *
        calculateFuelEstimate(days, input.fuelProfile, rateCard, input.customFuelUsd);
    const fuelPerPersonUsd = fuelTotalUsd / totalTravelers;

    // 4. Permits (Gorilla, Chimpanzee, Ziwa Rhino)
    const selectedPermits = rateCard.permits.filter(
        (p) => p.destination === input.destination && input.selectedPermitIds.includes(p.id)
    );

    const parksCoveredByPermits = new Set<string>();
    const permitLineItems: LineItemBreakdown[] = [];
    let permitsTotalUsd = 0;
    let totalUgxAcc = 0;

    for (const permit of selectedPermits) {
        permit.includedParkIds?.forEach((pid) => parksCoveredByPermits.add(pid));

        if (permit.visitorRates) {
            // Adult + Child split (e.g. Ziwa Rhino up to 12 years = child, 13+ = adult)
            const childMaxAge = permit.childMaxAge ?? 12;
            const childCount = children.filter((c) => c.age <= childMaxAge).length;
            const adultCount = adults + children.filter((c) => c.age > childMaxAge).length;

            const adultRate = resolvePermitUnitPrice(
                permit,
                input.travelDate,
                input.visitorCategory,
                false,
                rateCard.ugxPerUsd
            );
            const childRate = resolvePermitUnitPrice(
                permit,
                input.travelDate,
                input.visitorCategory,
                true,
                rateCard.ugxPerUsd
            );

            const lineUsd = adultCount * adultRate.usd + childCount * childRate.usd;
            const lineUgx =
                adultRate.ugx !== undefined
                    ? adultCount * adultRate.ugx + childCount * (childRate.ugx ?? 0)
                    : undefined;

            permitsTotalUsd += lineUsd;
            if (lineUgx) totalUgxAcc += lineUgx;

            const parts: string[] = [];
            if (adultCount > 0) {
                parts.push(
                    `${adultCount} adult${adultCount === 1 ? '' : 's'} × ${
                        adultRate.ugx ? `UGX ${adultRate.ugx.toLocaleString('en-US')}` : `$${adultRate.usd}`
                    }`
                );
            }
            if (childCount > 0) {
                parts.push(
                    `${childCount} child${childCount === 1 ? '' : 'ren'} × ${
                        childRate.ugx ? `UGX ${childRate.ugx.toLocaleString('en-US')}` : `$${childRate.usd}`
                    }`
                );
            }

            permitLineItems.push({
                id: permit.id,
                label: permit.name,
                detail: parts.join(' + '),
                amountUsd: lineUsd,
                amountUgx: lineUgx,
            });
        } else {
            // Age-gated permits (Gorilla: 15+, Chimpanzee: 12+)
            const eligibleChildren = children.filter((c) => c.age >= permit.minAge).length;
            const eligibleCount = adults + eligibleChildren;
            const unit = resolvePermitUnitPrice(
                permit,
                input.travelDate,
                input.visitorCategory,
                false,
                rateCard.ugxPerUsd
            );
            const lineUsd = eligibleCount * unit.usd;
            permitsTotalUsd += lineUsd;

            const skippedChildren = children.length - eligibleChildren;
            const detail =
                `${eligibleCount} eligible × $${unit.usd} (${unit.tariffLabel})` +
                (skippedChildren > 0 ? ` · ${skippedChildren} under age ${permit.minAge} excluded` : '');

            permitLineItems.push({
                id: permit.id,
                label: permit.name,
                detail,
                amountUsd: lineUsd,
            });
        }
    }

    // 5. National Park Entrance Fees (separate, multi-park, per park-entry day, NO double-charging)
    const parkLineItems: LineItemBreakdown[] = [];
    let parksTotalUsd = 0;

    for (const sel of input.selectedParks) {
        const park = rateCard.parks.find(
            (p) => p.id === sel.parkId && p.destination === input.destination
        );
        if (!park) continue;

        const parkDays = Math.max(1, Math.min(days, sel.days));

        // Prevent double-charging if a permit already covers this park's entrance fee
        if (parksCoveredByPermits.has(park.id)) {
            parkLineItems.push({
                id: park.id,
                label: park.name,
                detail: 'Park entry included in selected permit (no double charge)',
                amountUsd: 0,
                includedByPermit: true,
            });
            continue;
        }

        const adultFee = resolveParkUnitFee(
            park,
            input.travelDate,
            input.visitorCategory,
            false,
            rateCard.ugxPerUsd
        );
        const childFee = resolveParkUnitFee(
            park,
            input.travelDate,
            input.visitorCategory,
            true,
            rateCard.ugxPerUsd
        );

        // Children under 5 are generally free for UWA/RDB/TANAPA park entries
        const chargeableChildren = children.filter((c) => c.age >= 5).length;
        const perDayUsd = adults * adultFee.usd + chargeableChildren * childFee.usd;
        const lineUsd = parkDays * perDayUsd;
        const lineUgx =
            adultFee.ugx !== undefined
                ? parkDays * (adults * adultFee.ugx + chargeableChildren * (childFee.ugx ?? 0))
                : undefined;

        parksTotalUsd += lineUsd;
        if (lineUgx) totalUgxAcc += lineUgx;

        const dayLabel = `${parkDays} ${parkDays === 1 ? 'day' : 'days'}`;
        const detail =
            `${dayLabel} · ${adults} adult${adults === 1 ? '' : 's'}` +
            (chargeableChildren > 0 ? ` + ${chargeableChildren} child${chargeableChildren === 1 ? '' : 'ren'} (5+)` : '');

        parkLineItems.push({
            id: park.id,
            label: park.name,
            detail,
            amountUsd: lineUsd,
            amountUgx: lineUgx,
        });
    }

    // 6. Other Safari Activities
    const otherActivityLineItems: LineItemBreakdown[] = [];
    let otherActivitiesTotalUsd = 0;

    for (const actId of input.selectedOtherActivityIds) {
        const act = rateCard.otherActivities.find(
            (a) => a.id === actId && a.destinations.includes(input.destination)
        );
        if (!act) continue;

        let lineUsd = 0;
        let detail = '';

        if (act.pricingUnit === 'per_group') {
            lineUsd = act.adultPrice;
            detail = `Group activity ($${act.adultPrice})`;
        } else {
            const chargeableChildren = children.filter((c) => c.age >= 5).length;
            lineUsd = adults * act.adultPrice + chargeableChildren * act.childPrice;
            detail =
                `${adults} adult${adults === 1 ? '' : 's'} × $${act.adultPrice}` +
                (chargeableChildren > 0
                    ? ` + ${chargeableChildren} child${chargeableChildren === 1 ? '' : 'ren'} × $${act.childPrice}`
                    : '');
        }

        otherActivitiesTotalUsd += lineUsd;
        otherActivityLineItems.push({
            id: act.id,
            label: act.name,
            detail,
            amountUsd: lineUsd,
        });
    }

    const grandTotalUsd =
        accommodationTotalUsd +
        vehicleTotalUsd +
        fuelTotalUsd +
        permitsTotalUsd +
        parksTotalUsd +
        otherActivitiesTotalUsd;

    const perPersonUsd = grandTotalUsd / totalTravelers;

    return {
        nights,
        totalTravelers,
        vehiclesCount,
        isLowSeason,
        accommodationAdultsUsd,
        accommodationChildrenUsd,
        accommodationTotalUsd,
        vehicleTotalUsd,
        vehiclePerPersonPerDayUsd,
        fuelTotalUsd,
        fuelPerPersonUsd,
        permitsTotalUsd,
        permitLineItems,
        parksTotalUsd,
        parkLineItems,
        otherActivitiesTotalUsd,
        otherActivityLineItems,
        grandTotalUsd,
        perPersonUsd,
        totalUgxReference: totalUgxAcc > 0 ? totalUgxAcc : undefined,
    };
};
