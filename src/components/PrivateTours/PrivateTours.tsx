import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
    Car03Icon,
    UserStar01Icon,
    Calendar03Icon,
    Route01Icon,
    WhatsappIcon,
    ArrowRight01Icon,
    CheckmarkCircle02Icon,
} from '@hugeicons/core-free-icons';

const startingPrice = '$2,500';
const backgroundPhoto =
    'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1796026823/eyre_gorilla/private-tour.jpg';

const perks = [
    { icon: Car03Icon, label: 'Private 4x4 vehicle' },
    { icon: UserStar01Icon, label: 'Your own driver-guide' },
    { icon: Calendar03Icon, label: '5–7 days · mid-range lodges' },
    { icon: Route01Icon, label: 'Uganda, Rwanda & Tanzania' },
];

const whyPrivate = [
    {
        title: 'Travel at Your Own Pace',
        description:
            'Enjoy a personalised itinerary without having to follow the schedule of a large group. Spend your time discovering the destinations and experiences that interest you.',
    },
    {
        title: 'A More Personal Experience',
        description:
            'Travel arrangements are organised for you and your chosen companion, allowing you to enjoy a more private and relaxed safari experience.',
    },
    {
        title: 'Carefully Selected Accommodation',
        description:
            'Enjoy comfortable mid-range accommodation selected according to your route, preferences and availability.',
    },
    {
        title: 'Personalised Safari Planning',
        description:
            'Your itinerary is developed around your travel dates, preferred destinations, activities and budget.',
    },
    {
        title: 'Professional Guiding Arrangements',
        description:
            'We coordinate professional guiding services and trusted local tourism partners to help you discover each destination.',
    },
    {
        title: 'Flexible Experiences',
        description:
            'From wildlife viewing and primate encounters to cultural experiences and scenic exploration, your safari can be designed around your interests.',
    },
];

const privateExperiences = [
    {
        number: '01',
        title: 'Gorilla Trekking – Uganda and Rwanda',
        description:
            'Experience one of Africa’s most extraordinary wildlife encounters by visiting endangered mountain gorillas in Bwindi Impenetrable National Park, Mgahinga Gorilla National Park, or Volcanoes National Park in Rwanda. Permits are subject to availability and quoted according to destination.',
    },
    {
        number: '02',
        title: 'Wildlife Safaris – Uganda, Rwanda and Tanzania',
        description:
            'Explore Queen Elizabeth, Murchison Falls, Lake Mburo, Akagera and the Serengeti on exciting game drives to encounter elephants, buffaloes, giraffes, antelopes, lions and more.',
    },
    {
        number: '03',
        title: 'Chimpanzee Tracking – Uganda',
        description:
            'Venture into Kibale Forest National Park, Kyambura Gorge, Budongo Forest or Kalinzu Forest to observe wild chimpanzees in their natural environment.',
    },
    {
        number: '04',
        title: 'Birdwatching Experiences',
        description:
            'Discover East Africa’s incredible birdlife through guided excursions to Mabamba Swamp (famous for the shoebill stork) and Uganda’s rich forests and wetlands.',
    },
    {
        number: '05',
        title: 'Cultural and Community Experiences',
        description:
            'Go beyond wildlife with local community visits, traditional food and authentic cultural encounters that bring each destination to life.',
    },
    {
        number: '06',
        title: 'Scenic and Adventure Experiences',
        description:
            'Include scenic landscapes, nature walks, boat cruises, hiking and outdoor activities tailored to your chosen destination.',
    },
];

const includedItems = [
    'Private safari vehicle and driver-guide.',
    'Mid-range accommodation for two travellers.',
    'Meals according to the selected accommodation plan.',
    'Airport and agreed safari transfers.',
    'National park entry fees.',
    'Activities specified in your itinerary.',
    'Safari planning and coordination.',
    'Professional guiding arrangements.',
];

const excludedItems = [
    'International flights.',
    'Visa fees.',
    'Travel insurance.',
    'Personal expenses and tips.',
    'Gorilla and chimpanzee permits.',
    'Optional activities.',
    'Any services not specifically listed in the agreed itinerary.',
];

const pricingFactors = [
    'Your chosen destination or combination of destinations.',
    'Number of safari days.',
    'Accommodation selection.',
    'Wildlife activities and park fees.',
    'Gorilla or chimpanzee trekking permits, where applicable.',
    'Transport and transfer requirements.',
    'Travel season and availability.',
];

