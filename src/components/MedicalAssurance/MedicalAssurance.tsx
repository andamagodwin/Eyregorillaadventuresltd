import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle02Icon, InformationCircleIcon, WhatsappIcon } from '@hugeicons/core-free-icons';

const eligibleCircumstances = [
    {
        title: 'Serious Illness',
        description: 'A medical condition that makes the traveller medically unfit to undertake the planned safari.',
    },
    {
        title: 'Serious Injury',
        description: 'An injury that prevents the traveller from safely participating in or undertaking the journey.',
    },
    {
        title: 'Pregnancy-related Medical Complications',
        description: 'Medical complications that make travelling unsafe, as confirmed by a qualified medical practitioner.',
    },
];

const importantConditions = [
    'Refund requests must be submitted to Eyre Gorilla Adventures Ltd as soon as possible.',
    'All requests are subject to verification and review.',
    'Refunds are assessed against payments received and any applicable non-refundable costs already committed to permits, accommodation, transport or other third-party services.',
    'Any approved refund will be communicated directly to the traveller.',
];

// __BODY__

const MedicalAssurance = () => {
    const scrollToContact = () => {
        const el = document.getElementById('contact');
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
    };
    return (
        <section id="medical-assurance" className="relative bg-zinc-50 py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100">
            <div className="max-w-3xl mx-auto">
                <div className="rounded-2xl bg-orange-50 border border-orange-100 p-8 md:p-10">
                    <span className="text-orange-600 font-bold text-sm uppercase font-['Campuni']">Medical Cancellation &amp; Refund Policy</span>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-3">Medical Cancellation &amp; Refund Policy</h2>
                    <p className="text-gray-700 mt-4 leading-relaxed">At Eyre Gorilla Adventures Ltd, we understand that unexpected medical circumstances can sometimes affect travel plans. Our refund policy provides consideration for cancellations arising from genuine and serious medical situations.</p>
                    <h3 className="text-lg font-bold text-gray-900 mt-8">Medical circumstances eligible for refund consideration include:</h3>
                    <ul className="mt-4 space-y-4">
                        {eligibleCircumstances.map((item) => (
                            <li key={item.title} className="flex items-start gap-3">
                                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={22} strokeWidth={1.5} className="text-gray-700 shrink-0 mt-0.5" />
                                <p className="text-gray-700 leading-relaxed"><span className="font-bold text-gray-900">{item.title}</span>: {item.description}</p>
                            </li>
                        ))}
                    </ul>
                    <h3 className="text-lg font-bold text-gray-900 mt-8">Required Documentation</h3>
                    <p className="text-gray-700 mt-3 leading-relaxed">To request a medical refund, the traveller must provide an official medical certificate or supporting documentation from a qualified medical practitioner confirming the medical circumstances preventing travel.</p>
                    <h3 className="text-lg font-bold text-gray-900 mt-8">Important Conditions</h3>
                    <ul className="mt-4 space-y-3">
                        {importantConditions.map((c) => (
                            <li key={c.slice(0, 32)} className="flex items-start gap-3">
                                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} strokeWidth={1.5} className="text-gray-700 shrink-0 mt-0.5" />
                                <p className="text-gray-700 leading-relaxed">{c}</p>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 rounded-xl bg-white/80 border border-orange-200 p-5 flex items-start gap-3">
                        <HugeiconsIcon icon={InformationCircleIcon} size={22} className="text-orange-600 shrink-0 mt-0.5" />
                        <p className="text-gray-700 text-[15px] leading-relaxed"><span className="font-bold text-gray-900">Please Note:</span> Medical reasons are the only grounds under which refunds may be considered under this policy. All other cancellations are subject to the applicable booking terms and conditions.</p>
                    </div>
                    <p className="text-gray-700 mt-6 leading-relaxed">For assistance with a cancellation or refund request, please contact our team directly.</p>
                    <p className="text-gray-900 font-bold mt-4">Eyre Gorilla Adventures Ltd – Uncovering Hidden Gems.</p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <button type="button" onClick={scrollToContact} className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase text-sm transition-colors">Contact our team</button>
                        <a href="https://wa.me/256750537127?text=Hello%20Eyre%20Gorilla%20Adventures%2C%20I%20need%20help%20with%20a%20medical%20cancellation%20or%20refund%20request." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-[#25D366] hover:bg-[#1eb85a] text-white font-semibold uppercase text-sm transition-colors">
                            <HugeiconsIcon icon={WhatsappIcon} size={18} />
                            WhatsApp us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MedicalAssurance;
