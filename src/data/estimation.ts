// Complete configurable rate card for the Eyre Gorilla Adventures Safari Price Estimator (/estimate).
// Administrators can adjust any rate via the Admin Pricing Controls panel (persisted in localStorage)
// or update the official defaults here.

export type DestinationId = 'uganda' | 'rwanda' | 'tanzania';
export type AccommodationTierId = 'budget' | 'midrange' | 'luxury';
export type VisitorCategoryId = 'fnr' | 'fr' | 'ea';
export type FuelRouteProfileId = 'short' | 'standard' | 'long' | 'custom';

export interface DualCurrencyRate {
    usd: number;
    ugx?: number; // Used when official tariff is published in UGX (e.g. East African Citizens)
}

export interface VisitorTieredRate {
    fnrAdult: number;
    fnrChild: number;
    frAdult: number;
    frChild: number;
    eaAdultUgx: number;
    eaChildUgx: number;
}

export interface AccommodationTier {
    id: AccommodationTierId;
    name: string;
    nightlyRatePerAdult: number; // Strictly accommodation + full board (breakfast, lunch, supper)
    // Customizable child accommodation rates per night by age bracket (editable by admin)
    childUnder5Nightly: number;
    child5To11Nightly: number;
    child12To17Nightly: number;
    description: string;
    examples: string;
}

export interface PermitActivityConfig {
    id: string;
    destination: DestinationId;
    category: 'gorilla' | 'chimpanzee' | 'rhino';
    name: string;
    note: string;
    minAge: number;
    includedParkIds?: string[]; // Prevents double-charging entrance fees for these parks
    // Effective-date tariff support
    effectiveDate?: string; // YYYY-MM-DD (e.g. 2027-01-01)
    standardRate: number; // Foreign non-resident adult USD (current / before effectiveDate)
    lowSeasonRate?: number; // April, May, November where applicable
    futureStandardRate?: number; // From effectiveDate onwards
    futureLowSeasonRate?: number;
    // Optional visitor-category & child rates (used for Ziwa Rhino Sanctuary)
    visitorRates?: VisitorTieredRate;
    childMaxAge?: number; // e.g., 12 for Ziwa
}

export interface OtherSafariActivity {
    id: string;
    destinations: DestinationId[];
    name: string;
    note: string;
    adultPrice: number;
    childPrice: number;
    pricingUnit: 'per_person' | 'per_group';
}

export interface NationalParkConfig {
    id: string;
    destination: DestinationId;
    name: string;
    note: string;
    rates: VisitorTieredRate;
    // Optional low-season FNR adult rate (e.g. Serengeti low season)
    lowSeasonFnrAdult?: number;
}

export interface FuelProfileConfig {
    id: Exclude<FuelRouteProfileId, 'custom'>;
    label: string;
    description: string;
    // Base estimate for a 7-day safari; scaled smoothly by safari duration
    sevenDayEstimate: number;
}

export interface EstimatorRateCard {
    ugxPerUsd: number;
    vehicleDailyRatePerGroup: number; // $150/day/group (vehicle + driver-guide)
    maxPassengersPerVehicle: number;
    accommodationTiers: AccommodationTier[];
    fuelProfiles: FuelProfileConfig[];
    permits: PermitActivityConfig[];
    parks: NationalParkConfig[];
    otherActivities: OtherSafariActivity[];
}

export const LOW_SEASON_MONTHS = [4, 5, 11]; // April, May, November (1-indexed)

export const destinationsList: { id: DestinationId; name: string; tagline: string }[] = [
    { id: 'uganda', name: 'Uganda', tagline: 'The Pearl of Africa' },
    { id: 'rwanda', name: 'Rwanda', tagline: 'Land of a Thousand Hills' },
    { id: 'tanzania', name: 'Tanzania', tagline: 'Serengeti, Ngorongoro & Zanzibar' },
];

export const visitorCategories: { id: VisitorCategoryId; label: string; shortLabel: string }[] = [
    { id: 'fnr', label: 'Foreign Non-Resident', shortLabel: 'Foreign Non-Resident' },
    { id: 'fr', label: 'Foreign Resident', shortLabel: 'Foreign Resident' },
    { id: 'ea', label: 'East African Citizen', shortLabel: 'East African' },
];

