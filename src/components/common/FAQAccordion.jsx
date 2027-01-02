import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Link2, Check, ArrowRight } from 'lucide-react';
import aeoFaqs from '../../data/aeoFaqs';

// Backward-compatible named export used across existing pages
export const faqs = aeoFaqs;

const FAQAccordion = ({ items = aeoFaqs, defaultOpenFirst = false, showCategoryBadge = false }) => {
    const [copiedId, setCopiedId] = useState(null);

    const handleCopyLink = (id, e) => {
        e.preventDefault();
        e.stopPropagation();
        if (typeof window !== 'undefined' && navigator?.clipboard) {
            const url = `${window.location.origin}/faq#${id}`;
            navigator.clipboard.writeText(url).catch(() => {});
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 1800);
        }
    };

    if (!items.length) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12 text-center bg-[#F7F9F7] border border-[#E2E8E2] rounded-2xl">
                <p className="text-base font-bold text-[#111812]">No matching questions found.</p>
                <p className="text-sm text-[#4A5568] mt-1">Try a different keyword or select &quot;All&quot; categories.</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4">
            {/* Native <details>/<summary> ensures 100% of answers stay in prerendered HTML & work without JS */}
            <div className="divide-y divide-[#E2E8E2] border-t border-b border-[#E2E8E2]">
                {items.map((faq, index) => (
                    <details
                        key={faq.id || index}
                        id={faq.id}
                        open={defaultOpenFirst && index === 0}
                        className="group py-5 scroll-mt-28 open:bg-[#F9FBF9]/70 open:px-4 open:-mx-4 open:rounded-xl transition-colors"
                    >
                        <summary className="list-none cursor-pointer w-full flex justify-between items-start gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B8036] rounded-lg">
                            <div className="space-y-1.5">
                                {showCategoryBadge && faq.category && (
                                    <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#1B8036] bg-[#EFF8F1] border border-[#1B8036]/20 px-2 py-0.5 rounded-md">
                                        {faq.category}
                                    </span>
                                )}
                                <h3 className="text-base md:text-lg font-bold text-[#111812] transition-colors duration-200 group-hover:text-[#1B8036] leading-snug">
                                    {faq.question}
                                </h3>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 mt-1">
                                {faq.id && (
                                    <button
                                        type="button"
                                        onClick={(e) => handleCopyLink(faq.id, e)}
                                        aria-label={`Copy direct link to: ${faq.question}`}
                                        title="Copy link to this answer"
                                        className="p-1.5 rounded-lg text-gray-400 hover:text-[#1B8036] hover:bg-[#EFF8F1] transition-colors"
                                    >
                                        {copiedId === faq.id ? <Check size={15} className="text-[#1B8036]" /> : <Link2 size={15} />}
                                    </button>
                                )}
                                <ChevronDown
                                    size={20}
                                    className="text-[#1B8036] transition-transform duration-300 group-open:rotate-180"
                                    aria-hidden="true"
                                />
                            </div>
                        </summary>

                        <div className="pt-3 pr-2 sm:pr-8 space-y-3">
                            <p className="text-sm md:text-base text-[#2D3748] leading-relaxed font-medium">
                                {faq.answer}
                            </p>

                            {Array.isArray(faq.links) && faq.links.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-1">
                                    {faq.links.map((link) =>
                                        link.external ? (
                                            <a
                                                key={link.to}
                                                href={link.to}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[#1B8036] bg-[#EFF8F1] hover:bg-[#1B8036] hover:text-white border border-[#1B8036]/25 px-3 py-1.5 rounded-lg transition-colors"
                                            >
                                                {link.label} <ArrowRight size={12} />
                                            </a>
                                        ) : (
                                            <Link
                                                key={link.to}
                                                to={link.to}
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[#1B8036] bg-[#EFF8F1] hover:bg-[#1B8036] hover:text-white border border-[#1B8036]/25 px-3 py-1.5 rounded-lg transition-colors"
                                            >
                                                {link.label} <ArrowRight size={12} />
                                            </Link>
                                        )
                                    )}
                                </div>
                            )}
                        </div>
                    </details>
                ))}
            </div>
        </div>
    );
};

export default FAQAccordion;
