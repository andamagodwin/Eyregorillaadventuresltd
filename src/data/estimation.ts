// Rate card for the safari price estimator (/estimate).
//
// The daily base rates are ESTIMATES derived from the site's published
// "from" prices (e.g. 10-day wildlife safari at $1,428 pp, 15-day Best of
// Uganda at $11,000 for 2, gorilla trekking from $1,500). Permit fees for
// Uganda ($800) and Rwanda ($1,500) gorilla trekking come straight from the
// destinations data; the chimpanzee permit is the standard UWA Kibale fee.
// The page labels every figure as an estimate and asks visitors to request
// an exact quote, so update these numbers when official rates change.

export type AccommodationTierId = 'budget' | 'midrange' | 'luxury';

export interface AccommodationTier {
    id: AccommodationTierId;
    name: string;
    // Estimated cost per person per day, covering 4x4 + driver/guide,
    // lodging, meals and park entries (permits are added separately).
    dailyRatePerPerson: number;
    description: string;
    examples: string;
}

export const accommodationTiers: AccommodationTier[] = [
    {
        id: 'budget',
        name: 'Budget',
        dailyRatePerPerson: 150,
        description: 'Comfortable basics: rest camps, guest houses and budget lodges.',
        examples: 'e.g. Buhoma Community Rest Camp, Red Chili',
    },
    {
        id: 'midrange',
        name: 'Mid-range',
        dailyRatePerPerson: 300,
        description: 'The most popular choice: proper safari lodges with better views and amenities.',
        examples: 'e.g. Bakiga Lodge, Murchison River Lodge',
    },
    {
        id: 'luxury',
        name: 'Luxury',
        dailyRatePerPerson: 550,
        description: 'High-end lodges with world-class service and premium locations.',
        examples: 'e.g. Mahogany Springs, Paraa Safari Lodge',
    },
];

export interface EstimatorActivity {
    id: string;
    name: string;
    // Estimated fee per person (typically the government permit).
    pricePerPerson: number;
    note: string;
}

export const estimatorActivities: EstimatorActivity[] = [
    {
        id: 'gorilla-uganda',
        name: 'Gorilla trekking (Uganda)',
        pricePerPerson: 800,
        note: 'Bwindi or Mgahinga permit, per person',
    },
    {
        id: 'gorilla-rwanda',
        name: 'Gorilla trekking (Rwanda)',
        pricePerPerson: 1500,
        note: 'Volcanoes NP permit, per person',
    },
    {
        id: 'chimpanzee',
        name: 'Chimpanzee tracking',
        pricePerPerson: 250,
        note: 'Kibale Forest permit, per person',
    },
];

export const estimatorLimits = {
    minTravelers: 1,
    maxTravelers: 8,
    minDays: 2,
    maxDays: 28,
};

export const estimatorContact = {
    whatsappNumber: '256750537127',
    email: 'info@eyregorillaadventuresltd.com',
};

export const formatUSD = (amount: number): string =>
    `$${Math.round(amount).toLocaleString('en-US')}`;