export const defaultRateCard: EstimatorRateCard = {
    ugxPerUsd: 3700,
    vehicleDailyRatePerGroup: 150,
    maxPassengersPerVehicle: 7,
    accommodationTiers: [
        {
            id: 'budget',
            name: 'Budget',
            nightlyRatePerAdult: 150,
            childUnder5Nightly: 0,
            child5To11Nightly: 75,
            child12To17Nightly: 115,
            description: 'Comfortable rest camps, guest houses & budget safari lodges (full board).',
            examples: 'e.g. Buhoma Community Rest Camp, Red Chili',
        },
        {
            id: 'midrange',
            name: 'Mid-Range',
            nightlyRatePerAdult: 300,
            childUnder5Nightly: 0,
            child5To11Nightly: 150,
            child12To17Nightly: 225,
            description: 'Well-appointed safari lodges with great views & amenities (full board).',
            examples: 'e.g. Bakiga Lodge, Murchison River Lodge',
        },
        {
            id: 'luxury',
            name: 'Luxury',
            nightlyRatePerAdult: 550,
            childUnder5Nightly: 0,
            child5To11Nightly: 275,
            child12To17Nightly: 415,
            description: 'High-end lodges & boutique retreats with premium service (full board).',
            examples: 'e.g. Mahogany Springs, Paraa Safari Lodge',
        },
    ],
    fuelProfiles: [
        {
            id: 'short',
            label: 'Short / Local Route',
            description: '1–2 nearby parks or shorter transfers (approx. $350 for 7 days)',
            sevenDayEstimate: 350,
        },
        {
            id: 'standard',
            label: 'Standard Safari Route',
            description: 'Typical multi-park circuit across western/central parks (approx. $500 for 7 days)',
            sevenDayEstimate: 500,
        },
        {
            id: 'long',
            label: 'Extended / Remote Route',
            description: 'Longer distances such as Kidepo Valley or extended Serengeti circuits (approx. $700 for 7 days)',
            sevenDayEstimate: 700,
        },
    ],
    permits: [
        {
            id: 'gorilla-uganda',
            destination: 'uganda',
            category: 'gorilla',
            name: 'Uganda Gorilla Trekking Permit',
            note: 'Bwindi Impenetrable NP or Mgahinga Gorilla NP · $800 standard / $600 low season (Apr, May, Nov). Includes park entry for trek day.',
            minAge: 15,
            includedParkIds: ['ug-bwindi', 'ug-mgahinga'],
            standardRate: 800,
            lowSeasonRate: 600,
        },
        {
            id: 'gorilla-habituation-uganda',
            destination: 'uganda',
            category: 'gorilla',
            name: 'Uganda Gorilla Habituation Experience',
            note: 'Bwindi Impenetrable NP (up to 4 hours with gorillas) · $1,800 per person. Includes park entry.',
            minAge: 15,
            includedParkIds: ['ug-bwindi'],
            standardRate: 1800,
        },
        {
            id: 'gorilla-rwanda',
            destination: 'rwanda',
            category: 'gorilla',
            name: 'Rwanda Gorilla Trekking Permit',
            note: 'Volcanoes National Park · $1,500 per person (configurable official tariff). Includes park entry.',
            minAge: 15,
            includedParkIds: ['rw-volcanoes'],
            standardRate: 1500,
        },
        {
            id: 'chimp-kibale',
            destination: 'uganda',
            category: 'chimpanzee',
            name: 'Kibale Forest – Chimpanzee Tracking',
            note: 'From 1 Jan 2027: $300 standard / $200 low season (Apr, May, Nov). Includes Kibale park entry for tracking.',
            minAge: 12,
            includedParkIds: ['ug-kibale'],
            effectiveDate: '2027-01-01',
            standardRate: 250,
            lowSeasonRate: 200,
            futureStandardRate: 300,
            futureLowSeasonRate: 200,
        },
        {
            id: 'chimp-habituation-kibale',
            destination: 'uganda',
            category: 'chimpanzee',
            name: 'Kibale Forest – Chimpanzee Habituation Experience',
            note: 'Full-day habituation in Kibale · $400 per person from 1 Jan 2027 ($300 prior). Includes park entry.',
            minAge: 12,
            includedParkIds: ['ug-kibale'],
            effectiveDate: '2027-01-01',
            standardRate: 300,
            futureStandardRate: 400,
        },
        {
            id: 'chimp-kyambura',
            destination: 'uganda',
            category: 'chimpanzee',
            name: 'Kyambura Gorge – Chimpanzee Tracking',
            note: 'Queen Elizabeth NP · $200 per person from 1 Jan 2027 ($100 prior).',
            minAge: 12,
            effectiveDate: '2027-01-01',
            standardRate: 100,
            futureStandardRate: 200,
        },
        {
            id: 'ziwa-rhino',
            destination: 'uganda',
            category: 'rhino',
            name: 'Ziwa Rhino and Wildlife Ranch (Tracking Included)',
            note: 'Entrance fee includes guided rhino tracking — no separate tracking fee. FNR: $60 adult / $30 child (≤12); FR: $50 / $25; EA: UGX 50,000 / 15,000.',
            minAge: 0,
            childMaxAge: 12,
            standardRate: 60,
            visitorRates: {
                fnrAdult: 60,
                fnrChild: 30,
                frAdult: 50,
                frChild: 25,
                eaAdultUgx: 50000,
                eaChildUgx: 15000,
            },
        },
    ],
    parks: [
        // UGANDA NATIONAL PARKS (Official UWA tariff structure)
        {
            id: 'ug-bwindi',
            destination: 'uganda',
            name: 'Bwindi Impenetrable National Park',
            note: 'Entry is included with Gorilla Trekking / Habituation permits (charged only for non-permit forest visits).',
            rates: { fnrAdult: 40, fnrChild: 20, frAdult: 30, frChild: 10, eaAdultUgx: 20000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-mgahinga',
            destination: 'uganda',
            name: 'Mgahinga Gorilla National Park',
            note: 'Entry is included with Gorilla Trekking permit (charged for standalone hikes/golden monkey days).',
            rates: { fnrAdult: 40, fnrChild: 20, frAdult: 30, frChild: 10, eaAdultUgx: 20000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-queen-elizabeth',
            destination: 'uganda',
            name: 'Queen Elizabeth National Park',
            note: 'Savannah game drives, Ishasha tree-climbing lions & Kazinga Channel (per 24-hour entry).',
            rates: { fnrAdult: 40, fnrChild: 20, frAdult: 30, frChild: 10, eaAdultUgx: 20000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-kibale',
            destination: 'uganda',
            name: 'Kibale Forest National Park',
            note: 'Entry is included with Chimpanzee Tracking / Habituation permits.',
            rates: { fnrAdult: 40, fnrChild: 20, frAdult: 30, frChild: 10, eaAdultUgx: 20000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-murchison',
            destination: 'uganda',
            name: 'Murchison Falls National Park',
            note: 'Uganda’s largest park — Nile falls, savannah game drives & delta cruises (per 24-hour entry).',
            rates: { fnrAdult: 45, fnrChild: 25, frAdult: 35, frChild: 15, eaAdultUgx: 25000, eaChildUgx: 10000 },
        },
        {
            id: 'ug-lake-mburo',
            destination: 'uganda',
            name: 'Lake Mburo National Park',
            note: 'Zebras, giraffes, walking safaris & boat trips (per 24-hour entry).',
            rates: { fnrAdult: 40, fnrChild: 20, frAdult: 30, frChild: 10, eaAdultUgx: 20000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-kidepo',
            destination: 'uganda',
            name: 'Kidepo Valley National Park',
            note: 'Remote northeastern wilderness with lions, cheetahs & dramatic valleys (per 24-hour entry).',
            rates: { fnrAdult: 40, fnrChild: 20, frAdult: 30, frChild: 10, eaAdultUgx: 20000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-semuliki',
            destination: 'uganda',
            name: 'Semuliki National Park',
            note: 'Central African lowland rainforest birding & Sempaya hot springs (per 24-hour entry).',
            rates: { fnrAdult: 35, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-mt-elgon',
            destination: 'uganda',
            name: 'Mount Elgon National Park',
            note: 'Volcanic caldera trails, Sipi-area hikes & montane forests (per 24-hour entry).',
            rates: { fnrAdult: 35, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
        },
        {
            id: 'ug-other',
            destination: 'uganda',
            name: 'Other Protected Area / Wildlife Reserve (Uganda)',
            note: 'e.g. Pian Upe, Toro-Semliki, Mabamba Wetland or Bigodi Sanctuary (configurable tariff).',
            rates: { fnrAdult: 35, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
        },

        // RWANDA NATIONAL PARKS (Official RDB tariff structure)
        {
            id: 'rw-volcanoes',
            destination: 'rwanda',
            name: 'Volcanoes National Park',
            note: 'Entry is included with Gorilla Trekking permit (charged for standalone hikes).',
            rates: { fnrAdult: 100, fnrChild: 50, frAdult: 75, frChild: 35, eaAdultUgx: 110000, eaChildUgx: 55000 },
        },
        {
            id: 'rw-akagera',
            destination: 'rwanda',
            name: 'Akagera National Park',
            note: 'Rwanda’s Big Five savannah park (per day entry).',
            rates: { fnrAdult: 100, fnrChild: 50, frAdult: 50, frChild: 30, eaAdultUgx: 60000, eaChildUgx: 30000 },
        },
        {
            id: 'rw-nyungwe',
            destination: 'rwanda',
            name: 'Nyungwe National Park',
            note: 'Ancient montane rainforest, chimpanzees & canopy walkway (per day entry).',
            rates: { fnrAdult: 100, fnrChild: 50, frAdult: 60, frChild: 30, eaAdultUgx: 40000, eaChildUgx: 20000 },
        },
        {
            id: 'rw-other',
            destination: 'rwanda',
            name: 'Other Protected Area (Rwanda)',
            note: 'e.g. Gishwati-Mukura NP or Lake Kivu conservation areas (configurable tariff).',
            rates: { fnrAdult: 50, fnrChild: 25, frAdult: 35, frChild: 15, eaAdultUgx: 35000, eaChildUgx: 15000 },
        },

        // TANZANIA NATIONAL PARKS (Official TANAPA / NCAA conservation fee structure)
        {
            id: 'tz-serengeti',
            destination: 'tanzania',
            name: 'Serengeti National Park',
            note: 'TANAPA conservation fee ($70 peak / $60 low season FNR adult, excl. 18% VAT where applicable).',
            rates: { fnrAdult: 70, fnrChild: 20, frAdult: 35, frChild: 10, eaAdultUgx: 18000, eaChildUgx: 5000 },
            lowSeasonFnrAdult: 60,
        },
        {
            id: 'tz-tarangire',
            destination: 'tanzania',
            name: 'Tarangire National Park',
            note: 'Iconic baobabs & elephant herds ($50 peak / $45 low season FNR adult).',
            rates: { fnrAdult: 50, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
            lowSeasonFnrAdult: 45,
        },
        {
            id: 'tz-ngorongoro',
            destination: 'tanzania',
            name: 'Ngorongoro Conservation Area',
            note: 'NCAA conservation fee per 24 hours (crater descent vehicle fee quoted separately).',
            rates: { fnrAdult: 70, fnrChild: 20, frAdult: 35, frChild: 10, eaAdultUgx: 18000, eaChildUgx: 5000 },
        },
        {
            id: 'tz-lake-manyara',
            destination: 'tanzania',
            name: 'Lake Manyara National Park',
            note: 'Groundwater forest, flamingos & tree-climbing lions ($50 peak / $45 low season FNR adult).',
            rates: { fnrAdult: 50, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
            lowSeasonFnrAdult: 45,
        },
        {
            id: 'tz-arusha',
            destination: 'tanzania',
            name: 'Arusha National Park',
            note: 'Mount Meru foothills, Momella Lakes & colobus monkeys ($50 peak / $45 low season).',
            rates: { fnrAdult: 50, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
            lowSeasonFnrAdult: 45,
        },
        {
            id: 'tz-other',
            destination: 'tanzania',
            name: 'Other Protected Area (Tanzania)',
            note: 'e.g. Ruaha, Nyerere or Mikumi National Park (configurable tariff).',
            rates: { fnrAdult: 45, fnrChild: 15, frAdult: 25, frChild: 10, eaAdultUgx: 15000, eaChildUgx: 5000 },
        },
    ],
    otherActivities: [
        {
            id: 'act-game-drive',
            destinations: ['uganda', 'rwanda', 'tanzania'],
            name: 'Guided Wildlife Game Drive (Ranger / Night / Special)',
            note: 'Optional park ranger escort or specialised game drive excursion.',
            adultPrice: 30,
            childPrice: 15,
            pricingUnit: 'per_person',
        },
        {
            id: 'act-boat-cruise',
            destinations: ['uganda', 'rwanda'],
            name: 'Wildlife Boat Cruise (Kazinga Channel / Nile / Lake Ihema)',
            note: 'Classic 2-hour launch cruise alongside hippos, elephants & waterbirds.',
            adultPrice: 35,
            childPrice: 20,
            pricingUnit: 'per_person',
        },
        {
            id: 'act-birdwatching',
            destinations: ['uganda', 'rwanda', 'tanzania'],
            name: 'Guided Birdwatching / Mabamba Shoebill Excursion',
            note: 'Specialist birding guide & wetland canoe excursion where applicable.',
            adultPrice: 55,
            childPrice: 30,
            pricingUnit: 'per_person',
        },
        {
            id: 'act-cultural',
            destinations: ['uganda', 'rwanda', 'tanzania'],
            name: 'Cultural Experience (Batwa / Traditional Heritage)',
            note: 'Authentic guided cultural encounter supporting local communities.',
            adultPrice: 40,
            childPrice: 20,
            pricingUnit: 'per_person',
        },
        {
            id: 'act-nature-walk',
            destinations: ['uganda', 'rwanda', 'tanzania'],
            name: 'Guided Nature Walk / Bigodi Wetland Walk',
            note: 'Guided forest or wetland walking excursion with a local ranger/guide.',
            adultPrice: 30,
            childPrice: 15,
            pricingUnit: 'per_person',
        },
        {
            id: 'act-community',
            destinations: ['uganda', 'rwanda', 'tanzania'],
            name: 'Community Visit & Local Craft Experience',
            note: 'Meaningful village walk, local cuisine tasting & craft visit.',
            adultPrice: 25,
            childPrice: 15,
            pricingUnit: 'per_person',
        },
    ],
};

export const estimatorLimits = {
    minAdults: 1,
    maxAdults: 16,
    minChildren: 0,
    maxChildren: 10,
    minDays: 2,
    maxDays: 28,
};

export const estimatorContact = {
    whatsappNumber: '256750537127',
    email: 'info@eyregorillaadventuresltd.com',
};

export const RATE_CARD_STORAGE_KEY = 'eyre_estimator_rate_card_v2';

export const loadStoredRateCard = (): EstimatorRateCard => {
    if (typeof window === 'undefined') return defaultRateCard;
    try {
        const raw = window.localStorage.getItem(RATE_CARD_STORAGE_KEY);
        if (!raw) return defaultRateCard;
        const parsed = JSON.parse(raw) as Partial<EstimatorRateCard>;
        return {
            ...defaultRateCard,
            ...parsed,
            accommodationTiers: parsed.accommodationTiers ?? defaultRateCard.accommodationTiers,
            fuelProfiles: parsed.fuelProfiles ?? defaultRateCard.fuelProfiles,
            permits: parsed.permits ?? defaultRateCard.permits,
            parks: parsed.parks ?? defaultRateCard.parks,
            otherActivities: parsed.otherActivities ?? defaultRateCard.otherActivities,
        };
    } catch {
        return defaultRateCard;
    }
};

export const saveRateCard = (card: EstimatorRateCard): void => {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(RATE_CARD_STORAGE_KEY, JSON.stringify(card));
    } catch {
        // Ignore storage quota errors
    }
};

export const resetStoredRateCard = (): void => {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.removeItem(RATE_CARD_STORAGE_KEY);
    } catch {
        // Ignore
    }
};

export const formatUSD = (amount: number): string => {
    const rounded = Math.round(amount * 100) / 100;
    const hasCents = Math.abs(rounded % 1) > 0.001;
    return `$${rounded.toLocaleString('en-US', {
        minimumFractionDigits: hasCents ? 2 : 0,
        maximumFractionDigits: hasCents ? 2 : 0,
    })}`;
};

export const formatUGX = (amount: number): string =>
    `UGX ${Math.round(amount).toLocaleString('en-US')}`;
