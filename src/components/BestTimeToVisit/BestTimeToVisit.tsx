import { Link } from 'react-router-dom';
import { ugandaMonths, ratingConfig, type Rating } from '../../data/whenToVisit';

const BestTimeToVisit = () => {
    return (
        <section className="relative bg-[#f5f0e8] py-14 md:py-20 px-6 md:px-12 lg:px-20 z-10 border-t border-[#e8e0d0]">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-12 md:mb-14">
                    <span className="text-orange-500 font-bold text-sm md:text-base uppercase mb-4 inline-block font-['Campuni']">
                        Plan Your Visit
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                        When to Visit Uganda &ndash; Month-by-Month Guide
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
                        Uganda is a year-round travel destination, offering extraordinary experiences in every season. Click any month below to explore recommended parks, wildlife highlights and travel tips.
                    </p>

                    {/* Legend */}
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {(Object.keys(ratingConfig) as Rating[]).map((r) => (
                            <span
                                key={r}
                                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold ${ratingConfig[r].badge}`}
                            >
                                <span className={`w-2 h-2 rounded-full ${ratingConfig[r].dot}`} />
                                {r}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Month Grid — each card links directly to that month on /best-time-to-visit */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {ugandaMonths.map((m) => {
                        const cfg = ratingConfig[m.rating];
                        return (
                            <Link
                                key={m.id}
                                to={`/best-time-to-visit#${m.id}`}
                                className="group bg-white rounded-2xl p-5 border border-[#e8e0d0] hover:border-orange-400 hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col gap-3"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors font-['Campuni']">
                                        {m.name}
                                    </h3>
                                    <span className="text-xs text-gray-400 group-hover:text-orange-500 transition-colors">
                                        &rarr;
                                    </span>
                                </div>
                                <span className={`self-start text-xs font-bold px-3 py-1 rounded-full ${cfg.badge}`}>
                                    {m.rating}
                                </span>
                                <p className="text-sm text-gray-500 leading-snug">
                                    <span className="font-semibold text-gray-700">{m.rainfall}</span>
                                    {': '}
                                    {m.note}
                                </p>
                            </Link>
                        );
                    })}
                </div>

                {/* Peak season note + Read Full Guide CTA */}
                <div className="mt-12 text-center space-y-6">
                    <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
                        Peak dry seasons are <span className="font-semibold text-gray-900">June to September</span> and <span className="font-semibold text-gray-900">December to February</span>, while <span className="font-semibold text-gray-900">March to May</span> and <span className="font-semibold text-gray-900">October to November</span> bring lush greenery and prime birdwatching.
                    </p>
                    <div>
                        <Link
                            to="/best-time-to-visit"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold uppercase tracking-wider text-sm transition-colors duration-300"
                        >
                            Read Full Month-by-Month Guide
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BestTimeToVisit;
