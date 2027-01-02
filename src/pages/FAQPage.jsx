import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import FAQAccordion from '../components/common/FAQAccordion';
import aeoFaqs, { FAQ_CATEGORIES } from '../data/aeoFaqs';
import { HelpCircle, Search, X, MessageSquare, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const FAQPage = () => {
    const { openModal } = useModal();
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    // Dynamic counts per category
    const categoryCounts = useMemo(() => {
        const counts = { All: aeoFaqs.length };
        for (const faq of aeoFaqs) {
            counts[faq.category] = (counts[faq.category] || 0) + 1;
        }
        return counts;
    }, []);

    // Filter questions by category and search query
    const filteredFaqs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return aeoFaqs.filter((faq) => {
            const matchCat = activeCategory === 'All' || faq.category === activeCategory;
            if (!matchCat) return false;
            if (!q) return true;
            return (
                faq.question.toLowerCase().includes(q) ||
                faq.answer.toLowerCase().includes(q) ||
                faq.category.toLowerCase().includes(q)
            );
        });
    }, [activeCategory, searchQuery]);

    // Note: FAQPage structured data accurately mirrors visible Q&A content on this page.
    // Per Google policy, FAQ rich results are generally restricted to government/healthcare
    // sites, so FAQPage markup does not guarantee Google FAQ rich results for manufacturers.
    const faqSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "FAQPage",
                "@id": "https://www.flortekfrpcover.com/faq#faqpage",
                "mainEntity": aeoFaqs.map((faq) => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": faq.answer
                    }
                }))
            }
        ]
    };

    return (
        <div className="bg-white min-h-screen pt-24 md:pt-32 pb-20 font-sans">
            <SEO
                title="FRP Manhole Cover FAQ: Load Classes, Sizes & Orders | FLORTEK"
                description="Direct answers to common questions about FRP manhole covers, B125/C250/D400 load classes, clear opening sizing, installation, maintenance, bulk quotes, and exports."
                keywords="FRP Cover FAQ, Composite Cover Questions, B125 C250 D400 FAQ, FRP Cover Size Measurement, Custom Manhole Covers Gujarat, Flortek FAQ"
                schema={faqSchema}
                canonicalUrl="https://www.flortekfrpcover.com/faq"
            />

            {/* Header Section */}
            <div className="max-w-5xl mx-auto px-4 md:px-8 mb-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF8F1] border border-[#1B8036]/25 text-[#1B8036] text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                        Answer Centre • {aeoFaqs.length} Verified Questions
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111812] mb-4 tracking-tight flex items-center justify-center gap-3">
                        <HelpCircle className="text-[#1B8036] shrink-0" size={34} />
                        Frequently Asked Questions
                    </h1>
                    <p className="text-base md:text-lg text-[#3A473C] max-w-2xl mx-auto leading-relaxed">
                        Direct, engineering-focused answers on FRP manhole covers, standard sizes, load classifications, installation, maintenance, bulk quotations, and export enquiries.
                    </p>
                    <div className="h-1 w-20 bg-[#FFC700] mx-auto mt-6 rounded-full" />
                </motion.div>
            </div>

            {/* Search & Category Filter Bar */}
            <div className="max-w-4xl mx-auto px-4 mb-8 space-y-4">
                <div className="relative">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search questions (e.g. B125, recessed, 600x600, export, warranty)..."
                        aria-label="Search frequently asked questions"
                        className="w-full pl-11 pr-10 py-3 rounded-xl border border-[#D9D9D9] bg-[#F9FBF9] text-sm font-medium text-[#111812] focus:outline-none focus:ring-2 focus:ring-[#1B8036] focus:bg-white transition-all"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear search"
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-black"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
                    {FAQ_CATEGORIES.map((cat) => {
                        const active = activeCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveCategory(cat)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                                    active
                                        ? 'bg-[#1B8036] text-white border-[#1B8036] shadow-xs'
                                        : 'bg-white text-[#2D3748] border-[#D9D9D9] hover:border-[#1B8036] hover:text-[#1B8036]'
                                }`}
                            >
                                <span>{cat}</span>
                                <span
                                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${
                                        active ? 'bg-white/20 text-white' : 'bg-[#F0F4F0] text-[#4A5568]'
                                    }`}
                                >
                                    {categoryCounts[cat] || 0}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-[#4A5568] pt-1">
                    <span>
                        Showing <strong className="text-[#111812]">{filteredFaqs.length}</strong> of {aeoFaqs.length} questions
                    </span>
                    {(activeCategory !== 'All' || searchQuery) && (
                        <button
                            type="button"
                            onClick={() => {
                                setActiveCategory('All');
                                setSearchQuery('');
                            }}
                            className="text-[#1B8036] hover:underline font-bold"
                        >
                            Clear filters
                        </button>
                    )}
                </div>
            </div>

            {/* Always-in-DOM Accessible Accordion */}
            <FAQAccordion items={filteredFaqs} defaultOpenFirst={activeCategory === 'All' && !searchQuery} showCategoryBadge={activeCategory === 'All'} />

            {/* Bottom CTA Strip */}
            <div className="max-w-4xl mx-auto px-4 mt-14">
                <div className="bg-[#F7F9F7] border border-[#E2E8E2] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <h2 className="text-lg font-black text-[#111812]">Still need a technical or quotation answer?</h2>
                        <p className="text-sm text-[#4A5568] mt-1">
                            Share your opening size, shape, and traffic requirement with our Rajkot engineering &amp; sales team.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5 shrink-0">
                        <button
                            type="button"
                            onClick={() => openModal({ product: 'General Technical / FAQ Enquiry' })}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B8036] hover:bg-[#146028] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                            <MessageSquare size={15} /> Get Quote
                        </button>
                        <a
                            href="/pdfs/flortek-complete-size-chart.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-[#D9D9D9] text-[#111812] text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                            <FileText size={15} /> Size Chart PDF
                        </a>
                        <Link
                            to="/sizes"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFC700] hover:bg-[#e5b300] text-black text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                            Sizes <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQPage;
