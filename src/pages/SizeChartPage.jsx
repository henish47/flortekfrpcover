import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import Section from '../components/common/Section';
import SEO from '../components/common/SEO';
import SizeChart from '../components/products/SizeChart';
import ProductSelector from '../components/products/ProductSelector';
import { Link } from 'react-router-dom';
import { Ruler, ArrowRight } from 'lucide-react';

const SizeChartPage = () => {
    return (
        <div className="pt-0 bg-[#F7F9F7] min-h-screen font-sans">
            <SEO
                title="Standard Sizes, Weights & Dimensions | FLORTEK INDUSTRIES PVT. LTD."
                description="View our complete range of standard sizes, load capacity, and weights for FRP/BMC/SMC manhole covers, gully covers, and recessed covers."
                keywords="FRP manhole cover dimensions, composite cover clear opening chart, GRP cover load class specs, 10x10, 12x12, 18x18, 24x24, 24x36, 600x600, 450x450, EN 124 load test sizes, chamber cover weight chart"
            />

            {/* Industrial Header Banner matching UI reference */}
            <div className="relative bg-gradient-to-r from-[#F9FBF9] via-white to-[#EEF3EE] border-b border-[#E2E8E2] overflow-hidden">
                {/* Subtle diagonal textured cover photo on right */}
                <div className="hidden md:block pointer-events-none select-none absolute -right-12 -top-16 -bottom-16 w-[38%] lg:w-[32%] overflow-hidden opacity-90">
                    <img
                        src="/images/FRP-18x18-2.5T-FW.png"
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain rotate-[-14deg] scale-125 translate-x-10 mix-blend-multiply opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/30 to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
                    >
                        <div className="max-w-2xl">
                            <span className="block w-8 h-1 bg-[#FFC700] rounded-full mb-3" />
                            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#111812] tracking-tight leading-tight">
                                Product Sizes &amp; Specifications
                            </h1>
                            <p className="text-sm sm:text-base text-[#3A473C] font-medium mt-2">
                                Find the right FRP cover for your project.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 md:mr-28 lg:mr-48">
                            <a
                                href="/brochure.pdf"
                                download="FLORTEK-Catalogue.pdf"
                                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#1B8036] text-[#111812] hover:text-white border border-[#1B8036]/70 text-xs sm:text-sm font-bold shadow-xs transition-all active:scale-95"
                            >
                                <Download size={16} />
                                Download Catalogue
                            </a>
                            <a
                                href="/pdfs/flortek-complete-size-chart.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EFF8F1] hover:bg-[#1B8036] text-[#1B8036] hover:text-white border border-[#1B8036]/30 text-xs sm:text-sm font-bold transition-all active:scale-95"
                            >
                                <FileText size={15} />
                                Size Chart PDF
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Sizes Explorer */}
            <Section className="py-6 sm:py-10 bg-[#F7F9F7]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SizeChart />

                    {/* Smart Product Selection Helper (AEO Phase 2) */}
                    <ProductSelector />

                    {/* Answer-First Size Measurement Reference */}
                    <section
                        id="how-to-measure"
                        aria-labelledby="measure-heading"
                        className="mt-8 bg-white border border-[#E2E8E2] rounded-2xl p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Ruler size={20} className="text-[#1B8036]" aria-hidden="true" />
                            <h2 id="measure-heading" className="text-xl font-black text-[#111812] tracking-tight">
                                How Do You Measure an FRP Manhole Cover?
                            </h2>
                        </div>
                        <p className="text-sm text-[#2D3748] leading-relaxed mb-5 max-w-4xl">
                            <strong>Direct Answer:</strong> Always measure both the <strong>Clear Opening (Inner Frame Size)</strong> inside the chamber wall and the <strong>Outer Frame Size</strong> sitting in the surrounding pavement. Order replacement <em>cover-only</em> lids only after confirming existing frame depth and inner seating lip clearance.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="bg-[#F9FBF9] border border-[#E2E8E2] rounded-xl p-4">
                                <h3 className="font-bold text-[#111812] mb-1">1. Clear Opening (Inner)</h3>
                                <p className="text-[#4A5568] leading-relaxed">
                                    Unobstructed access hole left when the lid is removed. Must fit inside your masonry or RCC chamber for safe entry.
                                </p>
                            </div>
                            <div className="bg-[#F9FBF9] border border-[#E2E8E2] rounded-xl p-4">
                                <h3 className="font-bold text-[#111812] mb-1">2. Outer Frame Footprint</h3>
                                <p className="text-[#4A5568] leading-relaxed">
                                    Outside edge-to-edge width and length including the seating flange. Determines the pavement pocket cutout size.
                                </p>
                            </div>
                            <div className="bg-[#F9FBF9] border border-[#E2E8E2] rounded-xl p-4">
                                <h3 className="font-bold text-[#111812] mb-1">3. Diagram Scale Note</h3>
                                <p className="text-[#4A5568] leading-relaxed">
                                    Technical Top View diagrams above are <strong>schematic and not to scale</strong>. Always verify final site pockets against numeric inch/mm dimensions.
                                </p>
                            </div>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-4 text-xs font-bold">
                            <Link to="/blog/frp-manhole-cover-size-selection-guide" className="inline-flex items-center gap-1 text-[#1B8036] hover:underline">
                                Read Full Size Selection Guide <ArrowRight size={13} />
                            </Link>
                            <Link to="/faq#size-measurement" className="inline-flex items-center gap-1 text-[#1B8036] hover:underline">
                                Measurement FAQ <ArrowRight size={13} />
                            </Link>
                            <Link to="/blog/b125-vs-c250-vs-d400-load-classes" className="inline-flex items-center gap-1 text-[#1B8036] hover:underline">
                                B125 vs C250 vs D400 Load Guide <ArrowRight size={13} />
                            </Link>
                        </div>
                    </section>
                </div>
            </Section>
        </div>
    );
};

export default SizeChartPage;
