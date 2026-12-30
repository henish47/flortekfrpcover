import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import { Home, ArrowRight, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOInquiryForm from '../../components/common/SEOInquiryForm';

const FRPvsRCCCovers = () => {
    const pageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TechArticle",
                "@id": "https://www.flortekfrpcover.com/blog/frp-vs-rcc-manhole-covers#article",
                "headline": "FRP vs RCC Manhole Covers: Objective Engineering Comparison",
                "description": "Balanced comparison of Fiber Reinforced Polymer (FRP) and Reinforced Cement Concrete (RCC) manhole covers covering weight, corrosion, impact resistance, cost, and where each material fits best.",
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
                "mainEntityOfPage": "https://www.flortekfrpcover.com/blog/frp-vs-rcc-manhole-covers"
            }
        ]
    };

    const rows = [
        { factor: "Handling Weight", frp: "Significantly lighter for equivalent load class; smaller sizes (e.g., 18\"×18\" 2.5T at 6.8 kg) can be lifted by one person.", rcc: "Heavy and dense; larger sizes often require lifting hooks or multiple workers." },
        { factor: "Edge Chipping & Spalling", frp: "No cement matrix to spall; resists repeated lifting and drop impacts at edges.", rcc: "Concrete edges can chip during repeated opening, exposing internal rebar." },
        { factor: "Corrosion in Sewer Gases", frp: "Resin-glass composite does not rust from H2S, moisture, or mild saline drainage.", rcc: "Concrete is durable initially, but exposed steel reinforcement corrodes once moisture/acid penetrates cracks." },
        { factor: "Upfront Purchase Cost", frp: "Generally higher unit price than basic local precast RCC slabs.", rcc: "Lowest initial material cost, widely manufactured locally." },
        { factor: "Scrap / Theft Value", frp: "Zero resale scrap value.", rcc: "Low scrap value, though heavy steel-rimmed frames may still experience edge damage." },
        { factor: "Electrical Conductivity", frp: "Non-conductive, suitable around cable ducts and substations.", rcc: "Reinforcing steel is conductive once exposed; concrete retains moisture." },
        { factor: "Heat & Fire Considerations", frp: "Polymer matrix requires proper fire-retardant resin formulation for high-heat zones.", rcc: "Non-combustible mineral material suited for very high ambient heat." }
    ];

    return (
        <div className="bg-white min-h-screen pt-24 md:pt-32 pb-20 font-sans text-black">
            <SEO
                title="FRP vs RCC Manhole Covers: Balanced Technical Comparison | FLORTEK"
                description="Objective comparison of FRP composite vs RCC concrete manhole covers across weight, durability, corrosion resistance, upfront cost, and ideal applications."
                keywords="FRP vs RCC manhole covers, composite vs concrete manhole cover, FRP cover advantages and limitations, RCC vs GRP chamber cover India"
                schema={pageSchema}
                canonicalUrl="https://www.flortekfrpcover.com/blog/frp-vs-rcc-manhole-covers"
            />

            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
                <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#333333]/70">
                    <Link to="/" className="hover:text-black flex items-center gap-1 transition-colors">
                        <Home size={12} /> Home
                    </Link>
                    <span>/</span>
                    <Link to="/blog" className="hover:text-black transition-colors">Knowledge Centre</Link>
                    <span>/</span>
                    <span className="text-black">FRP vs RCC</span>
                </nav>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F5F5] border border-[#D9D9D9] text-[#1B8036] text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                        Material Comparison • Updated Dec 2026
                    </span>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-black mb-5 uppercase tracking-tight leading-tight">
                        FRP vs RCC Manhole Covers
                    </h1>
                    <p className="text-base md:text-lg text-[#333333] max-w-4xl leading-relaxed">
                        Both Fiber Reinforced Polymer (FRP) and Reinforced Cement Concrete (RCC) manhole covers are widely used in Indian residential, municipal, and industrial drainage projects. Neither material is universally superior in every scenario—this balanced comparison helps engineers choose the right fit based on handling, environment, lifespan, and budget.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <article className="lg:col-span-8 space-y-10 text-[#333333] leading-relaxed">
                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            1. Direct Material Comparison
                        </h2>
                        <div className="overflow-x-auto border border-[#D9D9D9] rounded-2xl">
                            <table className="w-full text-sm text-left border-collapse">
                                <thead className="bg-[#1B8036] text-white text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="p-3.5">Factor</th>
                                        <th className="p-3.5">FRP Composite</th>
                                        <th className="p-3.5">RCC Concrete</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {rows.map((row) => (
                                        <tr key={row.factor} className="hover:bg-gray-50 align-top">
                                            <td className="p-3.5 font-bold text-black whitespace-nowrap">{row.factor}</td>
                                            <td className="p-3.5">{row.frp}</td>
                                            <td className="p-3.5">{row.rcc}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            2. When FRP Is Typically the Better Fit
                        </h2>
                        <ul className="space-y-2.5 pl-5 list-disc">
                            <li>Chambers opened frequently for maintenance, inspection, or desilting where heavy lifting slows crews down.</li>
                            <li>Corrosive wastewater, coastal humidity, or chemical drainage environments where exposed rebar rusts prematurely.</li>
                            <li>Electrical cable trenches, substations, and telecom pull pits requiring non-conductive covers.</li>
                            <li>Finished residential courtyards or commercial lobbies using recessed tile-inlay covers.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            3. When RCC May Still Be Practical
                        </h2>
                        <ul className="space-y-2.5 pl-5 list-disc">
                            <li>Low-budget, rarely opened rural or temporary site chambers where upfront cost is the dominant constraint.</li>
                            <li>High-ambient-heat or open-flame areas where a non-combustible mineral slab is required.</li>
                            <li>Non-standard one-off custom slab spans fabricated directly on site with structural concrete pours.</li>
                        </ul>
                    </section>

                    <section className="border-t border-gray-200 pt-8 flex flex-wrap gap-3">
                        <Link to="/blog/frp-vs-cast-iron-manhole-covers-comparison" className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B8036] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#146028] transition-colors">
                            Read FRP vs Cast Iron <ArrowRight size={14} />
                        </Link>
                        <Link to="/sizes" className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#333333] transition-colors">
                            Compare Sizes & Weights <ArrowRight size={14} />
                        </Link>
                        <a href="/pdfs/flortek-complete-size-chart.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-[#F5F5F5] border border-[#D9D9D9] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors">
                            <FileText size={14} /> Complete Size Chart PDF
                        </a>
                    </section>
                </article>

                <aside className="lg:col-span-4 space-y-6">
                    <div className="sticky top-28 space-y-6">
                        <SEOInquiryForm />
                        <div className="bg-[#F5F5F5] border border-[#D9D9D9] rounded-2xl p-6 space-y-3">
                            <h3 className="text-sm font-black uppercase tracking-wider text-black">Related Technical Guides</h3>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/blog/b125-vs-c250-vs-d400-load-classes" className="text-[#1B8036] font-bold hover:underline">B125 vs C250 vs D400 Load Classes</Link></li>
                                <li><Link to="/blog/frp-manhole-cover-size-selection-guide" className="text-[#1B8036] font-bold hover:underline">FRP Manhole Cover Size Selection Guide</Link></li>
                                <li><Link to="/blog/how-to-choose-right-frp-manhole-cover" className="text-[#1B8036] font-bold hover:underline">How to Choose the Right FRP Cover</Link></li>
                            </ul>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default FRPvsRCCCovers;
