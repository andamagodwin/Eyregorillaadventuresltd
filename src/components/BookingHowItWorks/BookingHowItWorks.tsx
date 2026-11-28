import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { Message01Icon, Route01Icon, Ticket01Icon, BanknoteIcon, Car03Icon, Tick02Icon } from '@hugeicons/core-free-icons';

const heroImage = 'https://res.cloudinary.com/ddfpgrpdj/image/upload/f_auto,q_auto/v1779293956/eyre_gorilla/images/tour-car.jpg';

const steps = [
    { icon: Message01Icon, title: 'Tell us about your trip', time: 'Takes 2 minutes', body: 'Send dates, group size and what you want to see — gorillas, wildlife, birds, culture, or a mix. Use the contact form, a safari booking form, the price estimator, WhatsApp or email. No payment at this stage.', points: ['Dates or month, even if flexible', 'How many travellers, including children', 'Must-sees and pace: relaxed or full'] },
    { icon: Route01Icon, title: 'We shape your route and quote', time: 'Reply within 24 hours', body: 'A real planner replies — usually Evans or a senior guide — with a day-by-day route, lodge options in your tier, and an exact price. We check gorilla and chimpanzee permit availability for your dates before you commit.', points: ['Day-by-day itinerary with lodges', 'Exact price, not a from-price', 'Permit availability confirmed'] },
    { icon: Tick02Icon, title: 'You refine it with us', time: '1–2 rounds is normal', body: 'Add a night, swap a lodge, slow a long drive, combine Uganda with Rwanda or add Zanzibar. We adjust the route and price until it feels right. Ask anything — fitness for trekking, roads, visas, what is included.', points: ['Change days, lodges or pace', 'Compare Budget, Mid-range and Luxury', 'Ask about visas, flights and fitness'] },
    { icon: BanknoteIcon, title: 'Confirm with a deposit', time: 'Permits go first', body: 'When you are happy, you confirm with a deposit and we immediately secure your gorilla permits and lodges in your names. You get written confirmation with what is booked, what is paid, and when the balance is due.', points: ['Permits secured in your names first', 'Lodges and vehicle reserved', 'Written confirmation of everything'] },
    { icon: Ticket01Icon, title: 'We prepare your safari', time: 'Before you fly', body: 'We send a briefing pack: meeting point at Entebbe or Kigali, your guide and vehicle, packing list, trekking guidance, and who to call day or night. Tell us flight times and we track delays.', points: ['Guide name and meeting plan', 'Packing and trekking briefing', '24/7 contact while you travel'] },
    { icon: Car03Icon, title: 'You travel — we stay with you', time: 'Door to door', body: 'We meet you on arrival. Your driver-guide and 4x4 stay with you for the whole trip, permits and park fees handled. If something changes — weather, a delayed flight, a closed trail — we rearrange on the ground.', points: ['Meet at the airport, stay to the end', 'All park logistics handled', 'We adapt if plans shift'] },
];

const faqs = [
    { q: 'Do I pay anything to enquire?', a: 'No. Enquiries, itinerary design and quotes are free. You only pay a deposit when you confirm a trip you are happy with.' },
    { q: 'When should I book gorilla permits?', a: 'As early as you can — permits are capped per day and peak months go months ahead. Tell us your dates and we check what is open before you pay anything.' },
    { q: 'What does the deposit cover?', a: 'Your deposit secures gorilla and chimpanzee permits in your names plus lodge reservations and your vehicle. The balance is due before travel, on a date we agree in writing.' },
    { q: 'Can I change my dates later?', a: 'Usually yes, subject to permit and lodge availability. Permits have official rescheduling rules, so tell us early and we will handle it with the wildlife authority.' },
    { q: 'How do I pay?', a: 'By bank transfer or mobile money — details are in your written confirmation. Send the receipt on WhatsApp or email so we can match it the same day.' },
];

