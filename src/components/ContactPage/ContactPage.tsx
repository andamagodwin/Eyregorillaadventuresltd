import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';

const planningChecklist = [
    {
        label: 'Your destination',
        detail: 'Uganda, Rwanda, Tanzania or a combination of countries.',
    },
    {
        label: 'Travel dates',
        detail: 'When are you planning to visit?',
    },
    {
        label: 'Number of travellers',
        detail: 'How many people will be travelling?',
    },
    {
        label: 'Interests',
        detail: 'Gorilla trekking, chimpanzee tracking, wildlife safaris, birdwatching, cultural experiences or other activities.',
    },
    {
        label: 'Accommodation preference',
        detail: 'Luxury, mid-range or budget-conscious options.',
    },
    {
        label: 'Estimated budget',
        detail: 'Your preferred spending range, if already established.',
    },
    {
        label: 'Special requirements',
        detail: 'Dietary preferences, family arrangements, mobility considerations or other requests.',
    },
];

const bookingSteps = [
    {
        number: '01',
        title: 'Send Us Your Enquiry',
        body: 'Contact us through WhatsApp, email or our website enquiry form. Tell us about your preferred destinations, travel dates, number of travellers and the experiences you would like to enjoy.',
    },
    {
        number: '02',
        title: 'Discuss Your Travel Plans',
        body: 'We review your enquiry and communicate with you to understand your expectations, interests, accommodation preferences and budget. If you are unsure where to begin, we can help recommend suitable destinations and experiences.',
    },
    {
        number: '03',
        title: 'Receive Your Personalised Itinerary',
        body: 'Based on your preferences, we prepare a proposed itinerary outlining the destinations, activities, accommodation options and travel arrangements for your safari.',
    },
    {
        number: '04',
        title: 'Review and Refine Your Itinerary',
        body: 'Take your time to review the proposed itinerary. You can share your questions, suggestions and any changes you would like us to consider. We work with you to refine the arrangements until the proposed journey reflects your expectations.',
    },
    {
        number: '05',
        title: 'Receive Your Safari Quotation',
        body: 'Once the itinerary and arrangements have been discussed, we prepare a quotation outlining the applicable costs and inclusions. We aim to communicate clearly so you understand what is included in your safari.',
    },
    {
        number: '06',
        title: 'Confirm Your Safari',
        body: 'When you are happy with the proposed arrangements, we guide you through the confirmation process, including the applicable deposit or payment requirements and availability of permits and accommodation.',
    },
    {
        number: '07',
        title: 'Prepare for Your African Adventure',
        body: 'After confirmation, we coordinate the agreed arrangements and share the relevant travel information to help you prepare for your journey. Our communication continues as your travel date approaches.',
    },
];

const whyContactPoints = [
    {
        title: 'Personalised Travel Experiences',
        description:
            'We take time to understand your interests before preparing an itinerary. Your journey should reflect what you want to experience.',
    },
    {
        title: 'Flexible Safari Options',
        description:
            'We help travellers explore luxury, mid-range and budget-conscious arrangements depending on their preferences and available budget.',
    },
    {
        title: 'Local Destination Knowledge',
        description:
            'Based in Uganda, we have a genuine connection to the destinations and experiences that make East Africa special.',
    },
    {
        title: 'Trusted Tourism Partnerships',
        description:
            'We work with trusted guides, accommodation providers, transport providers and other tourism professionals to coordinate your safari.',
    },
    {
        title: 'Clear Communication',
        description:
            'We value honest communication and aim to keep you informed about your itinerary, costs, availability and travel arrangements.',
    },
    {
        title: 'Support Throughout Planning',
        description:
            'From your first enquiry to the confirmation of your safari, we are here to help you understand the arrangements and make informed decisions.',
    },
];

