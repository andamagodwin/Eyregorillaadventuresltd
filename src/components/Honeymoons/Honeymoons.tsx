import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';

const highlights = [
    {
        title: '100% Private Safari for Two',
        description:
            'Your own private 4x4 safari vehicle and dedicated local guide — no shared groups, no rushed schedules, just the two of you moving at your own pace.',
    },
    {
        title: 'Handpicked Romantic Lodges',
        description:
            'Stay in intimate forest retreats, crater-lake suites, tented savannah camps, and beachfront villas chosen for privacy, views, and warm hospitality.',
    },
    {
        title: 'Iconic Wildlife & Scenic Escapes',
        description:
            'Combine once-in-a-lifetime mountain gorilla trekking with sunset boat cruises, golden-hour game drives, and tranquil lakeside or island relaxation.',
    },
    {
        title: 'Thoughtful Honeymoon Touches',
        description:
            'From private sundowners and candlelit bush dinners to romantic room setups and seamless airport-to-lodge care, every detail is arranged with care.',
    },
];

const honeymoonPackages = [
    {
        tag: 'Uganda Signature',
        duration: '7–9 Days',
        title: 'Gorillas, Savannah & Lake Bunyonyi Romance',
        description:
            'Track chimpanzees in Kibale, enjoy a private sunset boat cruise along the Kazinga Channel in Queen Elizabeth National Park, meet mountain gorillas in Bwindi, and unwind on the misty islands of Lake Bunyonyi.',
        highlights: [
            'Private gorilla trekking experience in Bwindi',
            'Sunset boat cruise on Kazinga Channel',
            '2 nights lakeside relaxation at Lake Bunyonyi',
        ],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293915/eyre_gorilla/images/gorilla/gorilla1.jpg',
    },
    {
        tag: 'Bush & Beach',
        duration: '10–12 Days',
        title: 'East Africa Safari & Zanzibar Island Escape',
        description:
            'Pair unforgettable gorilla trekking in Uganda or Big Five game drives in Tanzania’s Serengeti and Ngorongoro Crater with barefoot luxury on the white-sand beaches of Zanzibar.',
        highlights: [
            'Gorilla trekking or Serengeti Big Five safari',
            'Seamless regional flight connections',
            'Beachfront honeymoon suite in Zanzibar',
        ],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293925/eyre_gorilla/images/image2.jpg',
    },
    {
        tag: 'Uganda & Rwanda',
        duration: '6–8 Days',
        title: 'Misty Forests & Lakes of East Africa',
        description:
            'Fly into Kigali and journey through the rolling hills of Rwanda and southwestern Uganda for intimate primate encounters, luxury eco-lodges, and serene evenings overlooking Lake Kivu or Lake Mutanda.',
        highlights: [
            'Easy Kigali arrival & scenic cross-border route',
            'Luxury forest lodges with private verandas',
            'Candlelit dinners & lakeside sunset views',
        ],
        image: 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293844/eyre_gorilla/images/adventure.jpg',
    },
];

const inclusions = [
    'Private 4x4 safari vehicle with dedicated professional driver-guide',
    'Handpicked honeymoon suites & romantic luxury or mid-range lodges',
    'Gorilla & chimpanzee trekking permits secured in advance',
    'Private sundowners, sunset boat cruises & special honeymoon touches',
    'All park entrance fees, full-board safari meals & bottled water',
    'Airport transfers & 24/7 personal support throughout your journey',
];

