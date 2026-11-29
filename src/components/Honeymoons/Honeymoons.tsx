import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, WhatsappIcon } from '@hugeicons/core-free-icons';
import {
    honeymoonImages,
    romanticExperiences,
    honeymoonDestinations,
    stayCategories,
    accommodationPreferences,
    sampleJourneys,
    specialTouches,
    pricingTiers,
    costFactors,
    planningSteps,
} from '../../data/honeymoon';

const Honeymoons = () => {
    const [activeDestId, setActiveDestId] = useState<string>('uganda');
    const [formData, setFormData] = useState({
        names: '',
        email: '',
        phone: '',
        destination: 'Uganda',
        travelDate: '',
        days: '',
        accommodation: 'Luxury Honeymoon Experience',
        budget: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const activeDestination =
        honeymoonDestinations.find((d) => d.id === activeDestId) || honeymoonDestinations[0];

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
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
            `Preferred Destination(s): ${formData.destination}`,
            `Intended Travel Dates: ${formData.travelDate || 'Flexible'}`,
            `Number of Days: ${formData.days || 'Not specified'}`,
            `Accommodation Category: ${formData.accommodation}`,
            `Estimated Budget: ${formData.budget || 'Not specified'}`,
            '',
            'Favourite Activities & Special Requests:',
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
                    tour_interest: `Honeymoon Safari — ${formData.destination} (${formData.accommodation})`,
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
                destination: 'Uganda',
                travelDate: '',
                days: '',
                accommodation: 'Luxury Honeymoon Experience',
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
            {/* 1. Full-Bleed Atmospheric Hero */}
            <section className="relative min-h-[78vh] flex items-end bg-[#0f0f0f] pt-36 pb-16 lg:pb-24 px-6 md:px-12 lg:px-20 overflow-hidden">
                <img
                    src={honeymoonImages[0]}
                    alt="Romantic East African honeymoon safari"
                    className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-[#0f0f0f]/35" />

                <div className="relative z-10 w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-orange-500/15 backdrop-blur-sm px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                        Celebrate Love in the Heart of Africa
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mt-4 leading-[1.08] max-w-4xl">
                        A Journey Designed for Two.
                    </h1>
                    <p className="text-lg md:text-2xl text-zinc-200 mt-5 max-w-2xl leading-relaxed font-light">
                        Every love story is unique, and your honeymoon should be just as special.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <button
                            type="button"
                            onClick={() => scrollToSection('plan-honeymoon')}
                            className="px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors shadow-lg"
                        >
                            Plan Your Honeymoon
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToSection('sample-journeys')}
                            className="px-8 py-4 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/20 transition-colors"
                        >
                            Explore Sample Journeys
                        </button>
                        <Link
                            to="/estimate"
                            className="px-8 py-4 rounded-full border border-white/25 text-zinc-200 font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-colors"
                        >
                            Estimate Cost
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. Opening Story + 4-Image Collage */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <div className="lg:col-span-6 space-y-5">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Eyre Honeymoons
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            Your love story deserves an extraordinary beginning. Let Africa be part of it.
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            At Eyre Gorilla Adventures Ltd, we believe a honeymoon is more than an ordinary holiday. It is an opportunity to celebrate love, discover new places together and create memories that will remain with you for a lifetime.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            We design personalised honeymoon safaris across East Africa, combining romantic escapes, breathtaking landscapes, extraordinary wildlife encounters and peaceful moments in nature.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            Imagine waking up to the sounds of the African wilderness, enjoying a private breakfast overlooking beautiful landscapes, exploring the rainforest together, watching elephants roam freely across the savannah or ending your day with a romantic dinner beneath the African sky.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                            From the misty forests of Uganda to the beautiful landscapes of Rwanda and the endless plains of Tanzania, we bring together experiences that make every moment meaningful.
                        </p>
                        <p className="text-base md:text-lg text-gray-700 font-medium leading-relaxed">
                            Whether you dream of an adventurous honeymoon, a peaceful luxury retreat or a beautiful combination of both, our team will work closely with you to create a journey that reflects your story, interests and travel style.
                        </p>
                    </div>

                    <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                        <div className="space-y-4">
                            <div className="overflow-hidden rounded-3xl shadow-lg aspect-[4/3]">
                                <img
                                    src={honeymoonImages[1]}
                                    alt="Romantic lodge setting in East Africa"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="overflow-hidden rounded-3xl shadow-lg aspect-[4/4]">
                                <img
                                    src={honeymoonImages[2]}
                                    alt="Honeymoon safari moments"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                        <div className="space-y-4 pt-8">
                            <div className="overflow-hidden rounded-3xl shadow-lg aspect-[4/4]">
                                <img
                                    src={honeymoonImages[3]}
                                    alt="African sunset honeymoon experience"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="overflow-hidden rounded-3xl shadow-lg aspect-[4/3]">
                                <img
                                    src={honeymoonImages[4]}
                                    alt="Private romantic getaway in East Africa"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Romantic Experiences at Eyre */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#f8f5f0] border-y border-[#ece5d8]">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl">
                        <span className="text-orange-600 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Romantic Experiences at Eyre
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                            Every Moment, A Memory to Treasure.
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            At Eyre Gorilla Adventures Ltd, we believe a honeymoon should be filled with moments that bring two people closer. Beyond exploring Africa&rsquo;s breathtaking landscapes and incredible wildlife, we create opportunities for couples to slow down, connect and celebrate their love.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 mt-3 leading-relaxed">
                            Our romantic experiences combine adventure, relaxation, cultural discovery and personalised arrangements, carefully brought together to make every journey special.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {romanticExperiences.map((exp, idx) => (
                            <div
                                key={exp.title}
                                className={`rounded-3xl bg-white border border-[#eae2d4] p-7 shadow-sm space-y-3 ${
                                    idx === romanticExperiences.length - 1 ? 'sm:col-span-2 lg:col-span-3 md:flex md:items-center md:justify-between md:gap-8 md:space-y-0 bg-[#0f0f0f] text-white border-transparent' : ''
                                }`}
                            >
                                <div className={idx === romanticExperiences.length - 1 ? 'max-w-3xl space-y-2' : 'space-y-2.5'}>
                                    <span
                                        className={`inline-block text-xs font-bold uppercase tracking-wider ${
                                            idx === romanticExperiences.length - 1 ? 'text-orange-400' : 'text-orange-500'
                                        }`}
                                    >
                                        0{idx + 1}
                                    </span>
                                    <h3
                                        className={`text-xl font-bold ${
                                            idx === romanticExperiences.length - 1 ? 'text-white' : 'text-gray-900'
                                        }`}
                                    >
                                        {exp.title}
                                    </h3>
                                    <p
                                        className={`text-sm md:text-base leading-relaxed ${
                                            idx === romanticExperiences.length - 1 ? 'text-zinc-300' : 'text-gray-600'
                                        }`}
                                    >
                                        {exp.description}
                                    </p>
                                </div>
                                {idx === romanticExperiences.length - 1 && (
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection('plan-honeymoon')}
                                        className="mt-5 md:mt-0 shrink-0 px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                    >
                                        Personalise Yours
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Visual Strip + Journeys Designed Around Your Love Story */}
                    <div className="mt-12 grid md:grid-cols-3 gap-4">
                        {[honeymoonImages[5], honeymoonImages[6], honeymoonImages[7]].map((img, i) => (
                            <div key={img} className="overflow-hidden rounded-3xl aspect-[16/10] shadow-md">
                                <img
                                    src={img}
                                    alt={`Romantic East Africa honeymoon moment ${i + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 rounded-3xl bg-white border border-[#eae2d4] p-8 md:p-10 text-center max-w-4xl mx-auto space-y-3">
                        <h3 className="text-2xl font-bold text-gray-900">
                            Journeys Designed Around Your Love Story
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Whether you prefer a luxury escape, an adventurous wildlife honeymoon or a combination of both, we tailor every journey around your interests, travel style, preferred destinations and budget. At Eyre, it is not just about the places you visit. It is about the moments you share, the experiences you discover and the memories you create together.
                        </p>
                        <p className="text-base md:text-lg font-bold text-orange-600 pt-1">
                            Your journey. Your story. Your African honeymoon.
                        </p>
                    </div>
                </div>
            </section>

            {/* 4. Honeymoon Destinations — Interactive Country Explorer */}
            <section id="honeymoon-destinations" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Honeymoon Destinations
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
                            Discover East Africa, Together.
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            From mist-covered rainforests and rolling green hills to endless savannah plains and tropical beaches, we create personalised honeymoon journeys across Uganda, Rwanda and Tanzania.
                        </p>
                    </div>

                    {/* Destination Tabs */}
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                        {honeymoonDestinations.map((dest) => (
                            <button
                                key={dest.id}
                                type="button"
                                onClick={() => setActiveDestId(dest.id)}
                                className={`px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-wider transition-all ${
                                    activeDestId === dest.id
                                        ? 'bg-orange-500 text-white shadow-md'
                                        : 'bg-zinc-100 text-gray-700 hover:bg-zinc-200'
                                }`}
                            >
                                {dest.tabLabel}
                            </button>
                        ))}
                    </div>

                    {/* Active Destination Card */}
                    <div className="mt-10 rounded-3xl bg-zinc-50 border border-gray-200 overflow-hidden grid lg:grid-cols-12">
                        <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
                            <img
                                src={activeDestination.image}
                                alt={activeDestination.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                        </div>

                        <div className="lg:col-span-7 p-8 md:p-10 lg:p-12 space-y-5">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                                    {activeDestination.tagline}
                                </p>
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                                    {activeDestination.title}
                                </h3>
                            </div>

                            {activeDestination.intro.map((p) => (
                                <p key={p.slice(0, 32)} className="text-gray-600 leading-relaxed">
                                    {p}
                                </p>
                            ))}

                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-3">
                                    Experiences for couples
                                </h4>
                                <ul className="grid sm:grid-cols-2 gap-2.5">
                                    {activeDestination.experiences.map((exp) => (
                                        <li key={exp} className="flex items-start gap-2.5 text-sm text-gray-700">
                                            <HugeiconsIcon
                                                icon={CheckmarkCircle02Icon}
                                                size={18}
                                                className="text-orange-500 shrink-0 mt-0.5"
                                            />
                                            <span>{exp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-2xl bg-orange-50 border border-orange-100 p-5">
                                <p className="text-sm font-bold text-gray-900">
                                    {activeDestination.whyChooseTitle}
                                </p>
                                <p className="text-sm md:text-base text-gray-700 mt-1 leading-relaxed">
                                    {activeDestination.whyChoose}
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-base md:text-lg font-medium text-gray-700 max-w-3xl mx-auto">
                        Whether you choose Uganda, Rwanda, Tanzania or a combination of destinations, Eyre Gorilla Adventures Ltd is here to help you celebrate your love through unforgettable African experiences.{' '}
                        <span className="font-bold text-gray-900">
                            Let&rsquo;s make the beginning of your new chapter extraordinary.
                        </span>
                    </p>
                </div>
            </section>

            {/* 5. Where You Will Stay */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-y border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-10 items-end">
                        <div className="lg:col-span-7">
                            <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                                Where You Will Stay
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                                Romantic Accommodation Across East Africa
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                                Where you stay is an important part of your honeymoon. From intimate forest lodges and secluded safari retreats to elegant luxury properties and peaceful lakeside escapes, we work with trusted accommodation partners to match your preferences and budget.
                            </p>
                        </div>
                        <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                            {[honeymoonImages[12], honeymoonImages[13], honeymoonImages[14]].map((img, i) => (
                                <div key={img} className="overflow-hidden rounded-2xl aspect-square shadow-md">
                                    <img
                                        src={img}
                                        alt={`Romantic East Africa lodge ${i + 1}`}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {stayCategories.map((stay) => (
                            <div
                                key={stay.number}
                                className="rounded-3xl bg-white border border-gray-200 p-7 space-y-3"
                            >
                                <span className="inline-flex items-center justify-center rounded-full bg-orange-500/10 text-orange-600 font-bold text-xs px-3 py-1">
                                    {stay.number}
                                </span>
                                <h3 className="text-xl font-bold text-gray-900">{stay.title}</h3>
                                {stay.paragraphs.map((p) => (
                                    <p key={p.slice(0, 28)} className="text-sm md:text-base text-gray-600 leading-relaxed">
                                        {p}
                                    </p>
                                ))}
                            </div>
                        ))}

                        {/* 6th slot: Accommodation Selected Around Your Preferences */}
                        <div className="rounded-3xl bg-[#0f0f0f] text-white p-7 space-y-4">
                            <span className="text-orange-400 font-bold text-xs uppercase tracking-wider">
                                Tailored to You
                            </span>
                            <h3 className="text-xl font-bold text-white">
                                Selected Around Your Preferences
                            </h3>
                            <ul className="space-y-2.5 text-sm text-zinc-200">
                                {accommodationPreferences.map((pref) => (
                                    <li key={pref} className="flex items-start gap-2.5">
                                        <HugeiconsIcon
                                            icon={CheckmarkCircle02Icon}
                                            size={18}
                                            className="text-orange-400 shrink-0 mt-0.5"
                                        />
                                        <span>{pref}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Sample Honeymoon Journeys */}
            <section id="sample-journeys" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Sample Honeymoon Journeys
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
                            Discover East Africa at Your Own Pace
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            These itineraries are starting points, not fixed packages. Every journey can be tailored around your available time, destinations, accommodation preferences and budget.
                        </p>
                    </div>

                    <div className="mt-12 grid md:grid-cols-2 gap-8">
                        {sampleJourneys.map((journey) => (
                            <div
                                key={journey.title}
                                className="rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                            >
                                <div className="relative h-60 overflow-hidden">
                                    <img
                                        src={journey.image}
                                        alt={journey.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <span className="absolute top-4 left-4 rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow">
                                        {journey.badge}
                                    </span>
                                </div>

                                <div className="p-7 md:p-8 flex-1 flex flex-col">
                                    <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                                        {journey.subtitle}
                                    </p>
                                    <h3 className="text-2xl font-bold text-gray-900 mt-1">
                                        {journey.title}
                                    </h3>
                                    <p className="text-gray-600 mt-3 leading-relaxed">
                                        {journey.description}
                                    </p>
                                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mt-5 mb-2.5">
                                        Suggested highlights
                                    </p>
                                    <ul className="space-y-2 text-sm text-gray-700">
                                        {journey.highlights.map((h) => (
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
                                            onClick={() => scrollToSection('plan-honeymoon')}
                                            className="w-full py-3.5 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold uppercase tracking-wider text-xs transition-colors"
                                        >
                                            Tailor This Itinerary
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Special Honeymoon Touches (Dark Luxury Band) */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#0f0f0f] text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl">
                        <span className="text-orange-400 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Special Honeymoon Touches
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3">
                            Thoughtful Details, Beautiful Memories.
                        </h2>
                        <p className="text-base md:text-lg text-zinc-300 mt-4 leading-relaxed">
                            A honeymoon is made special not only by the destinations you visit but also by the little moments that make you feel celebrated. Beyond accommodation, transport and safari activities, we help coordinate personal touches that add warmth and romance to your celebration.
                        </p>
                    </div>

                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {specialTouches.map((touch) => (
                            <div
                                key={touch.number}
                                className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-3"
                            >
                                <span className="text-xs font-bold text-orange-400 tracking-wider">
                                    {touch.number}
                                </span>
                                <h3 className="text-lg font-bold text-white">{touch.title}</h3>
                                <p className="text-sm text-zinc-300 leading-relaxed">
                                    {touch.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="mt-10 text-center text-base md:text-lg text-zinc-200 max-w-3xl mx-auto">
                        <span className="font-bold text-white">Every Love Story Deserves a Personal Touch.</span>{' '}
                        At Eyre, we don&rsquo;t just plan where you go. We help create the moments you will remember long after the journey ends.
                    </p>
                </div>
            </section>

            {/* 8. Accommodation & Pricing Options */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-zinc-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Accommodation &amp; Pricing Options
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
                            Find the Perfect Honeymoon Experience
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            We believe a memorable honeymoon should be about the experiences you share, not simply how much you spend.
                        </p>
                    </div>

                    <div className="mt-12 grid lg:grid-cols-3 gap-8">
                        {pricingTiers.map((tier) => (
                            <div
                                key={tier.title}
                                className={`rounded-3xl p-8 flex flex-col ${
                                    tier.featured
                                        ? 'bg-[#0f0f0f] text-white shadow-xl'
                                        : 'bg-white text-gray-900 border border-gray-200'
                                }`}
                            >
                                <span
                                    className={`inline-block w-fit rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                                        tier.featured
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-orange-50 text-orange-600'
                                    }`}
                                >
                                    {tier.badge}
                                </span>
                                <h3 className="text-2xl font-bold mt-4">{tier.title}</h3>
                                <p
                                    className={`mt-3 text-sm md:text-base leading-relaxed ${
                                        tier.featured ? 'text-zinc-300' : 'text-gray-600'
                                    }`}
                                >
                                    {tier.description}
                                </p>
                                <ul className="mt-6 space-y-2.5 text-sm">
                                    {tier.points.map((pt) => (
                                        <li key={pt} className="flex items-start gap-2.5">
                                            <HugeiconsIcon
                                                icon={CheckmarkCircle02Icon}
                                                size={18}
                                                className={`shrink-0 mt-0.5 ${
                                                    tier.featured ? 'text-orange-400' : 'text-orange-500'
                                                }`}
                                            />
                                            <span className={tier.featured ? 'text-zinc-200' : 'text-gray-700'}>
                                                {pt}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <div
                                    className={`mt-auto pt-6 border-t text-sm leading-relaxed ${
                                        tier.featured
                                            ? 'border-white/10 text-zinc-300'
                                            : 'border-gray-100 text-gray-600'
                                    }`}
                                >
                                    <span className={`font-bold ${tier.featured ? 'text-white' : 'text-gray-900'}`}>
                                        Ideal for:{' '}
                                    </span>
                                    {tier.idealFor}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* What Determines Your Honeymoon Cost */}
                    <div className="mt-10 rounded-3xl bg-white border border-gray-200 p-8 md:p-10">
                        <div className="grid lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-5 space-y-3">
                                <h3 className="text-2xl font-bold text-gray-900">
                                    What Determines Your Honeymoon Cost?
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Our team prepares personalised quotations based on your travel plans, ensuring you understand what is included and what may attract additional charges.
                                </p>
                                <p className="text-sm font-semibold text-orange-600">
                                    Your Budget, Our Planning &mdash; let&rsquo;s create an African honeymoon as special as your love story.
                                </p>
                            </div>
                            <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-3 text-sm md:text-base text-gray-700">
                                {costFactors.map((factor) => (
                                    <li key={factor} className="flex items-start gap-2.5">
                                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                                        <span>{factor}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. Honeymoon Photo Moments Gallery */}
            <section className="py-14 md:py-20 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                        <div>
                            <span className="text-orange-500 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                                Visual Inspiration
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                                Moments Waiting for You in East Africa
                            </h2>
                        </div>
                        <p className="text-sm text-gray-500">
                            Private retreats, wildlife encounters &amp; golden sunsets
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                        {honeymoonImages.slice(0, 12).map((img, i) => (
                            <div
                                key={img}
                                className={`overflow-hidden rounded-2xl shadow-sm ${
                                    i === 0 || i === 7 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                                }`}
                            >
                                <img
                                    src={img}
                                    alt={`Eyre Gorilla Adventures honeymoon scene ${i + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 10. Plan Your Honeymoon (5 Steps + Enquiry Form) */}
            <section id="plan-honeymoon" className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#f8f5f0] border-t border-[#ece5d8]">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-orange-600 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">
                            Plan Your Honeymoon
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
                            Let&rsquo;s Create Something Beautiful Together.
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mt-4 leading-relaxed">
                            You don&rsquo;t need to have everything figured out. Our team will guide you through every step of the planning process.
                        </p>
                    </div>

                    {/* 5 Planning Steps */}
                    <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {planningSteps.map((step) => (
                            <div
                                key={step.number}
                                className="rounded-2xl bg-white border border-[#eae2d4] p-6 space-y-2.5"
                            >
                                <span className="inline-flex items-center justify-center rounded-full bg-orange-500 text-white font-bold text-xs px-3 py-1">
                                    {step.number}
                                </span>
                                <h3 className="text-base font-bold text-gray-900">{step.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Enquiry Form + Why Travel With Eyre */}
                    <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
                        {/* Left: Why Eyre + Direct Contact */}
                        <div className="lg:col-span-5 rounded-3xl bg-[#0f0f0f] text-white p-8 md:p-10 space-y-6">
                            <div>
                                <span className="text-orange-400 font-bold text-xs uppercase tracking-wider">
                                    Why Travel With Eyre Gorilla Adventures?
                                </span>
                                <h3 className="text-2xl font-bold text-white mt-2">
                                    Your journey begins with a conversation. Let Team Eyre help you plan it.
                                </h3>
                            </div>

                            <p className="text-zinc-300 leading-relaxed">
                                We believe meaningful travel begins with understanding the people behind every journey. At Eyre Gorilla Adventures Ltd, we focus on personalised safari experiences, carefully coordinated travel arrangements, local destination knowledge and attentive service.
                            </p>
                            <p className="text-zinc-300 leading-relaxed">
                                Our goal is to make your honeymoon more than a holiday. We want it to become a collection of beautiful experiences that you will cherish together.
                            </p>

                            <div className="border-t border-white/10 pt-6 space-y-2 text-sm text-zinc-300">
                                <p>
                                    <span className="text-zinc-400">Website: </span>
                                    <a
                                        href="https://eyregorillaadventuresltd.com/"
                                        className="text-orange-300 hover:underline"
                                    >
                                        eyregorillaadventuresltd.com
                                    </a>
                                </p>
                                <p>
                                    <span className="text-zinc-400">Email: </span>
                                    <a
                                        href="mailto:info@eyregorillaadventuresltd.com"
                                        className="text-orange-300 hover:underline"
                                    >
                                        info@eyregorillaadventuresltd.com
                                    </a>
                                </p>
                                <p>
                                    <span className="text-zinc-400">WhatsApp: </span>
                                    <a
                                        href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20we%20would%20love%20to%20plan%20our%20honeymoon%20safari%20with%20you."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-orange-300 hover:underline"
                                    >
                                        +256 750 537 127
                                    </a>
                                </p>
                            </div>

                            <div className="pt-2">
                                <p className="text-sm font-bold tracking-wider uppercase text-white">
                                    EYRE GORILLA ADVENTURES LTD
                                </p>
                                <p className="text-xs text-orange-400 tracking-wide">
                                    Uncovering Hidden Gems.
                                </p>
                            </div>
                        </div>

                        {/* Right: Honeymoon Enquiry Form */}
                        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#eae2d4] shadow-sm p-7 md:p-10">
                            <h3 className="text-2xl font-bold text-gray-900">Let&rsquo;s Start Planning</h3>
                            <p className="text-sm md:text-base text-gray-600 mt-1 mb-6">
                                Share a few details below and our planners will reply within 24 hours with a tailored honeymoon proposal.
                            </p>

                            {submitStatus === 'success' && (
                                <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
                                    <HugeiconsIcon
                                        icon={CheckmarkCircle02Icon}
                                        size={24}
                                        className="text-emerald-600 shrink-0 mt-0.5"
                                    />
                                    <div>
                                        <p className="font-bold text-emerald-900">Honeymoon enquiry sent!</p>
                                        <p className="text-sm text-emerald-800 mt-1">
                                            Thank you! Team Eyre has received your details and will reply within 24 hours.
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

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="destination" className="block text-sm font-semibold text-gray-900 mb-2">
                                            Preferred Destination(s)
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
                                            <option value="Tanzania">Tanzania (Safari &amp; Zanzibar)</option>
                                            <option value="Uganda & Rwanda">Uganda &amp; Rwanda</option>
                                            <option value="Multi-Country East Africa">Multi-Country East Africa</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="accommodation" className="block text-sm font-semibold text-gray-900 mb-2">
                                            Accommodation Category
                                        </label>
                                        <select
                                            id="accommodation"
                                            name="accommodation"
                                            value={formData.accommodation}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                        >
                                            <option value="Luxury Honeymoon Experience">Luxury Honeymoon Experience</option>
                                            <option value="Mid-Range Honeymoon Experience">Mid-Range Honeymoon Experience</option>
                                            <option value="Tailor-Made Mix (Luxury + Mid-Range)">Tailor-Made Mix (Luxury + Mid-Range)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-3 gap-5">
                                    <div>
                                        <label htmlFor="travelDate" className="block text-sm font-semibold text-gray-900 mb-2">
                                            Intended Travel Dates
                                        </label>
                                        <input
                                            id="travelDate"
                                            name="travelDate"
                                            type="text"
                                            value={formData.travelDate}
                                            onChange={handleChange}
                                            placeholder="e.g. Aug 2026"
                                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="days" className="block text-sm font-semibold text-gray-900 mb-2">
                                            Number of Days
                                        </label>
                                        <input
                                            id="days"
                                            name="days"
                                            type="text"
                                            value={formData.days}
                                            onChange={handleChange}
                                            placeholder="e.g. 7–10 days"
                                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="budget" className="block text-sm font-semibold text-gray-900 mb-2">
                                            Estimated Budget
                                        </label>
                                        <input
                                            id="budget"
                                            name="budget"
                                            type="text"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            placeholder="e.g. $5,000 – $8,000"
                                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                                        Favourite Activities &amp; Special Requests <span className="text-orange-500">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your dream honeymoon — gorilla trekking, private dinners, sundowners, Zanzibar beach days, or any special surprises..."
                                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>

                                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-1 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                                    >
                                        {isSubmitting ? 'Sending Enquiry...' : 'Start Planning Our Honeymoon'}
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
                </div>
            </section>
        </main>
    );
};

export default Honeymoons;