const BookingHowItWorks = () => {
    const [open, setOpen] = useState<number | null>(0);
    useEffect(() => { window.scrollTo(0, 0); }, []);
    return (
        <main className="bg-white">
            <section className="relative bg-[#0f0f0f] pt-32 lg:pt-40 pb-14 lg:pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
                <div className="relative w-full max-w-7xl mx-auto">
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-1.5 text-orange-300 font-bold text-xs md:text-sm uppercase tracking-wider font-['Campuni']">How booking works</span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 leading-tight max-w-3xl">From first message to safari, step by step.</h1>
                    <p className="text-lg md:text-xl text-zinc-300 mt-5 max-w-2xl leading-relaxed">No booking engine, no guesswork. You talk to a planner, we check permits, you confirm only when the route and price are right.</p>
                    <div className="flex flex-wrap gap-3 mt-8">
                        <Link to="/estimate" className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase text-sm transition-colors">Estimate cost</Link>
                        <Link to="/#contact" className="px-8 py-3 rounded-full border border-white/30 text-white font-semibold uppercase text-sm hover:bg-white/10 transition-colors">Start an enquiry</Link>
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-5xl mx-auto">
                    <ol className="relative space-y-0">
                        {steps.map((s, i) => (
                            <li key={s.title} className="relative grid md:grid-cols-[auto_1fr] gap-5 md:gap-8 pb-10 last:pb-0">
                                {i < steps.length - 1 && (<span aria-hidden="true" className="absolute left-[27px] top-16 bottom-0 w-px bg-gray-200" />)}
                                <span className="w-14 h-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center shrink-0 relative z-10"><HugeiconsIcon icon={s.icon} size={26} /></span>
                                <div className="rounded-2xl border border-gray-200 p-6 md:p-8 bg-white">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="text-xs font-bold text-gray-400 uppercase">Step {i + 1}</span>
                                        <span className="text-xs font-bold text-orange-600 bg-orange-50 rounded-full px-3 py-1">{s.time}</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900 mt-2">{s.title}</h2>
                                    <p className="text-gray-600 mt-3 leading-relaxed">{s.body}</p>
                                    <ul className="mt-4 space-y-2">
                                        {s.points.map((p) => (<li key={p} className="flex items-start gap-2 text-sm text-gray-700"><span className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5"><HugeiconsIcon icon={Tick02Icon} size={12} /></span>{p}</li>))}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
            <section className="bg-zinc-50 py-12 md:py-16 px-6 md:px-12 lg:px-20 border-t border-gray-100">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <span className="text-orange-500 font-bold text-sm uppercase font-['Campuni']">Fair questions</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">Before you commit</h2>
                    </div>
                    <div className="space-y-3">
                        {faqs.map((f, i) => (
                            <div key={f.q} className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                                <button type="button" onClick={() => setOpen(open === i ? null : i)} className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left">
                                    <span className="font-semibold text-gray-900">{f.q}</span>
                                    <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${open === i ? 'border-orange-500 bg-orange-500 text-white' : 'border-gray-300 text-gray-400'}`}>{open === i ? '–' : '+'}</span>
                                </button>
                                <div className={`overflow-hidden transition-all ${open === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <p className="px-6 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20">
                <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
                    <div className="rounded-2xl bg-[#f5f0e8] border border-[#e8e0d0] p-8">
                        <h3 className="text-lg font-bold text-gray-900">Reply within 24 hours</h3>
                        <p className="text-gray-600 mt-2 text-sm leading-relaxed">A planner answers every enquiry personally — no bots, no ticket queues.</p>
                    </div>
                    <div className="rounded-2xl bg-[#f5f0e8] border border-[#e8e0d0] p-8">
                        <h3 className="text-lg font-bold text-gray-900">Permits before payment</h3>
                        <p className="text-gray-600 mt-2 text-sm leading-relaxed">We confirm gorilla availability for your dates before asking for a deposit.</p>
                    </div>
                    <div className="rounded-2xl bg-[#f5f0e8] border border-[#e8e0d0] p-8">
                        <h3 className="text-lg font-bold text-gray-900">Everything in writing</h3>
                        <p className="text-gray-600 mt-2 text-sm leading-relaxed">Route, lodges, price, deposit and balance dates — confirmed by email.</p>
                    </div>
                </div>
                <div className="max-w-5xl mx-auto mt-10 rounded-2xl overflow-hidden relative min-h-[320px] flex items-end">
                    <img src={heroImage} alt="Safari vehicle on the road in Uganda" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="relative p-8 md:p-12 text-white max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold">Tell us your dates. We do the rest.</h2>
                        <p className="text-zinc-200 mt-3">Start with the estimator or send a message — we reply within 24 hours.</p>
                        <div className="flex flex-wrap gap-3 mt-6">
                            <Link to="/estimate" className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase text-sm transition-colors">Estimate cost</Link>
                            <Link to="/#contact" className="px-8 py-3 rounded-full bg-white/10 border border-white/40 text-white font-semibold uppercase text-sm hover:bg-white/20 transition-colors">Contact us</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default BookingHowItWorks;
