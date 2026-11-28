import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';

const businessTypes = [
    'Travel Agency',
    'Tour Operator',
    'Independent Travel Consultant',
    'Travel Influencer / Affiliate',
    'Other Tourism Business',
];

const destinationOptions = [
    'Uganda',
    'Rwanda',
    'Tanzania',
    'Multiple destinations',
];

const partnershipSteps = [
    {
        number: '01',
        title: 'You Bring the Travellers',
        body: 'As our travel partner, you introduce your clients to the beauty of Africa through your existing networks, marketing platforms and travel services. We work together to understand their interests, expectations and travel requirements.',
    },
    {
        number: '02',
        title: 'Eyre Handles the Safari Arrangements',
        body: 'Our team takes care of the local safari arrangements, including customized itineraries, accommodation, transportation, trekking permits, activities and professional tour guides. We coordinate the experience to ensure your clients enjoy a smooth and memorable journey.',
    },
    {
        number: '03',
        title: 'We Agree on Partnership Commissions',
        body: 'We believe in fair and transparent business relationships. Commission rates are discussed and agreed upon based on the safari package, duration and booking value. Commissions are payable according to the agreed terms after a booking is confirmed.',
    },
    {
        number: '04',
        title: 'We Grow Together',
        body: 'Our goal goes beyond individual bookings. We aim to establish lasting relationships with our partners through reliable service, consistent communication and mutual support. Together, we can expand our reach, create more opportunities and introduce more travellers to the wonders of East Africa.',
    },
];

const nextSteps = [
    'Our team reviews your application.',
    'We contact you to discuss your business and partnership interests.',
    'We agree on collaboration terms and commission arrangements.',
    'We begin creating unforgettable African safari experiences together.',
];