const idealFor = [
    {
        title: 'Couples',
        description:
            'Enjoy a memorable African adventure together, with personalised arrangements and the freedom to explore at your own pace.',
    },
    {
        title: 'Honeymooners',
        description:
            'Combine romantic accommodation, beautiful landscapes and unforgettable wildlife encounters in a journey designed for two.',
    },
    {
        title: 'Wildlife Enthusiasts',
        description:
            'Spend your holiday discovering Africa’s remarkable animals, national parks and natural environments.',
    },
    {
        title: 'Nature and Photography Lovers',
        description:
            'Explore beautiful landscapes, forests, birding destinations and wildlife habitats through carefully planned experiences.',
    },
    {
        title: 'Travellers Seeking Privacy',
        description:
            'Enjoy a more personal safari arrangement without joining a large organised tour group.',
    },
];

const bookingSteps = [
    {
        step: 'Step 1',
        title: 'Send Your Enquiry',
        description:
            'Tell us your preferred travel dates, destinations, number of travellers and the experiences you would like to enjoy.',
    },
    {
        step: 'Step 2',
        title: 'Discuss Your Preferences',
        description:
            'We communicate with you to understand your expectations, accommodation choices and budget.',
    },
    {
        step: 'Step 3',
        title: 'Receive Your Personalised Itinerary',
        description:
            'We prepare a proposed itinerary outlining your destinations, activities and travel arrangements.',
    },
    {
        step: 'Step 4',
        title: 'Review Your Quotation',
        description:
            'Review the proposed arrangements and costs. We can discuss adjustments to better suit your preferences.',
    },
    {
        step: 'Step 5',
        title: 'Confirm Your Adventure',
        description:
            'Once you approve the itinerary and quotation, we guide you through the booking, payment and availability confirmation process.',
    },
];

const privateFaqs = [
    {
        q: 'Is the US$2,500 price for two people?',
        a: 'Yes. Our advertised starting price is designed for two travellers sharing a private safari experience. The actual quotation depends on the selected itinerary and inclusions.',
    },
    {
        q: 'How many days does the safari last?',
        a: 'Our advertised starting package is based on a typical 5–7-day safari. Longer or shorter experiences can also be discussed.',
    },
    {
        q: 'What accommodation do you provide?',
        a: 'The starting package is based on mid-range accommodation. Other accommodation options can be discussed depending on availability and your preferences.',
    },
    {
        q: 'Can we include gorilla trekking?',
        a: 'Yes. Gorilla trekking can be incorporated into a suitable itinerary in Uganda or Rwanda. Permit costs and availability must be confirmed separately or clearly included in your final quotation.',
    },
    {
        q: 'Can we visit more than one country?',
        a: 'Yes. We can help coordinate multi-country safari experiences across Uganda, Rwanda and Tanzania, depending on your travel dates and preferred destinations.',
    },
    {
        q: 'Can we customise the itinerary?',
        a: 'Absolutely. We encourage travellers to share their interests so that we can develop a journey that reflects their expectations.',
    },
    {
        q: 'Can we upgrade our accommodation?',
        a: 'Yes. We can explore alternative accommodation options, including higher-end lodges, depending on your destination and budget.',
    },
];

const whatsappLink =
    'https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20plan%20a%20private%20East%20African%20safari%20for%20two.';

