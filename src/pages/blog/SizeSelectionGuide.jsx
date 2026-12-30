import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import { Home, ArrowRight, FileText, Ruler } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOInquiryForm from '../../components/common/SEOInquiryForm';

const SizeSelectionGuide = () => {
    const pageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "TechArticle",
                "@id": "https://www.flortekfrpcover.com/blog/frp-manhole-cover-size-selection-guide#article",
                "headline": "FRP Manhole Cover Size Selection Guide (Outer Frame vs Clear Opening)",
                "description": "Practical sizing guide explaining outer frame vs clear opening dimensions in inches and millimetres for square, rectangular, round, recessed, and gulley FRP covers.",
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
                "mainEntityOfPage": "https://www.flortekfrpcover.com/blog/frp-manhole-cover-size-selection-guide"
            }
        ]
    };

    const commonMappings = [
        { series: "Light / Medium Square", outer: "18\" × 18\" (450 × 450 mm)", inner: "15\" × 15\" (380 × 380 mm)", weight: "6.8 kg", rating: "2.5T / 5.0T" },
        { series: "Light / Medium Square", outer: "24\" × 24\" (600 × 600 mm)", inner: "20\" × 20\" (500 × 500 mm)", weight: "13.5 kg", rating: "2.5T / 5.0T" },
        { series: "Light / Medium Rect", outer: "24\" × 36\" (600 × 900 mm)", inner: "20\" × 32\" (500 × 800 mm)", weight: "21.0 kg", rating: "2.5T / 5.0T" },
        { series: "Light / Medium Round", outer: "24\" Dia (600 mm)", inner: "20\" Dia (500 mm)", weight: "11.0 kg", rating: "2.5T / 5.0T" },
        { series: "Heavy Duty Square", outer: "30\" × 30\" (760 × 760 mm)", inner: "24\" × 24\" (600 × 600 mm)", weight: "56.0 / 65.5 kg", rating: "B125 / C250 / D400" },
        { series: "Heavy Duty Rect", outer: "30\" × 42\" (780 × 1080 mm)", inner: "24\" × 36\" (600 × 900 mm)", weight: "85.0 / 107.0 kg", rating: "B125 / C250 / D400" },
        { series: "Recessed (35 mm tray)", outer: "24\" × 24\" (600 × 600 mm)", inner: "18\" × 18\" (450 × 450 mm)", weight: "18.0 kg", rating: "2.5T / 5.0T" }
    ];

    return (
        <div className="bg-white min-h-screen pt-24 md:pt-32 pb-20 font-sans text-black">
            <SEO
                title="FRP Manhole Cover Size Selection Guide (Inch & MM) | FLORTEK"
                description="How to measure and select the right FRP manhole cover size. Compare outer frame size vs clear opening in inches and millimetres across square, rectangular, round, and recessed covers."
                keywords="FRP manhole cover size selection guide, clear opening vs outer frame size, 600x600 FRP cover inner size, 450x450 manhole cover dimensions, FRP cover size chart mm"
                schema={pageSchema}
                canonicalUrl="https://www.flortekfrpcover.com/blog/frp-manhole-cover-size-selection-guide"
            />

            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
                <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#333333]/70">
                    <Link to="/" className="hover:text-black flex items-center gap-1 transition-colors">
                        <Home size={12} /> Home
                    </Link>
                    <span>/</span>
                    <Link to="/blog" className="hover:text-black transition-colors">Knowledge Centre</Link>
                    <span>/</span>
                    <span className="text-black">Size Selection Guide</span>
                </nav>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F5F5] border border-[#D9D9D9] text-[#1B8036] text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                        Dimensional Reference • Updated Dec 2026
                    </span>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-black mb-5 uppercase tracking-tight leading-tight">
                        FRP Manhole Cover Size Selection Guide
                    </h1>
                    <p className="text-base md:text-lg text-[#333333] max-w-4xl leading-relaxed">
                        The single most frequent procurement error when ordering FRP manhole covers is confusing <strong>Outer Frame Size</strong> with <strong>Clear Opening (Inner Frame Size)</strong>. This guide explains how to measure chambers correctly on site and lists standard reference mappings from the FLORTEK catalogue.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <article className="lg:col-span-8 space-y-10 text-[#333333] leading-relaxed">
                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight flex items-center gap-2">
                            <Ruler size={24} className="text-[#1B8036]" />
                            1. Outer Frame Size vs Clear Opening
                        </h2>
                        <ul className="space-y-3 pl-5 list-disc">
                            <li><strong>Clear Opening (Inner Frame Size):</strong> The unobstructed hole left open when the cover lid is lifted. This must match or be slightly smaller than the internal masonry/RCC chamber opening so workers or inspection tools can enter safely.</li>
                            <li><strong>Outer Frame Size:</strong> The outside edge-to-edge footprint of the FRP frame, including the concrete-seating flange. This determines the recess pocket cut into surrounding pavement, asphalt, or tiles.</li>
                            <li><strong>Cover Size (Lid Only):</strong> Applies primarily to replacement lids and water gulley covers sold without frames. Always confirm existing frame seating depth and inner lip clearance before ordering cover-only replacements.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            2. Standard Catalogue Size Mappings
                        </h2>
                        <div className="overflow-x-auto border border-[#D9D9D9] rounded-2xl">
                            <table className="w-full text-sm text-left border-collapse">
                                <thead className="bg-[#1B8036] text-white text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="p-3.5">Series</th>
                                        <th className="p-3.5">Outer Frame</th>
                                        <th className="p-3.5">Clear Opening</th>
                                        <th className="p-3.5">Weight</th>
                                        <th className="p-3.5">Load Rating</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {commonMappings.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-gray-50">
                                            <td className="p-3.5 font-semibold text-black whitespace-nowrap">{row.series}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.outer}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.inner}</td>
                                            <td className="p-3.5 whitespace-nowrap">{row.weight}</td>
                                            <td className="p-3.5 font-semibold whitespace-nowrap">{row.rating}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-gray-500">
                            Values sourced directly from FLORTEK&apos;s published specification dataset (<code>src/data/dimensions.js</code>) and combined 4-page PDF size chart.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            3. Choosing Between Square, Rectangular, and Round
                        </h2>
                        <ul className="space-y-3 pl-5 list-disc">
                            <li><strong>Square Covers:</strong> Common for domestic inspection chambers, telecom pull boxes, and recessed paver/tile installations where alignment with surrounding floor grid lines matters.</li>
                            <li><strong>Rectangular Covers:</strong> Suited for cable trenches, long drainage channels, and valve chambers where equipment length exceeds width.</li>
                            <li><strong>Round Covers:</strong> Widely preferred on roads because a circular lid cannot physically drop into its own circular opening during maintenance handling.</li>
                            <li><strong>Recessed Covers (35 mm / 65 mm):</strong> Used in lobbies, courtyards, and paved walkways where tiles or paver blocks are inlaid into the top tray to blend with the floor finish.</li>
                        </ul>
                    </section>

                    <section className="border-t border-gray-200 pt-8 flex flex-wrap gap-3">
                        <Link to="/sizes" className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B8036] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#146028] transition-colors">
                            Open Interactive Size Chart <ArrowRight size={14} />
                        </Link>
                        <a href="/pdfs/flortek-complete-size-chart.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-[#F5F5F5] border border-[#D9D9D9] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-gray-200 transition-colors">
                            <FileText size={14} /> Download 4-Page PDF Chart
                        </a>
                        <Link to="/products" className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#333333] transition-colors">
                            Filter Products by Size <ArrowRight size={14} />
                        </Link>
                    </section>
                </article>

                <aside className="lg:col-span-4 space-y-6">
                    <div className="sticky top-28 space-y-6">
                        <SEOInquiryForm />
                        <div className="bg-[#F5F5F5] border border-[#D9D9D9] rounded-2xl p-6 space-y-3">
                            <h3 className="text-sm font-black uppercase tracking-wider text-black">Related Technical Guides</h3>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/blog/b125-vs-c250-vs-d400-load-classes" className="text-[#1B8036] font-bold hover:underline">B125 vs C250 vs D400 Load Classes</Link></li>
                                <li><Link to="/blog/how-to-choose-right-frp-manhole-cover" className="text-[#1B8036] font-bold hover:underline">How to Choose the Right FRP Cover</Link></li>
                                <li><Link to="/blog/frp-vs-rcc-manhole-covers" className="text-[#1B8036] font-bold hover:underline">FRP vs RCC Manhole Covers</Link></li>
                            </ul>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default SizeSelectionGuide;