const faqs = [
    {
        q: '1. Which countries do you organise safaris in?',
        a: 'We organise personalised safari experiences across Uganda, Rwanda and Tanzania. Depending on your interests, we can also help coordinate multi-country East African itineraries.',
    },
    {
        q: '2. Can I customise my safari itinerary?',
        a: 'Yes. Our safaris are planned around your preferred destinations, travel dates, activities, accommodation choices, group size and budget.',
    },
    {
        q: '3. Do you offer luxury and budget safaris?',
        a: 'Yes. We help arrange luxury, mid-range and budget-conscious safari experiences, depending on availability and your preferences.',
    },
    {
        q: '4. Can I book a gorilla trekking safari through Eyre?',
        a: 'Yes. We assist with gorilla trekking arrangements, including permit coordination, accommodation recommendations, transport and other agreed safari services. Permits are subject to availability and confirmation by the relevant wildlife authority.',
    },
    {
        q: '5. Do you organise chimpanzee tracking?',
        a: 'Yes. We can arrange chimpanzee tracking experiences in destinations such as Kibale Forest, Kyambura Gorge, Budongo Forest and Kalinzu Forest, subject to availability.',
    },
    {
        q: '6. Can I travel alone?',
        a: 'Yes. We can help organise private safari arrangements for solo travellers. The final quotation will depend on your itinerary, accommodation and transport requirements.',
    },
    {
        q: '7. Do you organise family and group safaris?',
        a: 'Yes. We welcome enquiries from families, couples, friends and organised groups. We can adapt itineraries to suit the group’s interests and requirements.',
    },
    {
        q: '8. How far in advance should I book?',
        a: 'We recommend contacting us as early as possible, especially for gorilla trekking, peak travel periods and popular accommodation. Early planning gives us more opportunity to coordinate permits, accommodation and transport.',
    },
    {
        q: '9. Can you arrange airport transfers and domestic flights?',
        a: 'Yes. We can help coordinate airport transfers, airstrip transfers and domestic flight arrangements as part of your agreed safari itinerary.',
    },
    {
        q: '10. How do I receive a quotation?',
        a: 'Simply send us your travel details through WhatsApp, email or our website enquiry form. Once we understand your requirements, we can prepare a personalised itinerary and quotation.',
    },
    {
        q: '11. Do I need to have my itinerary ready before contacting you?',
        a: 'No. You can contact us with just an idea of what you would like to experience. We will help you explore suitable destinations and develop a proposed itinerary.',
    },
    {
        q: '12. How can I confirm my booking?',
        a: 'Once you have reviewed and accepted the proposed itinerary and quotation, we will explain the confirmation process, payment requirements and availability of the agreed arrangements.',
    },
];

