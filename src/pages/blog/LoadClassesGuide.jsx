import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import { Home, ArrowRight, FileText, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOInquiryForm from '../../components/common/SEOInquiryForm';

const LoadClassesGuide = () => {
    const pageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TechArticle",
                "@id": "https://www.flortekfrpcover.com/blog/b125-vs-c250-vs-d400-load-classes#article",
                "headline": "B125 vs C250 vs D400 FRP Manhole Cover Load Classes Explained",
                "description": "Engineering guide comparing EN 124 load classes B125 (12.5T), C250 (25T), and D400 (40T) for FRP manhole covers, including verified FLORTEK size, weight, and application references.",
                "datePublished": "2026-12-30",
                "dateModified": "2026-12-30",
                "author": {
                    "@type": "Organization",
                    "name": "FLORTEK INDUSTRIES PVT. LTD."
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "FLORTEK INDUSTRIES PVT. LTD.",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://www.flortekfrpcover.com/flortek_logo_2.webp"
                    }
                },
                "mainEntityOfPage": "https://www.flortekfrpcover.com/blog/b125-vs-c250-vs-d400-load-classes"
            }
        ]
    };

    const classComparison = [
        {
            loadClass: "B125",
            testLoad: "125 kN (~12.5 Tonnes)",
            typicalArea: "Footways, pedestrian zones, comparable areas, car parks and car parking decks.",
            exampleOuter: "30\" × 30\" (760 × 760 mm)",
            exampleInner: "24\" × 24\" (600 × 600 mm)",
            exampleWeight: "56.0 kg"
        },
        {
            loadClass: "C250",
            testLoad: "250 kN (~25 Tonnes)",
            typicalArea: "Gully tops installed in kerbside channels of roads (extending max 0.5 m into carriageway and 0.2 m into footway).",
            exampleOuter: "30\" × 30\" (760 × 760 mm)",
            exampleInner: "24\" × 24\" (600 × 600 mm)",
            exampleWeight: "56.0 kg"
        },
        {
            loadClass: "D400",
            testLoad: "400 kN (~40 Tonnes)",
            typicalArea: "Carriageways of roads (including pedestrian streets), hard shoulders and parking areas for all types of road vehicles.",
            exampleOuter: "30\" × 30\" (760 × 760 mm)",
            exampleInner: "24\" × 24\" (600 × 600 mm)",
            exampleWeight: "65.5 kg"
        }
    ];

    const flortekHeavySpecs = [
        { size: "17\" × 17\" (430 × 430 mm)", clear: "12\" × 12\" (300 × 300 mm)", bcWt: "18.0 kg", d400Wt: "20.0 kg" },
        { size: "24\" × 24\" (600 × 600 mm)", clear: "18\" × 18\" (450 × 450 mm)", bcWt: "32.0 kg", d400Wt: "38.0 kg" },
        { size: "30\" × 30\" (760 × 760 mm)", clear: "24\" × 24\" (600 × 600 mm)", bcWt: "56.0 kg", d400Wt: "65.5 kg" },
        { size: "36\" × 36\" (915 × 915 mm)", clear: "30\" × 30\" (750 × 750 mm)", bcWt: "78.0 kg", d400Wt: "97.5 kg" },
        { size: "44\" × 44\" (1110 × 1110 mm)", clear: "36\" × 36\" (900 × 900 mm)", bcWt: "145.0 kg (C250)", d400Wt: "157.0 kg" }
    ];

    return (
        <div className="bg-white min-h-screen pt-24 md:pt-32 pb-20 font-sans text-black">
            <SEO
                title="B125 vs C250 vs D400 FRP Manhole Cover Load Classes | FLORTEK"
                description="Technical comparison of B125 (12.5T), C250 (25T), and D400 (40T) FRP manhole cover load classes, typical installation zones, weights, and selection criteria."
                keywords="B125 vs C250 vs D400, FRP manhole cover load classes, EN 124 composite cover load rating, 40 ton FRP cover, 25 ton FRP cover, 12.5 ton FRP cover"
                schema={pageSchema}
                canonicalUrl="https://www.flortekfrpcover.com/blog/b125-vs-c250-vs-d400-load-classes"
            />

            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
                <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#333333]/70">
                    <Link to="/" className="hover:text-black flex items-center gap-1 transition-colors">
                        <Home size={12} /> Home
                    </Link>
                    <span>/</span>
                    <Link to="/blog" className="hover:text-black transition-colors">Knowledge Centre</Link>
                    <span>/</span>
                    <span className="text-black">B125 vs C250 vs D400</span>
                </nav>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F5F5] border border-[#D9D9D9] text-[#1B8036] text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                        Load Classification Guide • Updated Dec 2026
                    </span>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-black mb-5 uppercase tracking-tight leading-tight">
                        B125 vs C250 vs D400 Load Classes Explained
                    </h1>
                    <p className="text-base md:text-lg text-[#333333] max-w-4xl leading-relaxed">
                        Selecting the correct load class for a Fiber Reinforced Polymer (FRP) manhole cover protects both the drainage chamber and the vehicles crossing it. This engineering reference defines B125, C250, and D400 ratings, compares real dimensional weights from the FLORTEK catalogue, and explains why load capacity alone should never replace proper installation or independent test verification.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <article className="lg:col-span-8 space-y-10 text-[#333333] leading-relaxed">
                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            1. Direct Definitions of Each Load Class
                        </h2>
                        <p>
                            Under the European <strong>EN 124</strong> classification framework for gully tops and manhole tops, load classes are expressed as a letter (installation group) followed by the static test load in kilonewtons (kN):
                        </p>
                        <ul className="space-y-3 pl-5 list-disc">
                            <li><strong>B125 (125 kN, approximately 12.5 tonnes):</strong> Designed for footways, pedestrian areas, car parks, and multi-storey car parking decks where passenger vehicles drive at low speeds.</li>
                            <li><strong>C250 (250 kN, approximately 25 tonnes):</strong> Intended for kerbside channels of roads, extending up to 0.5 metres into the carriageway and 0.2 metres into the footway, as well as light commercial yards.</li>
                            <li><strong>D400 (400 kN, approximately 40 tonnes):</strong> Rated for active road carriageways, hard shoulders, logistics lanes, and parking areas accessible to all types of road vehicles, including loaded commercial trucks.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            2. Side-by-Side Comparison Table
                        </h2>
                        <div className="overflow-x-auto border border-[#D9D9D9] rounded-2xl">
                            <table className="w-full text-sm text-left border-collapse">
                                <thead className="bg-[#1B8036] text-white text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="p-3.5">Load Class</th>
                                        <th className="p-3.5">Test Load</th>
                                        <th className="p-3.5">Typical Installation Zone</th>
                                        <th className="p-3.5">Example Outer Frame</th>
                                        <th className="p-3.5">Example Weight*</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {classComparison.map((row) => (
                                        <tr key={row.loadClass} className="hover:bg-gray-50">
                                            <td className="p-3.5 font-black text-black whitespace-nowrap">{row.loadClass}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.testLoad}</td>
                                            <td className="p-3.5">{row.typicalArea}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.exampleOuter}</td>
                                            <td className="p-3.5 font-semibold whitespace-nowrap">{row.exampleWeight}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-gray-500">
                            *Reference weights shown are for FLORTEK 24" × 24" (600 × 600 mm) clear-opening square covers from the published FLORTEK size catalogue.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            3. FLORTEK Heavy-Duty Square Reference Weights
                        </h2>
                        <p>
                            Increasing the load rating from B125/C250 to D400 requires thicker composite cross-sections and higher reinforcement content, which directly increases cover and frame mass.
                        </p>
                        <div className="overflow-x-auto border border-[#D9D9D9] rounded-2xl">
                            <table className="w-full text-sm text-left border-collapse">
                                <thead className="bg-black text-white text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="p-3.5">Outer Frame Size</th>
                                        <th className="p-3.5">Clear Opening</th>
                                        <th className="p-3.5">B125 / C250 Weight</th>
                                        <th className="p-3.5">D400 Weight</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {flortekHeavySpecs.map((row) => (
                                        <tr key={row.size} className="hover:bg-gray-50">
                                            <td className="p-3.5 font-bold text-black whitespace-nowrap">{row.size}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.clear}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.bcWt}</td>
                                            <td className="p-3.5 font-semibold whitespace-nowrap">{row.d400Wt}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="bg-[#FFFBEB] border border-[#FFC700]/60 rounded-2xl p-6 space-y-3">
                        <div className="flex items-center gap-2 text-black font-black uppercase text-sm">
                            <AlertTriangle size={18} className="text-[#B45309]" />
                            Important Engineering Note on Compliance
                        </div>
                        <p className="text-sm text-[#333333]">
                            A rated tonnage alone (such as "25T" or "40T") does not automatically verify full compliance with EN 124 or IS 1726. Buyers working on municipal or institutional tenders should request batch-specific third-party static load test reports matching the exact frame and cover size being procured.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            4. Practical Selection Checklist
                        </h2>
                        <ul className="space-y-2.5">
                            {[
                                "Choose B125 when traffic is limited to pedestrians, bicycles, or slow-moving passenger cars in parking decks.",
                                "Choose C250 for road kerb channels, apartment society driveways with occasional light delivery vans, and petrol pump aprons.",
                                "Choose D400 for active highways, industrial truck bays, warehouses, and any lane carrying loaded multi-axle vehicles.",
                                "Always size the cover by Clear Opening (Inner Frame Size), not outer frame size.",
                                "Bed the frame evenly on properly cured concrete (see our installation guide) so wheel loads transfer into the chamber wall rather than flexing the unsupported frame lip."
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <CheckCircle2 size={18} className="text-[#1B8036] shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="border-t border-gray-200 pt-8 flex flex-wrap gap-3">
                        <Link to="/sizes" className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B8036] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#146028] transition-colors">
                            Explore All Sizes <ArrowRight size={14} />
                        </Link>
                        <Link to="/products" className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#333333] transition-colors">
                            Browse 88 Products <ArrowRight size={14} />
                        </Link>
                        <a href="/pdfs/flortek-complete-size-chart.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-[#F5F5F5] border border-[#D9D9D9] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors">
                            <FileText size={14} /> Complete Size Chart PDF
                        </a>
                        <Link to="/installation" className="inline-flex items-center gap-2 px-5 py-3 bg-[#F5F5F5] border border-[#D9D9D9] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors">
                            Installation Guide <ArrowRight size={14} />
                        </Link>
                    </section>
                </article>

                <aside className="lg:col-span-4 space-y-6">
                    <div className="sticky top-28 space-y-6">
                        <SEOInquiryForm />
                        <div className="bg-[#F5F5F5] border border-[#D9D9D9] rounded-2xl p-6 space-y-3">
                            <h3 className="text-sm font-black uppercase tracking-wider text-black">Related Technical Guides</h3>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/blog/frp-manhole-cover-size-selection-guide" className="text-[#1B8036] font-bold hover:underline">FRP Manhole Cover Size Selection Guide</Link></li>
                                <li><Link to="/blog/frp-vs-rcc-manhole-covers" className="text-[#1B8036] font-bold hover:underline">FRP vs RCC Manhole Covers</Link></li>
                                <li><Link to="/blog/frp-vs-cast-iron-manhole-covers-comparison" className="text-[#1B8036] font-bold hover:underline">FRP vs Cast Iron Covers</Link></li>
                            </ul>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default LoadClassesGuide;
