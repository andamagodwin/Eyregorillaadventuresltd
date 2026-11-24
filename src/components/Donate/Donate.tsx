import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
    SchoolIcon,
    Backpack01Icon,
    HandHeartIcon,
    BankIcon,
    SmartPhone01Icon,
    Copy01Icon,
    Tick02Icon,
    WhatsappIcon,
    Mail01Icon,
    ArrowDown01Icon,
    Message01Icon,
    ViewIcon,
    ViewOffSlashIcon,
} from '@hugeicons/core-free-icons';
import { donationAccounts, donationReference, foundationName, type DonationAccount } from '../../data/donations';
import DonationStory from './DonationStory';

const heroImage = 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293881/eyre_gorilla/images/culture17.jpg';
const sideImage = 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_1200/v1793470180/WhatsApp_Image_2026-10-29_at_20.08.20_4_yl6kez.jpg';

const email = 'info@eyregorillaadventuresltd.com';
const whatsappLink =
    `https://wa.me/256750537127?text=${encodeURIComponent(`Hello Eyre Gorilla Adventures, I would like to donate to the ${foundationName}.`)}`;

const supportAreas = [
    {
        icon: SchoolIcon,
        title: 'School fees',
        description: 'Helping children in our community pay their school fees so they can stay in class and keep learning.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1779293881/eyre_gorilla/images/culture17.jpg',
        imagePosition: 'object-top',
    },
    {
        icon: Backpack01Icon,
        title: 'School necessities',
        description: 'Covering the essential items children need for school, so nothing stands between them and their education.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1779293874/eyre_gorilla/images/culture12.jpg',
        imagePosition: 'object-center',
    },
    {
        icon: HandHeartIcon,
        title: 'Widows and vulnerable families',
        description: 'As the foundation grows, we hope to provide food supplies and other necessities to widows and vulnerable members of our community.',
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto,w_800/v1779293895/eyre_gorilla/images/culture23.jpg',
        imagePosition: 'object-[center_35%]',
        upcoming: true,
    },
];

const steps = [
    {
        title: 'Choose an account',
        description: 'Tap “Reveal Account Details” below and pick the account in the currency that suits you.',
    },
    {
        title: 'Send your donation',
        description: `Any amount helps. Use the reference "${donationReference}" so we can match your gift.`,
    },
    {
        title: 'Let us know',
        description: 'Send your receipt or a screenshot on WhatsApp or by email, so we can confirm it and thank you.',
    },
];

const accountRows = (account: DonationAccount) =>
    [
        { label: 'Account name', value: account.accountName },
        { label: account.type === 'mobile-money' ? 'Phone number' : 'Account number', value: account.accountNumber, copy: true },
        { label: account.type === 'mobile-money' ? 'Network' : 'Bank', value: account.provider },
        { label: 'Branch', value: account.branch },
        { label: 'SWIFT code', value: account.swiftCode, copy: true },
        { label: 'Currency', value: account.currency },
    ].filter((row) => row.value);