const ContactPage = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        destination: 'Uganda',
        travelDates: '',
        travelers: '',
        accommodation: 'Mid-Range',
        budget: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToForm = () => {
        const el = document.getElementById('contact-enquiry-form');
        if (el) {
            window.scrollTo({
                top: el.getBoundingClientRect().top + window.pageYOffset - 90,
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
            `Destination: ${formData.destination}`,
            `Travel Dates: ${formData.travelDates || 'Flexible'}`,
            `Number of Travellers: ${formData.travelers || 'Not specified'}`,
            `Accommodation Preference: ${formData.accommodation}`,
            `Estimated Budget: ${formData.budget || 'Not specified'}`,
            '',
            'Interests & Special Requirements:',
            formData.message,
        ].join('\n');

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    phone: formData.phone,
                    tour_interest: `Safari Enquiry — ${formData.destination} (${formData.accommodation})`,
                    travelers: formData.travelers || 'Not specified',
                    message: formattedMessage,
                    to_email: 'info@eyregorillaadventuresltd.com',
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
            );

            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                destination: 'Uganda',
                travelDates: '',
                travelers: '',
                accommodation: 'Mid-Range',
                budget: '',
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
            {/* 1. Hero */}
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-16 lg:pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        Contact Eyre Gorilla Adventures Ltd
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 leading-tight max-w-4xl">
                        Your African Adventure Starts With a Conversation
                    </h1>
                    <div className="mt-6 space-y-3 text-base md:text-lg text-zinc-300 max-w-3xl leading-relaxed">
                        <p>
                            Have you been dreaming of meeting mountain gorillas, exploring Africa&rsquo;s wildlife, discovering beautiful landscapes or experiencing the cultures of East Africa? At Eyre Gorilla Adventures Ltd, we are ready to help you turn those dreams into a memorable journey.
                        </p>
                        <p>
                            Whether you already have a travel plan or are simply exploring possibilities, our team is happy to guide you through the planning process across Uganda, Rwanda and Tanzania.
                        </p>
                        <p className="text-orange-300 font-medium">
                            Tell us what you have in mind, and let&rsquo;s start planning your African adventure.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <button
                            type="button"
                            onClick={scrollToForm}
                            className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            Send an Enquiry
                        </button>
                        <a
                            href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20start%20planning%20my%20African%20safari."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                        >
                            <HugeiconsIcon icon={WhatsappIcon} size={18} />
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>
            </section>

            {/* 2. Plan Your Safari With Us + Enquiry Form */}
            <section id="contact-enquiry-form" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left: Plan Your Safari Checklist */}
                    <div className="lg:col-span-5 space-y-6">
                        <div>
                            <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                                Plan Your Safari With Us
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 leading-tight">
                                Tell Us About Your Dream Journey
                            </h2>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                            Every memorable safari begins with an idea. It could be a gorilla trekking experience in Bwindi, a wildlife adventure in Queen Elizabeth National Park, a romantic honeymoon in East Africa or an extended journey across several countries.
                        </p>
                        <div className="rounded-3xl bg-zinc-50 border border-gray-200 p-7 space-y-4">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                                We would be happy to know:
                            </h3>
                            <ul className="space-y-3 text-sm md:text-base text-gray-700">
                                {planningChecklist.map((item) => (
                                    <li key={item.label} className="flex items-start gap-2.5">
                                        <HugeiconsIcon
                                            icon={CheckmarkCircle02Icon}
                                            size={18}
                                            className="text-orange-500 shrink-0 mt-0.5"
                                        />
                                        <span>
                                            <span className="font-semibold text-gray-900">{item.label}:</span>{' '}
                                            {item.detail}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className="text-sm md:text-base text-gray-600 italic border-l-4 border-orange-500 pl-4">
                            You do not need to have everything figured out before contacting us. We can help you explore the possibilities and develop a suitable travel plan.
                        </p>
                    </div>

                    {/* Right: Working Safari Enquiry Form */}
                    <div className="lg:col-span-7 rounded-3xl bg-zinc-50 border border-gray-200 p-7 md:p-10">
                        <h3 className="text-2xl font-bold text-gray-900">Send Us Your Enquiry</h3>
                        <p className="text-sm md:text-base text-gray-600 mt-1 mb-6">
                            Submissions go directly to <span className="font-medium text-gray-900">info@eyregorillaadventuresltd.com</span>.
                        </p>

                        {submitStatus === 'success' && (
                            <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
                                <HugeiconsIcon
                                    icon={CheckmarkCircle02Icon}
                                    size={24}
                                    className="text-emerald-600 shrink-0 mt-0.5"
                                />
                                <div>
                                    <p className="font-bold text-emerald-900">Enquiry sent successfully!</p>
                                    <p className="text-sm text-emerald-800 mt-1">
                                        Thank you for reaching out. Our team will review your travel plans and reply promptly.
                                    </p>
                                </div>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-5 text-sm text-red-800">
                                Could not send right now. Please message us directly on{' '}
                                <a
                                    href="https://wa.me/256750537127"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold underline"
                                >
                                    WhatsApp (+256 750 537 127)
                                </a>{' '}
                                or email <span className="font-semibold">info@eyregorillaadventuresltd.com</span>.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Full Name <span className="text-orange-500">*</span>
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your full name"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Email Address <span className="text-orange-500">*</span>
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-gray-900 mb-2">
                                        WhatsApp / Phone <span className="text-orange-500">*</span>
                                    </label>
                                    <input
                                        id="contact-phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Include country code"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-destination" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Preferred Destination
                                    </label>
                                    <select
                                        id="contact-destination"
                                        name="destination"
                                        value={formData.destination}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    >
                                        <option value="Uganda">Uganda</option>
                                        <option value="Rwanda">Rwanda</option>
                                        <option value="Tanzania">Tanzania</option>
                                        <option value="Multi-Country East Africa">Multi-Country East Africa</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-3 gap-5">
                                <div>
                                    <label htmlFor="contact-dates" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Travel Dates
                                    </label>
                                    <input
                                        id="contact-dates"
                                        name="travelDates"
                                        type="text"
                                        value={formData.travelDates}
                                        onChange={handleChange}
                                        placeholder="e.g. July 2026"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-travelers" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Travellers
                                    </label>
                                    <input
                                        id="contact-travelers"
                                        name="travelers"
                                        type="text"
                                        value={formData.travelers}
                                        onChange={handleChange}
                                        placeholder="e.g. 2 adults"
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-accommodation" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Accommodation
                                    </label>
                                    <select
                                        id="contact-accommodation"
                                        name="accommodation"
                                        value={formData.accommodation}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    >
                                        <option value="Luxury">Luxury</option>
                                        <option value="Mid-Range">Mid-Range</option>
                                        <option value="Budget-Conscious">Budget-Conscious</option>
                                        <option value="Flexible / Mix">Flexible / Mix</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="contact-budget" className="block text-sm font-semibold text-gray-900 mb-2">
                                    Estimated Budget <span className="text-gray-400 font-normal">(Optional)</span>
                                </label>
                                <input
                                    id="contact-budget"
                                    name="budget"
                                    type="text"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    placeholder="e.g. $3,000 – $5,000 per person"
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            <div>
                                <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-900 mb-2">
                                    Interests &amp; Special Requirements <span className="text-orange-500">*</span>
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={4}
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us what you would love to experience (gorillas, chimps, wildlife, birding, culture, honeymoon) or any dietary/mobility needs..."
                                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                />
                            </div>

                            <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                >
                                    {isSubmitting ? 'Sending Enquiry...' : 'Send Safari Enquiry'}
                                </button>
                                <a
                                    href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20would%20like%20to%20plan%20a%20safari."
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

            {/* 3. How Our Booking Process Works (7 Steps) */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-y border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            How Our Booking Process Works
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Simple, Personalised and Well Organised
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-3 leading-relaxed">
                            We believe planning your African safari should be an enjoyable experience. Our booking process is designed to help you understand each stage before your journey begins.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookingSteps.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-3xl bg-white border border-gray-200 p-7 space-y-3"
                            >
                                <span className="inline-flex items-center justify-center rounded-full bg-orange-500 text-white font-bold text-xs px-3.5 py-1">
                                    {step.number}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {step.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Why Contact Eyre Gorilla Adventures? */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Why Contact Eyre Gorilla Adventures?
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Your Interests Come First
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-3 leading-relaxed">
                            We understand that planning a safari in another country can involve many questions. Our goal is to make the process easier through communication, personalised planning and reliable travel arrangements.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyContactPoints.map((point) => (
                            <div
                                key={point.title}
                                className="rounded-3xl bg-[#f8f5f0] border border-[#eae2d4] p-7 space-y-2.5"
                            >
                                <h3 className="text-lg font-bold text-gray-900">{point.title}</h3>
                                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                                    {point.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Frequently Asked Questions (12 FAQs) */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-t border-gray-100">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Frequently Asked Questions
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Everything You May Want to Know Before Contacting Us
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, idx) => (
                            <div
                                key={faq.q}
                                className="rounded-2xl border border-gray-200 bg-white overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                                >
                                    <span className="font-semibold text-gray-900 text-sm md:text-base">
                                        {faq.q}
                                    </span>
                                    <span
                                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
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
            </section>

            {/* 6. Get In Touch + Start Planning Today */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#0f0f0f] text-white">
                <div className="max-w-5xl mx-auto space-y-12">
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        <div className="space-y-4">
                            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                                Get In Touch With Us
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white">
                                We Would Love to Hear From You
                            </h2>
                            <p className="text-zinc-300 leading-relaxed">
                                Whether you are planning your first African safari or returning to explore more of East Africa, we are happy to hear from you. Our team is ready to discuss your travel interests, answer your questions and help you begin planning your journey.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white/5 border border-white/10 p-7 space-y-3 text-sm md:text-base">
                            <p>
                                <span className="text-zinc-400">WhatsApp: </span>
                                <a
                                    href="https://wa.me/256750537127"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-orange-300 hover:underline font-medium"
                                >
                                    +256 750 537 127
                                </a>
                            </p>
                            <p>
                                <span className="text-zinc-400">Email: </span>
                                <a
                                    href="mailto:info@eyregorillaadventuresltd.com"
                                    className="text-orange-300 hover:underline font-medium"
                                >
                                    info@eyregorillaadventuresltd.com
                                </a>
                            </p>
                            <p>
                                <span className="text-zinc-400">Website: </span>
                                <a
                                    href="https://eyregorillaadventuresltd.com/"
                                    className="text-orange-300 hover:underline font-medium"
                                >
                                    https://eyregorillaadventuresltd.com/
                                </a>
                            </p>
                            <p>
                                <span className="text-zinc-400">Instagram: </span>
                                <a
                                    href="https://www.instagram.com/eyre_gorilla_adventures_ltd"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-orange-300 hover:underline font-medium"
                                >
                                    @eyre_gorilla_adventures_ltd
                                </a>
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-10 text-center space-y-4">
                        <span className="text-orange-400 font-bold text-xs uppercase tracking-wider font-['Campuni']">
                            Start Planning Today
                        </span>
                        <h3 className="text-2xl md:text-4xl font-bold text-white">
                            The Journey Begins With You
                        </h3>
                        <p className="text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                            The forests, wildlife, landscapes and cultures of East Africa are waiting to be discovered. Tell us what inspires you, and let Eyre Gorilla Adventures Ltd help you plan an experience worth remembering.
                        </p>
                        <div className="pt-2">
                            <p className="text-lg font-bold text-white">Eyre Gorilla Adventures Ltd</p>
                            <p className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                                Uncovering Hidden Gems.
                            </p>
                        </div>
                        <div className="pt-3 flex flex-wrap justify-center gap-3">
                            <button
                                type="button"
                                onClick={scrollToForm}
                                className="px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors"
                            >
                                Send an Enquiry
                            </button>
                            <Link
                                to="/estimate"
                                className="px-8 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 font-semibold uppercase tracking-wider text-sm transition-colors"
                            >
                                Estimate Safari Cost
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;