const Honeymoons = () => {
    const [formData, setFormData] = useState({
        names: '',
        email: '',
        phone: '',
        travelDate: '',
        destination: 'Uganda',
        style: 'Luxury',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToEnquiry = () => {
        const el = document.getElementById('honeymoon-enquiry');
        if (el) {
            window.scrollTo({
                top: el.getBoundingClientRect().top + window.pageYOffset - 80,
                behavior: 'smooth',
            });
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        const formattedMessage = [
            'HONEYMOON SAFARI ENQUIRY',
            '------------------------',
            `Couple / Contact Name: ${formData.names}`,
            `Email: ${formData.email}`,
            `Phone / WhatsApp: ${formData.phone}`,
            `Preferred Travel Dates: ${formData.travelDate || 'Flexible'}`,
            `Destination Preference: ${formData.destination}`,
            `Honeymoon Style: ${formData.style}`,
            '',
            'Message / Dream Honeymoon Details:',
            formData.message,
        ].join('\n');

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                {
                    from_name: formData.names,
                    from_email: formData.email,
                    phone: formData.phone,
                    tour_interest: `Honeymoon Safari — ${formData.destination} (${formData.style})`,
                    travelers: '2 (Honeymoon)',
                    message: formattedMessage,
                    to_email: 'info@eyregorillaadventuresltd.com',
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            );

            setSubmitStatus('success');
            setFormData({
                names: '',
                email: '',
                phone: '',
                travelDate: '',
                destination: 'Uganda',
                style: 'Luxury',
                message: '',
            });
        } catch (error) {
            void error;
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="bg-white min-h-screen">
            {/* Dark Hero Header */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        Romantic Safari Honeymoons
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        Begin Forever in the Heart of Africa
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-300 mt-5 max-w-3xl leading-relaxed">
                        Intimate lodges, private gorilla encounters, golden savannah sunsets, and peaceful lakeside or island retreats across Uganda, Rwanda, and Tanzania &mdash; thoughtfully crafted for two.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <button
                            type="button"
                            onClick={scrollToEnquiry}
                            className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            Plan Your Honeymoon
                        </button>
                        <Link
                            to="/estimate"
                            className="px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-colors"
                        >
                            Estimate Cost
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Honeymoon With Eyre */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Crafted for Two
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Why Choose an Eyre Honeymoon Safari
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            Your honeymoon should feel effortless, unhurried, and deeply personal. We design every itinerary around your rhythm, privacy, and dream experiences.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-3xl bg-zinc-50 border border-gray-200/80 p-7 space-y-3"
                            >
                                <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange-500" />
                                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curated Honeymoon Ideas */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-y border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Tailor-Made Inspirations
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Signature Honeymoon Journeys
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            Every honeymoon can be customised with extra nights, private flights, lodge upgrades, or beach extensions.
                        </p>
                    </div>

                    <div className="mt-12 grid lg:grid-cols-3 gap-8">
                        {honeymoonPackages.map((pkg) => (
                            <div
                                key={pkg.title}
                                className="rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm flex flex-col"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={pkg.image}
                                        alt={pkg.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4 flex items-center gap-2">
                                        <span className="rounded-full bg-black/75 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-white">
                                            {pkg.tag}
                                        </span>
                                        <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                                            {pkg.duration}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-7 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-gray-900">{pkg.title}</h3>
                                    <p className="text-gray-600 mt-3 text-sm md:text-base leading-relaxed">
                                        {pkg.description}
                                    </p>
                                    <ul className="mt-5 space-y-2.5 text-sm text-gray-700">
                                        {pkg.highlights.map((h) => (
                                            <li key={h} className="flex items-start gap-2.5">
                                                <HugeiconsIcon
                                                    icon={CheckmarkCircle02Icon}
                                                    size={18}
                                                    className="text-orange-500 shrink-0 mt-0.5"
                                                />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto pt-6">
                                        <button
                                            type="button"
                                            onClick={scrollToEnquiry}
                                            className="w-full py-3 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                        >
                                            Customise This Honeymoon
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What's Included + Enquiry Form */}
            <section id="honeymoon-enquiry" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left: Included & Promise */}
                    <div className="lg:col-span-5 space-y-6">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Start Planning
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            Let&rsquo;s Design Your Dream Honeymoon
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            Tell us when you are thinking of travelling and what excites you most &mdash; gorillas, wildlife, luxury lodges, or beach time &mdash; and our team will craft a personalised itinerary and quote within 24 hours.
                        </p>

                        <div className="rounded-3xl bg-orange-50 border border-orange-100 p-7 space-y-4">
                            <h3 className="text-lg font-bold text-gray-900">
                                Included in Our Honeymoon Packages
                            </h3>
                            <ul className="space-y-3">
                                {inclusions.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm md:text-base text-gray-700">
                                        <HugeiconsIcon
                                            icon={CheckmarkCircle02Icon}
                                            size={20}
                                            className="text-orange-600 shrink-0 mt-0.5"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="text-sm font-bold text-gray-900">
                            Eyre Gorilla Adventures Ltd &ndash; Uncovering Hidden Gems.
                        </p>
                    </div>

                    {/* Right: Honeymoon Enquiry Form */}
                    <div className="lg:col-span-7 rounded-3xl bg-zinc-50 border border-gray-200 p-7 md:p-10">
                        {submitStatus === 'success' && (
                            <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
                                <HugeiconsIcon
                                    icon={CheckmarkCircle02Icon}
                                    size={24}
                                    className="text-emerald-600 shrink-0 mt-0.5"
                                />
                                <div>
                                    <p className="font-bold text-emerald-900">Honeymoon enquiry received!</p>
                                    <p className="text-sm text-emerald-800 mt-1">
                                        Thank you! Our safari planners will reply within 24 hours with a tailored honeymoon proposal.
                                    </p>
                                </div>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-5 text-sm text-red-800">
                                Could not send right now. Please message us directly on{' '}
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20we%20would%20love%20to%20plan%20our%20honeymoon%20safari%20with%20you."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold underline"
                                >
                                    WhatsApp
                                </a>{' '}
                                or email <span className="font-semibold">info@eyregorillaadventuresltd.com</span>.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="names" className="block text-sm font-semibold text-gray-900 mb-2">
                                    Your Name(s) <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    id="names"
                                    name="names"
                                    type="text"
                                    required
                                    value={formData.names}
                                    onChange={handleChange}
                                    placeholder="e.g. Sarah & Daniel"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Email Address <span className="text-orange-500">*</span>
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                                        WhatsApp / Phone <span className="text-orange-500">*</span>
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Include country code"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-3 gap-5">
                                <div>
                                    <label htmlFor="travelDate" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Travel Month / Dates
                                    </label>
                                    <input
                                        id="travelDate"
                                        name="travelDate"
                                        type="text"
                                        value={formData.travelDate}
                                        onChange={handleChange}
                                        placeholder="e.g. July 2026"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="destination" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Destination
                                    </label>
                                    <select
                                        id="destination"
                                        name="destination"
                                        value={formData.destination}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    >
                                        <option value="Uganda">Uganda</option>
                                        <option value="Rwanda">Rwanda</option>
                                        <option value="Tanzania">Tanzania</option>
                                        <option value="Uganda + Zanzibar">Uganda + Zanzibar</option>
                                        <option value="Multi-country East Africa">Multi-country East Africa</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="style" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Honeymoon Style
                                    </label>
                                    <select
                                        id="style"
                                        name="style"
                                        value={formData.style}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    >
                                        <option value="Luxury">Luxury</option>
                                        <option value="Mid-range Comfort">Mid-range Comfort</option>
                                        <option value="Ultra-Luxury / Fly-in">Ultra-Luxury / Fly-in</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                                    Tell us about your dream honeymoon <span className="text-orange-500">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Share your trip length, must-see experiences (gorillas, savannah, beach), or any special requests..."
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    {isSubmitting ? 'Sending Enquiry...' : 'Request Honeymoon Quote'}
                                </button>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20we%20would%20love%20to%20plan%20our%20honeymoon%20safari%20with%20you."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    <HugeiconsIcon icon={WhatsappIcon} size={18} />
                                    WhatsApp Us
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Honeymoons;
