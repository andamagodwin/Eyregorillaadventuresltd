import { Link } from 'react-router-dom';

interface CountryColumn { id: string; name: string; base: string; }
interface ComparisonRow { question: string; cells: [string, string, string, string]; }

const countries: CountryColumn[] = [
    { id: 'uganda', name: 'Uganda', base: 'Entebbe base, with Arusha' },
    { id: 'rwanda', name: 'Rwanda', base: 'Entebbe base, with Arusha' },
    { id: 'kenya', name: 'Kenya', base: 'Entebbe and Arusha bases' },
    { id: 'tanzania', name: 'Tanzania', base: 'Arusha base, with Entebbe' },
];

const rowsA: ComparisonRow[] = [
    { question: 'Best for', cells: [
        'Primates with depth: gorillas, chimpanzees and the Nile in one country, at an unhurried pace.',
        'The gorilla hour inside a short, composed week; the easiest access from a capital city.',
        'Private conservancies, walking, night drives and the widest choice of safari styles.',
        'Scale and seasonal theatre: the Serengeti, the crater and the migration read by month.',
    ]},
    { question: 'Gorillas', cells: [
        'Yes. Bwindi and Mgahinga, permits through the Uganda Wildlife Authority; habituation mornings available.',
        "Yes. Volcanoes National Park, permits through the Rwanda Development Board; the region's highest permit price.",
        'No. Combine with Uganda or Rwanda by air.',
        'No. Chimpanzees at Mahale and Gombe; combine with Uganda or Rwanda for gorillas.',
    ]},
    { question: 'Signature wildlife', cells: [
        "Mountain gorillas, chimpanzees, tree-climbing lion at Ishasha, shoebill, the Nile's hippo and elephant.",
        'Mountain gorillas, golden monkeys, thirteen primate species in Nyungwe, restored Big Five at Akagera.',
        'Big cats in the Mara, the tuskers of Amboseli, rhino in Laikipia, the northern species of Samburu.',
        "The migration herds, resident cats of the Serengeti, the crater's density, Tarangire's elephants.",
    ]},
    { question: 'When to travel, plainly', cells: [
        'Year-round. June to September and December to February are drier in the forests; April, May and November are quieter.',
        'Year-round. Rain changes the trail, not the encounter; June to September and December to February are driest.',
        'July to October for the migration; January to March for quiet plains and resident cats; April to May is green and quiet.',
        'June to October for the classic frame; February for calving on the southern plains; November and April to May are green.',
    ]},
];

const rowsB1: ComparisonRow[] = [
    { question: 'Typical journey length', cells: [
        'Nine to twelve nights for the full country; four nights for Bwindi alone from Kigali.',
        'Four to seven nights; ten for all four landscapes.',
        'Seven to ten nights across two or three regions by scheduled flight.',
        'Eight to ten nights on the northern circuit; nine for the south; four more for Zanzibar.',
    ]},
    { question: 'How it moves', cells: [
        'Private road with one closing flight from Kihihi; flights to Kidepo and Murchison where the route asks.',
        'Private road; the volcanoes are under three hours from Kigali. Helicopter by request.',
        'Scheduled bush flights between regions; private vehicles in each.',
        'Private road on the northern circuit with a bush flight home; flights only in the south and west.',
    ]},
];

const rowsB2: ComparisonRow[] = [
    { question: 'Combines well with', cells: [
        'Rwanda (across the border by road), Kenya and Tanzania by air, the Seychelles by direct flight.',
        'Uganda (the twin forests), Tanzania by direct flight to Kilimanjaro, Kenya by air.',
        'Tanzania (one migration ecosystem), Uganda by direct flight from the Mara, the Seychelles by direct flight.',
        'Zanzibar by direct flight from the Serengeti, Kenya across the border, Rwanda and Uganda by air.',
    ]},
    { question: 'Entry, in brief', cells: [
        'Single-entry e-visa, or the East African Tourist Visa with Kenya and Rwanda. Confirmed at booking.',
        'Visa on arrival for most passports, or the East African Tourist Visa with Kenya and Uganda. Confirmed at booking.',
        'Electronic travel authorisation (eTA) before travel, or the East African Tourist Visa. Confirmed at booking.',
        'E-visa before travel; the East African Tourist Visa does not cover Tanzania. Inbound insurance from 1 Oct 2026 (mainland) and already in Zanzibar; one policy by first port of entry.',
    ]},
];

const allRows = [...rowsA, ...rowsB1, ...rowsB2];

const CountryComparison = () => (
<section id="country-comparison" className="relative bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20 z-10 border-t border-gray-100">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-10">
<span className="text-orange-500 font-bold text-sm md:text-base uppercase font-['Campuni']">Uganda · Rwanda · Kenya · Tanzania</span>
<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 max-w-3xl mx-auto">Which country answers the reason for travelling?</h2>
<p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">All four do safari differently. Compare side by side, then tell us what you want.</p>
</div>
<div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
<div className="overflow-x-auto">
<table className="w-full min-w-[960px] border-collapse text-left bg-white">
<thead><tr className="bg-gray-900 text-white">
<th className="w-[160px] p-5 text-xs font-bold uppercase tracking-wider text-gray-300">Question</th>
{countries.map((c) => (
<th key={c.id} className="p-5 min-w-[220px]"><Link to={`/destinations/${c.id}`} className="block group"><span className="block text-xl font-bold group-hover:text-orange-400">{c.name}</span><span className="block text-xs text-gray-400 mt-1">{c.base}</span></Link></th>
))}
</tr></thead>
<tbody>
{allRows.map((row, ri) => (
<tr key={row.question} className={ri % 2 ? 'bg-zinc-50' : 'bg-white'}>
<th className="p-5 text-sm font-bold text-gray-900 border-t border-gray-100 w-[160px] align-top">{row.question}</th>
{row.cells.map((cell, ci) => (<td key={ci} className="p-5 text-sm text-gray-600 border-t border-gray-100 align-top leading-relaxed">{cell}</td>))}
</tr>
))}
</tbody>
</table>
</div>
</div>
<p className="text-xs text-gray-500 mt-4 text-center md:hidden">Swipe sideways to compare all four.</p>
<p className="text-sm text-gray-500 mt-6 text-center">Permits, visas and insurance rules change. We confirm at booking.</p>
<div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
<a href="#contact" className="px-8 py-3 rounded-full bg-orange-500 text-white font-semibold text-sm uppercase text-center hover:bg-orange-600">Ask us which fits</a>
<Link to="/estimate" className="px-8 py-3 rounded-full border-2 border-gray-900 font-semibold text-sm uppercase text-center hover:bg-gray-900 hover:text-white">Estimate cost</Link>
</div>
</div>
</section>
);

export default CountryComparison;

