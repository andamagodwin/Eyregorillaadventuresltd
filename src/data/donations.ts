export const foundationName = 'Eyre Children Foundation';

export type DonationAccount = {
    // Shown as the card heading, e.g. "Bank Transfer (USD)" or "MTN Mobile Money"
    label: string;
    type: 'bank' | 'mobile-money';
    // Bank or network name, e.g. "Stanbic Bank Uganda" or "MTN Uganda"
    provider: string;
    accountName: string;
    // Bank account number, or the mobile money phone number
    accountNumber: string;
    currency?: string;
    branch?: string;
    swiftCode?: string;
    // Needed for international transfers; one line per entry
    bankAddress?: string[];
    note?: string;
};

// Accounts shown on the /donate page. If this list is empty, the page asks
// donors to message us on WhatsApp for the details instead.
export const donationAccounts: DonationAccount[] = [
    {
        label: 'US Dollar Account (USD)',
        type: 'bank',
        provider: 'Housing Finance Bank Uganda',
        accountName: 'EYRE GORILLA ADVENTURES LTD',
        accountNumber: '1150000038648',
        currency: 'USD',
        branch: 'Ndeeba Branch',
        swiftCode: 'HFINUGKA',
        bankAddress: [
            'Housing Finance Bank Uganda',
            '4 Wampewo Avenue, Kololo',
            'P.O. Box 1539',
            'Kampala, Uganda',
        ],
    },
    {
        label: 'Uganda Shilling Account (UGX)',
        type: 'bank',
        provider: 'Housing Finance Bank Uganda',
        accountName: 'EYRE GORILLA ADVENTURES LTD',
        accountNumber: '1150000038546',
        currency: 'UGX',
        branch: 'Ndeeba Branch',
    },
];

// Donors are asked to use this when sending, so deposits can be matched to them.
export const donationReference = 'DONATION + your name';