const TravelPartners = () => {
    const [formData, setFormData] = useState({
        companyName: '',
        contactPerson: '',
        country: '',
        businessEmail: '',
        phone: '',
        website: '',
        businessType: 'Travel Agency',
        destination: 'Uganda',
        partnershipInterest: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        const formattedMessage = [
            'PARTNERSHIP APPLICATION',
            '------------------------',
            `1. Company / Business Name: ${formData.companyName}`,
            `2. Contact Person: ${formData.contactPerson}`,
            `3. Country: ${formData.country}`,
            `4. Business Email: ${formData.businessEmail}`,
            `5. WhatsApp / Phone: ${formData.phone}`,
            `6. Company Website: ${formData.website || 'Not provided'}`,
            `7. Type of Business: ${formData.businessType}`,
            `8. Destinations of Interest: ${formData.destination}`,
            '',
            '9. Partnership Interest:',
            formData.partnershipInterest,
        ].join('\n');

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                {
                    from_name: `${formData.contactPerson} (${formData.companyName})`,
                    from_email: formData.businessEmail,
                    phone: formData.phone,
                    tour_interest: `Partnership Application — ${formData.businessType} (${formData.destination})`,
                    travelers: formData.country,
                    message: formattedMessage,
                    to_email: 'info@eyregorillaadventuresltd.com',
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            );

            setSubmitStatus('success');
            setFormData({
                companyName: '',
                contactPerson: '',
                country: '',
                businessEmail: '',
                phone: '',
                website: '',
                businessType: 'Travel Agency',
                destination: 'Uganda',
                partnershipInterest: '',
            });
        } catch (error) {
            void error;
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="bg-zinc-50 min-h-screen">
            {/* Dark Hero Header */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-14 lg:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-4xl mx-auto text-center">
                    <p className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-zinc-400">
                        Eyre Gorilla Adventures Ltd &bull; Uncovering Hidden Gems
                    </p>
                    <div className="mt-4">
                        <span className="inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-1.5 text-emerald-300 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Partnership Application
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-5 leading-tight">
                        Become an Eyre Travel Partner
                    </h1>
                    <p className="text-lg md:text-xl text-zinc-300 mt-4 max-w-2xl mx-auto leading-relaxed">
                        Let&rsquo;s grow together. Complete the application below and our team will review your details and get back to you.
                    </p>
                </div>
            </section>

            {/* How Our Partnership Works */}
            <section className="bg-white py-14 md:py-20 px-6 md:px-12 lg:px-20 border-b border-gray-100">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Collaboration Process
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            How Our Partnership Works
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            We believe successful partnerships are built on trust, clear communication and shared goals. Our collaboration process is designed to make working with Eyre Gorilla Adventures Ltd simple, reliable and rewarding.
                        </p>
                    </div>

                    <div className="mt-12 grid md:grid-cols-2 gap-6 lg:gap-8">
                        {partnershipSteps.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-3xl bg-zinc-50 border border-gray-200/80 p-7 md:p-8 space-y-3"
                            >
                                <span className="inline-flex items-center justify-center rounded-full bg-orange-500/10 text-orange-600 font-bold text-sm px-3.5 py-1">
                                    {step.number}.
                                </span>
                                <h3 className="text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {step.body}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 rounded-2xl bg-orange-50 border border-orange-100 px-6 py-6 text-center space-y-1.5">
                        <p className="text-lg font-medium text-gray-800">
                            Together, let&rsquo;s make every African journey unforgettable.
                        </p>
                        <p className="text-base font-bold text-gray-900">
                            Eyre Gorilla Adventures Ltd &ndash; Uncovering Hidden Gems.
                        </p>
                    </div>
                </div>
            </section>

            {/* Form + What Happens Next */}
            <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-3xl mx-auto space-y-10">
                    {/* Application Form Card */}
                    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-7 md:p-10 lg:p-12">
                        <div className="border-b border-gray-100 pb-6 mb-8">
                            <h2 className="text-2xl font-bold text-gray-900">Let&rsquo;s grow together.</h2>
                            <p className="text-gray-600 mt-2 leading-relaxed">
                                Thank you for your interest in partnering with Eyre Gorilla Adventures Ltd. Please complete the form below. Our team will review your application and get back to you.
                            </p>
                        </div>

                        {submitStatus === 'success' && (
                            <div className="mb-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
                                <HugeiconsIcon
                                    icon={CheckmarkCircle02Icon}
                                    size={24}
                                    className="text-emerald-600 shrink-0 mt-0.5"
                                />
                                <div>
                                    <p className="font-bold text-emerald-900">Partnership application submitted!</p>
                                    <p className="text-sm text-emerald-800 mt-1">
                                        Thank you for applying. Your details have been sent to our team at info@eyregorillaadventuresltd.com and we will be in touch shortly.
                                    </p>
                                </div>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="mb-8 rounded-2xl bg-red-50 border border-red-200 p-5 text-sm text-red-800">
                                We could not send your application right now. Please try again or reach us directly on{' '}
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20apply%20to%20become%20an%20Eyre%20Travel%20Partner."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold underline"
                                >
                                    WhatsApp
                                </a>{' '}
                                or email <span className="font-semibold">info@eyregorillaadventuresltd.com</span>.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* 1. Company / Business Name */}
                            <div>
                                <label htmlFor="companyName" className="block text-sm font-semibold text-gray-900 mb-2">
                                    1. Company / Business Name <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    id="companyName"
                                    name="companyName"
                                    type="text"
                                    required
                                    value={formData.companyName}
                                    onChange={handleChange}
                                    placeholder="Enter your company name"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            {/* 2. Contact Person */}
                            <div>
                                <label htmlFor="contactPerson" className="block text-sm font-semibold text-gray-900 mb-2">
                                    2. Contact Person <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    id="contactPerson"
                                    name="contactPerson"
                                    type="text"
                                    required
                                    value={formData.contactPerson}
                                    onChange={handleChange}
                                    placeholder="Full name"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            {/* 3. Country */}
                            <div>
                                <label htmlFor="country" className="block text-sm font-semibold text-gray-900 mb-2">
                                    3. Country <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    id="country"
                                    name="country"
                                    type="text"
                                    required
                                    value={formData.country}
                                    onChange={handleChange}
                                    placeholder="Your country"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            {/* 4. Business Email Address */}
                            <div>
                                <label htmlFor="businessEmail" className="block text-sm font-semibold text-gray-900 mb-2">
                                    4. Business Email Address <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    id="businessEmail"
                                    name="businessEmail"
                                    type="email"
                                    required
                                    value={formData.businessEmail}
                                    onChange={handleChange}
                                    placeholder="name@company.com"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            {/* 5. WhatsApp / Phone Number */}
                            <div>
                                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                                    5. WhatsApp / Phone Number <span className="text-orange-500">*</span>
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

                            {/* 6. Company Website (Optional) */}
                            <div>
                                <label htmlFor="website" className="block text-sm font-semibold text-gray-900 mb-2">
                                    6. Company Website <span className="text-gray-400 font-normal">(Optional)</span>
                                </label>
                                <input
                                    id="website"
                                    name="website"
                                    type="text"
                                    value={formData.website}
                                    onChange={handleChange}
                                    placeholder="https://www.example.com"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            {/* 7. Type of Business */}
                            <fieldset>
                                <legend className="block text-sm font-semibold text-gray-900 mb-3">
                                    7. Type of Business <span className="text-orange-500">*</span>
                                </legend>
                                <div className="space-y-2.5">
                                    {businessTypes.map((type) => (
                                        <label
                                            key={type}
                                            className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${
                                                formData.businessType === type
                                                    ? 'border-orange-500 bg-orange-50/60'
                                                    : 'border-gray-200 hover:bg-gray-50'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="businessType"
                                                value={type}
                                                checked={formData.businessType === type}
                                                onChange={handleChange}
                                                className="h-4 w-4 accent-orange-500"
                                            />
                                            <span className="text-gray-800 font-medium">{type}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            {/* 8. Destinations of Interest */}
                            <fieldset>
                                <legend className="block text-sm font-semibold text-gray-900 mb-3">
                                    8. Destinations of Interest <span className="text-orange-500">*</span>
                                </legend>
                                <div className="grid sm:grid-cols-2 gap-2.5">
                                    {destinationOptions.map((dest) => (
                                        <label
                                            key={dest}
                                            className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-colors ${
                                                formData.destination === dest
                                                    ? 'border-orange-500 bg-orange-50/60'
                                                    : 'border-gray-200 hover:bg-gray-50'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="destination"
                                                value={dest}
                                                checked={formData.destination === dest}
                                                onChange={handleChange}
                                                className="h-4 w-4 accent-orange-500"
                                            />
                                            <span className="text-gray-800 font-medium">{dest}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            {/* 9. Tell us about your partnership interest */}
                            <div>
                                <label htmlFor="partnershipInterest" className="block text-sm font-semibold text-gray-900 mb-2">
                                    9. Tell us about your partnership interest <span className="text-orange-500">*</span>
                                </label>
                                <textarea
                                    id="partnershipInterest"
                                    name="partnershipInterest"
                                    rows={5}
                                    required
                                    value={formData.partnershipInterest}
                                    onChange={handleChange}
                                    placeholder="Tell us about your business, target clients and how you would like to collaborate with Eyre..."
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    {isSubmitting ? 'Submitting Application...' : 'Submit Partnership Application'}
                                </button>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20am%20interested%20in%20becoming%20an%20Eyre%20Travel%20Partner."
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

                    {/* What Happens Next? */}
                    <div className="rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-10">
                        <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            After you apply
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
                            What Happens Next?
                        </h2>
                        <ol className="mt-6 space-y-4">
                            {nextSteps.map((step, index) => (
                                <li key={step} className="flex items-start gap-4">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                                        {index + 1}
                                    </span>
                                    <p className="text-zinc-200 text-base md:text-lg pt-0.5 leading-relaxed">
                                        {step}
                                    </p>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                            <p className="text-sm text-zinc-400">
                                Direct email:{' '}
                                <a
                                    href="mailto:info@eyregorillaadventuresltd.com"
                                    className="text-orange-300 hover:underline font-medium"
                                >
                                    info@eyregorillaadventuresltd.com
                                </a>
                            </p>
                            <Link
                                to="/"
                                className="text-sm font-semibold text-white hover:text-orange-300 transition-colors"
                            >
                                &larr; Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default TravelPartners;