const PrivateTours = () => {
    const [showFullGuide, setShowFullGuide] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <section id="private-tours" className="relative overflow-hidden bg-[#0f0f0f] z-10">
            {/* Hero Banner */}
            <div className="relative py-16 md:py-24 px-6 md:px-12 lg:px-20">
                <img
                    src={backgroundPhoto}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/60 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-black/35" />

                <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.45fr_1fr] gap-12 lg:gap-16 items-center">
                    {/* Price stamp */}
                    <div className="flex justify-start lg:justify-center lg:order-last">
                        <div className="group relative w-56 h-56 md:w-64 md:h-64 -rotate-6 hover:rotate-0 transition-transform duration-500">
                            <div className="absolute inset-0 rounded-full border-2 border-dashed border-orange-400/80" />
                            <div className="absolute inset-3 rounded-full border border-orange-400/60 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center text-center px-4">
                                <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] text-orange-300 font-['Campuni']">
                                    For Two Travellers
                                </span>
                                <span className="text-sm italic text-zinc-300 mt-1.5">from US</span>
                                <span className="text-5xl md:text-6xl font-extrabold text-white leading-none mt-1 font-['Campuni']">
                                    {startingPrice}
                                </span>
                                <span className="w-12 h-px bg-orange-400/60 mt-3" />
                                <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-orange-300 mt-2.5 font-['Campuni']">
                                    5–7 Days · Mid-Range
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Text */}
                    <div>
                        <span className="text-orange-400 font-bold text-sm md:text-base uppercase inline-block font-['Campuni']">
                            Private East African Safaris
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 leading-tight drop-shadow-lg">
                            Your Journey. Your Pace. Your Own African Adventure.
                        </h2>
                        <p className="text-base md:text-lg font-semibold text-orange-300 mt-3">
                            Private Safari Experiences for Two &ndash; From US$2,500
                        </p>
                        <p className="text-base md:text-lg text-zinc-100 mt-4 leading-relaxed max-w-2xl drop-shadow-md">
                            At Eyre Gorilla Adventures Ltd, our private safari experiences are designed for couples who want to explore Uganda, Rwanda and Tanzania at their own pace &mdash; starting from{' '}
                            <span className="font-bold text-orange-400">US{startingPrice} for two travellers</span> for 5&ndash;7 days with comfortable mid-range accommodation, subject to itinerary and availability.
                        </p>

                        <ul className="grid grid-cols-2 gap-3 mt-7 max-w-xl">
                            {perks.map((perk) => (
                                <li
                                    key={perk.label}
                                    className="flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 rounded-xl bg-black/45 backdrop-blur-sm border border-white/15 px-4 py-3"
                                >
                                    <span className="w-9 h-9 rounded-lg bg-orange-500/15 text-orange-400 flex items-center justify-center shrink-0">
                                        <HugeiconsIcon icon={perk.icon} size={20} />
                                    </span>
                                    <span className="text-sm font-semibold text-white">{perk.label}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-3 mt-9">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors duration-300"
                            >
                                <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                Plan My Private Tour
                            </a>
                            <button
                                type="button"
                                onClick={() => setShowFullGuide((prev) => !prev)}
                                aria-expanded={showFullGuide}
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-orange-400/70 bg-black/40 backdrop-blur-sm text-orange-300 hover:bg-orange-500 hover:text-white hover:border-orange-500 font-semibold uppercase tracking-wider text-xs md:text-sm transition-colors duration-300"
                            >
                                {showFullGuide ? 'Hide Full Details' : 'Read Full Details'}
                                <svg
                                    className={`w-4 h-4 transition-transform duration-300 ${showFullGuide ? 'rotate-180' : ''}`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2.5}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <Link
                                to="/services/private-tours"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold uppercase tracking-wider text-xs md:text-sm hover:border-orange-400 hover:text-orange-400 transition-colors duration-300"
                            >
                                See Itineraries
                                <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Expandable Full Private Safari Details */}
            {showFullGuide && (
                <div className="bg-white text-gray-900 py-14 md:py-20 px-6 md:px-12 lg:px-20 border-t border-gray-200">
                    <div className="max-w-7xl mx-auto space-y-16">
                        {/* Why Choose a Private Safari */}
                        <div>
                            <div className="max-w-3xl">
                                <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Why Choose a Private Safari?
                                </span>
                                <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mt-2">
                                    Africa, Experienced Your Way
                                </h3>
                                <p className="text-gray-600 mt-3 leading-relaxed">
                                    A private safari gives you greater flexibility and the opportunity to enjoy your journey according to your interests. With Eyre Gorilla Adventures Ltd, your experience is planned around what matters most to you.
                                </p>
                            </div>
                            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {whyPrivate.map((item) => (
                                    <div key={item.title} className="rounded-2xl bg-zinc-50 border border-gray-200 p-6 space-y-2">
                                        <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                                        <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Your Private Safari Experiences (01-06) */}
                        <div>
                            <div className="max-w-3xl">
                                <span className="text-orange-500 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                    Your Private Safari Experiences
                                </span>
                                <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mt-2">
                                    Discover the Best of East Africa
                                </h3>
                            </div>
                            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {privateExperiences.map((exp) => (
                                    <div key={exp.number} className="rounded-2xl bg-white border border-gray-200 p-6 space-y-2.5">
                                        <span className="inline-flex rounded-full bg-orange-500/10 text-orange-600 font-bold text-xs px-3 py-1">
                                            {exp.number}.
                                        </span>
                                        <h4 className="text-lg font-bold text-gray-900">{exp.title}</h4>
                                        <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Included vs Excluded */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="rounded-3xl bg-emerald-50/60 border border-emerald-200 p-7 space-y-4">
                                <h3 className="text-xl font-bold text-gray-900">
                                    What Is Included in Your Private Safari?
                                </h3>
                                <ul className="space-y-2.5 text-sm md:text-base text-gray-700">
                                    {includedItems.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5">
                                            <HugeiconsIcon
                                                icon={CheckmarkCircle02Icon}
                                                size={18}
                                                className="text-emerald-600 shrink-0 mt-0.5"
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-3xl bg-zinc-50 border border-gray-200 p-7 space-y-4">
                                <h3 className="text-xl font-bold text-gray-900">
                                    What May Not Be Included?
                                </h3>
                                <ul className="space-y-2.5 text-sm md:text-base text-gray-700">
                                    {excludedItems.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5">
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-xs text-gray-500 pt-1">
                                    All costs and inclusions will be clearly outlined in your personalised quotation.
                                </p>
                            </div>
                        </div>

                        {/* Pricing + Who It's For */}
                        <div className="grid lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-5 rounded-3xl bg-[#0f0f0f] text-white p-8 space-y-4">
                                <span className="text-orange-400 font-bold text-xs uppercase tracking-wider">
                                    Private Safari Pricing
                                </span>
                                <h3 className="text-2xl font-bold">
                                    Starting from US$2,500 for two travellers
                                </h3>
                                <p className="text-sm text-zinc-300 leading-relaxed">
                                    Based on a typical 5&ndash;7-day journey with mid-range accommodation. Final cost depends on:
                                </p>
                                <ul className="space-y-2 text-sm text-zinc-200">
                                    {pricingFactors.map((factor) => (
                                        <li key={factor} className="flex items-start gap-2.5">
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                                            <span>{factor}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="lg:col-span-7 space-y-4">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    Who Are Our Private Safaris For?
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {idealFor.map((group) => (
                                        <div key={group.title} className="rounded-2xl bg-[#f8f5f0] border border-[#eae2d4] p-5 space-y-1.5">
                                            <h4 className="font-bold text-gray-900">{group.title}</h4>
                                            <p className="text-sm text-gray-600 leading-relaxed">{group.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* How to Book (Steps 1-5) */}
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
                                How to Book Your Private Safari
                            </h3>
                            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                                {bookingSteps.map((s) => (
                                    <div key={s.step} className="rounded-2xl bg-zinc-50 border border-gray-200 p-5 space-y-2">
                                        <span className="inline-flex rounded-full bg-orange-500 text-white font-bold text-xs px-3 py-1">
                                            {s.step}
                                        </span>
                                        <h4 className="font-bold text-gray-900 text-base">{s.title}</h4>
                                        <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{s.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FAQs */}
                        <div className="max-w-4xl mx-auto">
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
                                Private Safari FAQs
                            </h3>
                            <div className="space-y-3">
                                {privateFaqs.map((faq, idx) => (
                                    <div key={faq.q} className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                                        >
                                            <span className="font-semibold text-gray-900 text-sm md:text-base">{faq.q}</span>
                                            <span
                                                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 text-sm ${
                                                    openFaq === idx
                                                        ? 'border-orange-500 bg-orange-500 text-white'
                                                        : 'border-gray-300 text-gray-400'
                                                }`}
                                            >
                                                {openFaq === idx ? '–' : '+'}
                                            </span>
                                        </button>
                                        {openFaq === idx && (
                                            <p className="px-6 pb-5 text-sm md:text-base text-gray-600 leading-relaxed">
                                                {faq.a}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Closing CTA */}
                        <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-10 text-center space-y-4">
                            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                Your Private African Adventure Awaits
                            </span>
                            <h3 className="text-2xl md:text-3xl font-bold">
                                Two Travellers. One Unforgettable Journey.
                            </h3>
                            <p className="text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                                From the mist-covered forests of Bwindi to the open plains of the African savannah, Eyre Gorilla Adventures Ltd is ready to help you plan a private safari that brings together wildlife, nature, culture and comfort.
                            </p>
                            <p className="text-sm font-bold uppercase tracking-wider text-orange-400">
                                EYRE GORILLA ADVENTURES LTD &ndash; Uncovering Hidden Gems
                            </p>
                            <div className="pt-3 flex flex-wrap justify-center gap-3">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    Plan on WhatsApp
                                </a>
                                <Link
                                    to="/contact"
                                    className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                                >
                                    Contact Us
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setShowFullGuide(false)}
                                    className="px-7 py-3.5 rounded-full border border-white/25 text-zinc-300 hover:bg-white/10 font-semibold uppercase tracking-wider text-xs transition-colors"
                                >
                                    Show Less
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PrivateTours;