const Donate = () => {
    const [copied, setCopied] = useState<string | null>(null);
    const [revealed, setRevealed] = useState(false);
    const { hash } = useLocation();

    useEffect(() => {
        // Deep links (e.g. from the homepage foundation section) land on the
        // matching block; plain visits start at the top as before.
        if (hash) {
            const target = document.getElementById(hash.replace('#', ''));
            if (target) {
                const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                return;
            }
        }
        window.scrollTo(0, 0);
    }, [hash]);

    const copyValue = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(key);
            setTimeout(() => setCopied((current) => (current === key ? null : current)), 2000);
        } catch {
            // Clipboard can be blocked (e.g. non-HTTPS); the value is still visible to copy by hand.
        }
    };

    const toggleAccounts = () => {
        if (revealed) {
            setRevealed(false);
            return;
        }
        setRevealed(true);
        // Bring the revealed details into view (they open below the two options, off-screen on phones)
        setTimeout(() => {
            document.getElementById('donation-account-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };

    const scrollToAccounts = () => {
        const target = document.getElementById('donation-accounts');
        if (target) {
            const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    };

    return (
        <main className="bg-white">
            {/* Hero */}
            <section className="relative pt-28 lg:pt-0 lg:min-h-[70vh] lg:flex lg:items-center overflow-hidden bg-[#0f0f0f]">
                {/* Photo sits above the text on phones and fills the right half on desktop, so text never covers faces */}
                <div className="relative h-80 sm:h-[28rem] lg:absolute lg:inset-0 lg:left-1/2 lg:h-auto">
                    <img src={heroImage} alt="" aria-hidden="true" className="w-full h-full object-cover object-[center_20%]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0f0f0f] lg:via-transparent lg:to-transparent" />
                </div>
                <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-4 pb-14 lg:pt-40 lg:pb-20 lg:pr-[50%]">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        <HugeiconsIcon icon={HandHeartIcon} size={16} />
                        {foundationName}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-3xl">
                        Help a child stay in school.
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-100 mt-5 max-w-2xl leading-relaxed">
                        The {foundationName} is our initiative to help children in our community stay in school,
                        starting with school fees, scholastic materials and basic necessities.
                    </p>
                    <button
                        type="button"
                        onClick={scrollToAccounts}
                        className="inline-flex items-center gap-2 mt-8 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                    >
                        Donate Now
                        <HugeiconsIcon icon={ArrowDown01Icon} size={18} />
                    </button>
                </div>
            </section>

            <DonationStory onDonate={scrollToAccounts} whatsappLink={whatsappLink} />

            {/* What your donation supports */}
            <section id="donation-supports" className="bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                            Where It Goes
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                            What your donation supports
                        </h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {supportAreas.map((area) => (
                            <div
                                key={area.title}
                                className="group relative min-h-[22rem] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-end p-8 text-white"
                            >
                                {/* Background photo with a dark gradient so the text stays readable */}
                                <img
                                    src={area.image}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    className={`absolute inset-0 w-full h-full object-cover ${area.imagePosition} transition-transform duration-700 group-hover:scale-105`}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10" />

                                {area.upcoming && (
                                    <span className="absolute top-6 right-6 text-[10px] font-bold uppercase tracking-widest text-orange-600 bg-white/95 rounded-full px-3 py-1">
                                        Our next goal
                                    </span>
                                )}
                                <div className="relative">
                                    <span className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                                        <HugeiconsIcon icon={area.icon} size={24} />
                                    </span>
                                    <h3 className="text-xl font-bold mt-5">{area.title}</h3>
                                    <p className="text-zinc-100 mt-2 leading-relaxed">{area.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* $100 per booking + quote */}
            <section className="bg-[#f5f0e8] py-12 md:py-16 px-6 md:px-12 lg:px-20 border-t border-[#e8e0d0]">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <div className="rounded-2xl overflow-hidden border border-[#e8e0d0] shadow-sm aspect-[4/3]">
                        <img src={sideImage} alt="Children holding the Uganda flag beside an Eyre Gorilla Adventures safari vehicle" loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                            Our Commitment
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                            <span className="text-orange-500">$100</span> from every booking
                        </h2>
                        <p className="text-lg text-gray-600 mt-5 leading-relaxed">
                            Our proposed commitment is to set aside US$100 from each confirmed safari booking for
                            the {foundationName}, to support children&rsquo;s school fees and essential needs. Donations add
                            to that support, so more children can keep learning.
                        </p>
                        <blockquote className="mt-8 border-l-4 border-orange-500 pl-5">
                            <p className="text-lg italic text-gray-800 leading-relaxed">
                                &ldquo;We believe that education can open doors, build confidence, and create
                                opportunities for future generations.&rdquo;
                            </p>
                            <footer className="text-sm font-semibold text-gray-500 mt-3">
                                Ahebwa Evans, Founder &amp; Managing Director
                            </footer>
                        </blockquote>
                    </div>
                </div>
            </section>

            {/* How to donate */}
            <section className="bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                            How To Donate
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                            Three simple steps
                        </h2>
                    </div>
                    <ol className="grid md:grid-cols-3 gap-6">
                        {steps.map((step, index) => (
                            <li key={step.title} className="rounded-2xl border border-gray-200 p-8">
                                <span className="w-10 h-10 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center font-['Campuni']">
                                    {index + 1}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900 mt-5">{step.title}</h3>
                                <p className="text-gray-600 mt-2 leading-relaxed">{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Ways to give: talk to us first, or reveal the accounts and pay directly */}
            <section id="donation-accounts" className="bg-zinc-50 py-12 md:py-16 px-6 md:px-12 lg:px-20 border-t border-gray-100">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-orange-500 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                            Ways To Give
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                            How would you like to donate?
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
                            Talk to us first, or reveal our account details and send your donation straight away.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Option 1: contact */}
                        <div className="rounded-2xl bg-white border border-gray-200 shadow-sm p-8 flex flex-col">
                            <span className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                                <HugeiconsIcon icon={Message01Icon} size={24} />
                            </span>
                            <h3 className="text-xl font-bold text-gray-900 mt-5">Talk to us first</h3>
                            <p className="text-gray-600 mt-2 leading-relaxed">
                                Have a question, or want to give in another way? Message us and we will guide you
                                through it.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-8">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    WhatsApp Us
                                </a>
                                <a
                                    href={`mailto:${email}?subject=${encodeURIComponent(`Donation to the ${foundationName}`)}`}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 text-gray-900 font-semibold uppercase tracking-wider text-sm hover:border-orange-300 hover:text-orange-600 transition-colors duration-300"
                                >
                                    <HugeiconsIcon icon={Mail01Icon} size={18} />
                                    Email Us
                                </a>
                            </div>
                        </div>

                        {/* Option 2: reveal accounts */}
                        <div className="rounded-2xl bg-[#0f0f0f] text-white shadow-sm p-8 flex flex-col">
                            <span className="w-12 h-12 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center">
                                <HugeiconsIcon icon={BankIcon} size={24} />
                            </span>
                            <h3 className="text-xl font-bold mt-5">Pay directly</h3>
                            <p className="text-zinc-300 mt-2 leading-relaxed">
                                Ready to give? Reveal our account details and send your donation
                                whenever it suits you.
                            </p>
                            <div className="mt-auto pt-8">
                                <button
                                    type="button"
                                    onClick={toggleAccounts}
                                    aria-expanded={revealed}
                                    aria-controls="donation-account-list"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-gray-900 hover:bg-orange-50 hover:text-orange-600 font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    <HugeiconsIcon icon={revealed ? ViewOffSlashIcon : ViewIcon} size={18} />
                                    {revealed ? 'Hide Account Details' : 'Reveal Account Details'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Revealed account details */}
                    {/* CSS grid-rows expand: animates open/closed without measuring, so the page never jumps */}
                    <div
                        id="donation-account-list"
                        aria-hidden={!revealed}
                        inert={!revealed}
                        className={`grid scroll-mt-32 transition-all duration-500 ease-out ${revealed ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                        <div className="overflow-hidden">
                            <div className="pt-10">
                                {donationAccounts.length > 0 ? (
                                    <>
                                        <p className="text-center text-gray-600 mb-6">
                                            Please use the reference{' '}
                                            <span className="font-semibold text-gray-900">{donationReference}</span>
                                        </p>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            {donationAccounts.map((account, accountIndex) => (
                                                <div key={accountIndex} className="rounded-2xl bg-white border border-gray-200 shadow-sm p-6 md:p-8">
                                                    <div className="flex items-center gap-3">
                                                        <span className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                                                            <HugeiconsIcon icon={account.type === 'mobile-money' ? SmartPhone01Icon : BankIcon} size={22} />
                                                        </span>
                                                        <h3 className="text-lg font-bold text-gray-900">{account.label}</h3>
                                                    </div>
                                                    <dl className="mt-6 divide-y divide-gray-100">
                                                        {accountRows(account).map((row) => {
                                                            const key = `${accountIndex}-${row.label}`;
                                                            return (
                                                                <div key={row.label} className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 py-3">
                                                                    <dt className="text-sm text-gray-500">{row.label}</dt>
                                                                    <dd className="flex items-center gap-2 sm:text-right">
                                                                        <span className="font-semibold text-gray-900 break-words">{row.value}</span>
                                                                        {row.copy && (
                                                                            <button
                                                                                type="button"
                                                                                onClick={() => copyValue(key, row.value as string)}
                                                                                className="shrink-0 w-8 h-8 rounded-lg border border-gray-200 text-gray-500 hover:text-orange-600 hover:border-orange-300 flex items-center justify-center transition-colors"
                                                                                aria-label={`Copy ${row.label.toLowerCase()}`}
                                                                            >
                                                                                <HugeiconsIcon icon={copied === key ? Tick02Icon : Copy01Icon} size={16} />
                                                                            </button>
                                                                        )}
                                                                    </dd>
                                                                </div>
                                                            );
                                                        })}
                                                    </dl>
                                                    {account.bankAddress && (
                                                    <div className="mt-4 rounded-xl bg-zinc-50 px-4 py-3">
                                                        <p className="text-sm text-gray-500">Bank address</p>
                                                        <address className="not-italic text-sm font-semibold text-gray-900 mt-1 leading-relaxed">
                                                            {account.bankAddress.map((line) => (
                                                                <span key={line} className="block">{line}</span>
                                                            ))}
                                                        </address>
                                                    </div>
                                                )}
                                                {account.note && <p className="text-sm text-gray-500 mt-4">{account.note}</p>}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-center text-sm text-gray-500 mt-6">
                                            After sending, share your receipt on WhatsApp or by email so we can confirm it and thank you.
                                        </p>
                                    </>
                                ) : (
                                    <div className="rounded-2xl bg-white border border-gray-200 shadow-sm p-8 md:p-10 text-center max-w-2xl mx-auto">
                                        <span className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto">
                                            <HugeiconsIcon icon={BankIcon} size={24} />
                                        </span>
                                        <h3 className="text-xl font-bold text-gray-900 mt-5">Account details coming soon</h3>
                                        <p className="text-gray-600 mt-2 leading-relaxed">
                                            We are finalising our donation accounts. For now, message us on WhatsApp
                                            or by email and we will share the details with you directly.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <p className="text-center text-sm text-gray-500 mt-10">
                        Thank you for helping us make a difference, one child at a time.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default Donate;
