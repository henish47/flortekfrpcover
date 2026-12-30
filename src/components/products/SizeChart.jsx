import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ExternalLink, Download } from 'lucide-react';
import {
    lightDutySquare,
    lightDutyRect,
    lightDutyRound,
    heavyDutySquareChart,
    heavyDutyRectChart,
    heavyDutyRoundChart,
    recessedCovers,
    gulleyCovers,
    mouldedGratingsSpecs,
    mouldedGratingCloseRibDimensionsMm
} from '../../data/dimensions';

const ProductPreviewCard = ({ categoryData }) => {
    return (
        <div className="bg-white rounded-3xl border border-[#D9D9D9] p-6 hover:shadow-lg transition-all duration-500 flex flex-col items-center text-center group lg:sticky lg:top-28 w-full">
            <span className="text-[9px] font-black uppercase tracking-[0.15em] text-[#333333]/60 mb-4 block self-start">
                Reference Design
            </span>

            {/* Image Container */}
            <div className="w-full aspect-square bg-[#F5F5F5] rounded-2xl p-4 flex items-center justify-center mb-6 overflow-hidden border border-[#D9D9D9]/30 relative group-hover:bg-[#F2F2F2] transition-colors duration-500">
                <img
                    src={categoryData.image}
                    alt={categoryData.title}
                    title={categoryData.title}
                    loading="lazy"
                    decoding="async"
                    className="max-w-[90%] max-h-[90%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <h4 className="text-sm font-black uppercase text-black mb-2 tracking-tight">
                {categoryData.title}
            </h4>
            <p className="text-xs text-[#333333] leading-relaxed font-medium mb-6">
                {categoryData.desc}
            </p>

            <Link
                to="/products"
                className="w-full h-11 bg-[#1B8036] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#333333] transition-colors flex items-center justify-center gap-1.5 shadow-sm outline-none active:scale-95"
            >
                View Gallery
            </Link>
        </div>
    );
};

const SIZE_CHART_PDFS = {
    light: { url: '/pdfs/flortek-light-medium-duty-sizes.pdf', fileName: 'flortek-light-medium-duty-sizes.pdf' },
    heavy: { url: '/pdfs/flortek-heavy-duty-sizes.pdf', fileName: 'flortek-heavy-duty-sizes.pdf' },
    recessed: { url: '/pdfs/flortek-recessed-cover-sizes.pdf', fileName: 'flortek-recessed-cover-sizes.pdf' },
    gulley: { url: '/pdfs/flortek-water-gulley-sizes.pdf', fileName: 'flortek-water-gulley-sizes.pdf' },
    gratings: { url: '/pdfs/flortek-moulded-gratings-sizes.pdf', fileName: 'flortek-moulded-gratings-sizes.pdf' }
};

const SizeChart = () => {
    const [activeTab, setActiveTab] = useState('light');
    const [subTab, setSubTab] = useState('square'); // 'square', 'rect', 'round'
    const [gulleySubTab, setGulleySubTab] = useState('Pedestrian / Light Duty'); // 'Pedestrian / Light Duty', '2.5 T', '5.0 T', 'B125'

    const getCurrentTableMeta = () => {
        const shapeLabel = subTab === 'square' ? 'Square' : subTab === 'rect' ? 'Rectangle' : 'Round';
        const pdf = SIZE_CHART_PDFS[activeTab] || SIZE_CHART_PDFS.light;
        if (activeTab === 'light') {
            return { title: `Light & Medium Duty (2.5T & 5.0T)`, subtitle: 'Square, Rectangle & Round Series • All MM & INCH Sizes', countLabel: '31 Sizes PDF', pdf };
        }
        if (activeTab === 'heavy') {
            return { title: `Heavy Duty ${shapeLabel} Series`, subtitle: 'Class B125 / C250 / D400 • Frame, Height (H) & Cover Size', countLabel: 'Complete Heavy Duty PDF', pdf };
        }
        if (activeTab === 'recessed') {
            return { title: 'Recessed Manhole Covers', subtitle: '2.5T & 5.0T • Depths 35 MM & 65 MM', countLabel: '7 Sizes PDF', pdf };
        }
        if (activeTab === 'gulley') {
            return { title: 'Water Gulley Covers', subtitle: 'Pedestrian, 2.5T, 5.0T & Class B125 (12.5T)', countLabel: 'All Duty Sizes PDF', pdf };
        }
        return { title: 'FRP / GRP Moulded Gratings', subtitle: 'Panel Size: 1220 X 3660 MM • 31 Close Rib Sizes', countLabel: 'Gratings Specs PDF', pdf };
    };

    const formatSize = (str) => {
        if (!str) return '';
        return str.replace(/\s*x\s*/gi, ' X ');
    };

    const getCategoryImage = () => {
        if (activeTab === 'light') {
            if (subTab === 'square') {
                return {
                    image: "/images/FRP-12x12-2.5T-FW.png",
                    title: "Light Duty Square Cover",
                    desc: "Perfect for pedestrian walkways, residential zones, and light vehicular areas."
                };
            } else if (subTab === 'rect') {
                return {
                    image: "/images/FRP-18x24-2.5T-FW.png",
                    title: "Light Duty Rectangle Cover",
                    desc: "Ideal for domestic utility chambers, water meters, and surface cable ducts."
                };
            } else {
                return {
                    image: "/images/FRP 600 BS EN_124_B125.png",
                    title: "Light Duty Round Cover",
                    desc: "Sleek circular design for residential sewage systems and inspection chambers."
                };
            }
        } else if (activeTab === 'heavy') {
            if (subTab === 'square') {
                return {
                    image: "/images/FRP 600x600 BS En 124_D400 GRAY.png",
                    title: "Heavy Duty Square Cover",
                    desc: "Class B125 / C250 / D400 capacity for highways, main roads, and high-frequency heavy traffic."
                };
            } else if (subTab === 'rect') {
                return {
                    image: "/images/450 X 600_124B125.PNG",
                    title: "Heavy Duty Rectangle Cover",
                    desc: "High-strength rectangular profile engineered for heavy-duty traffic carriage ways."
                };
            } else {
                return {
                    image: "/images/circular/Round 24 5T.jpg.jpeg",
                    title: "Heavy Duty Round Cover",
                    desc: "Heavy-duty circular design for traffic highways and municipal roads."
                };
            }
        } else if (activeTab === 'recessed') {
            return {
                image: "/images/recessed/RECESS COVER _ 450X450_2.5T_GRAY.jpg",
                title: "Recessed Manhole Cover",
                desc: "Designed to receive tiles, concrete, or pavers, keeping inspection points hidden."
            };
        } else {
            return {
                image: "/images/GULLY  COVER - 18X18-GRAY.png",
                title: "Water Gulley Grating",
                desc: "Slotted drainage design optimized for surface stormwater collection."
            };
        }
    };

    const mainTabs = [
        { id: 'light', label: 'Light & Medium Duty' },
        { id: 'heavy', label: 'Heavy Duty Range' },
        { id: 'recessed', label: 'Recessed Covers' },
        { id: 'gulley', label: 'Water Gulley Covers' },
        { id: 'gratings', label: 'Moulded Gratings' },
    ];

    const shapeTabs = [
        { id: 'square', label: 'Square Shape' },
        { id: 'rect', label: 'Rectangle Shape' },
        { id: 'round', label: 'Round Shape' },
    ];

    const TableWrapper = ({ children }) => {
        const meta = getCurrentTableMeta();
        return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-4">
                <div className="lg:col-span-8 space-y-3">
                    {/* Mobile PDF Viewer Card (Opens crisp branded PDF) */}
                    <div className="md:hidden bg-white rounded-3xl border border-[#D9D9D9] p-5 shadow-sm text-center space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#1B8036]/10 text-[#1B8036] flex items-center justify-center mx-auto">
                            <FileText size={22} />
                        </div>
                        <div className="space-y-1">
                            <span className="inline-block text-[10px] font-black uppercase tracking-widest text-[#1B8036] bg-[#1B8036]/10 px-2.5 py-0.5 rounded-full">
                                {meta.countLabel}
                            </span>
                            <h4 className="text-base font-black uppercase text-black tracking-tight">
                                {meta.title}
                            </h4>
                            <p className="text-xs text-[#333333]/80 font-medium leading-relaxed">
                                {meta.subtitle}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 gap-2.5">
                            <a
                                href={meta.pdf.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full h-12 bg-[#1B8036] hover:bg-[#145C27] text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
                            >
                                <ExternalLink size={15} />
                                Open Size Chart PDF
                            </a>
                            <a
                                href={meta.pdf.url}
                                download={meta.pdf.fileName}
                                className="w-full h-11 bg-[#F5F5F5] hover:bg-[#e9e9e9] text-black border border-[#D9D9D9] rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all"
                            >
                                <Download size={14} />
                                Download PDF
                            </a>
                        </div>
                    </div>

                    {/* Desktop Quick PDF Action Bar */}
                    <div className="hidden md:flex items-center justify-between gap-3 bg-white border border-[#D9D9D9]/80 rounded-2xl px-4 py-2.5">
                        <span className="text-xs font-bold text-[#333333] flex items-center gap-2">
                            <FileText size={14} className="text-[#1B8036]" />
                            Need this table as a printable sheet?
                        </span>
                        <div className="flex items-center gap-2">
                            <a
                                href={meta.pdf.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3.5 py-1.5 rounded-lg bg-[#1B8036] hover:bg-[#145C27] text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                            >
                                <ExternalLink size={12} />
                                Open PDF
                            </a>
                            <a
                                href={meta.pdf.url}
                                download={meta.pdf.fileName}
                                className="px-3.5 py-1.5 rounded-lg bg-[#F5F5F5] hover:bg-[#e5e5e5] text-black border border-[#D9D9D9] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                            >
                                <Download size={12} />
                                Download
                            </a>
                        </div>
                    </div>

                    {/* Desktop Inline Table (Also kept in DOM for SEO) */}
                    <div className="hidden md:block rounded-3xl overflow-hidden border border-[#D9D9D9] shadow-sm bg-white">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                {children}
                            </table>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-4 w-full">
                    <ProductPreviewCard categoryData={getCategoryImage()} />
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-10">
            {/* Main Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-white rounded-2xl max-w-4xl mx-auto border border-[#D9D9D9]">
                {mainTabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => {
                            setActiveTab(tab.id);
                            // Reset subtabs
                            if (tab.id === 'light') setSubTab('square');
                            if (tab.id === 'heavy') setSubTab('square');
                            if (tab.id === 'gulley') setGulleySubTab('Pedestrian / Light Duty');
                        }}
                        className={`px-5 py-3 rounded-xl text-xs md:text-sm font-bold transition-all flex-grow text-center ${activeTab === tab.id
                            ? 'bg-[#1B8036] text-white shadow-sm'
                            : 'text-[#333333] hover:text-black hover:bg-[#F5F5F5]'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                >
                    {/* Tab 1: Light & Medium Duty (2.5 T & 5.0 T) */}
                    {activeTab === 'light' && (
                        <div className="space-y-6">
                            {/* Shape Selector Sub-Tabs */}
                            <div className="flex justify-center gap-2 max-w-md mx-auto p-1 bg-[#F5F5F5] rounded-xl border border-[#D9D9D9]/60">
                                {shapeTabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setSubTab(tab.id)}
                                        className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all flex-1 text-center ${subTab === tab.id
                                            ? 'bg-white text-black shadow-sm'
                                            : 'text-[#333333]/70 hover:text-black'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            <div className="text-center md:text-left md:flex md:justify-between md:items-end">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#333333]/60">Manhole Covers</span>
                                    <h3 className="text-2xl font-black uppercase text-black">
                                        {subTab === 'square' ? 'Square' : subTab === 'rect' ? 'Rectangle' : 'Round'} Series (2.5T & 5.0T)
                                    </h3>
                                </div>
                                <p className="text-xs text-[#333333]/80 font-bold uppercase mt-2 md:mt-0 bg-[#F5F5F5] px-3 py-1 rounded-lg border border-[#D9D9D9]/50 w-fit mx-auto md:mx-0">
                                    Load Class: Light Duty / Medium Duty
                                </p>
                            </div>

                            <TableWrapper>
                                <thead>
                                    {/* Desktop Headers */}
                                    <tr className="hidden md:table-row bg-[#1B8036] text-white text-[11px] md:text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 px-4 text-center border-r border-white/10" colSpan={2}>Frame Outer Size</th>
                                        <th className="py-4 px-4 text-center" colSpan={2}>Frame Inner Size</th>
                                    </tr>
                                    <tr className="hidden md:table-row bg-[#1B8036] text-white text-[10px] md:text-xs font-bold uppercase border-t border-white/10">
                                        <th className="py-2 px-3 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-3 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-3 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-3 text-center">MM</th>
                                    </tr>
                                    {/* Mobile Headers */}
                                    <tr className="md:hidden bg-[#1B8036] text-white text-[10px] font-bold uppercase tracking-wider">
                                        <th className="py-3 px-2 text-center border-r border-white/10">Outer Size</th>
                                        <th className="py-3 px-2 text-center">Inner Size</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#D9D9D9]/50 text-xs md:text-sm font-semibold">
                                    {(subTab === 'square' ? lightDutySquare : subTab === 'rect' ? lightDutyRect : lightDutyRound).map((item, i) => (
                                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]/30 hover:bg-[#F5F5F5]/60 transition-colors"}>
                                            {/* Desktop dimension columns */}
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.outerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.outerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.innerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-black font-bold">{formatSize(item.innerMm)}</td>

                                            {/* Mobile combined Outer Size */}
                                            <td className="md:hidden py-3 px-2 text-center border-r border-[#D9D9D9]/40 text-black">
                                                <span className="block text-xs font-bold text-black">{formatSize(item.outerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.outerInch)}</span>
                                            </td>
                                            {/* Mobile combined Inner Size */}
                                            <td className="md:hidden py-3 px-2 text-center text-black">
                                                <span className="block text-xs font-bold text-[#333333]">{formatSize(item.innerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.innerInch)}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </TableWrapper>
                        </div>
                    )}

                    {/* Tab 2: Heavy Duty (B125 / C250 / D400) */}
                    {activeTab === 'heavy' && (
                        <div className="space-y-6">
                            {/* Class Sub-tabs */}
                            <div className="flex justify-center max-w-lg mx-auto">
                                <button
                                    className="px-5 py-2.5 rounded-xl text-xs font-bold border bg-[#1B8036] text-white border-black shadow-sm cursor-default"
                                    onClick={(e) => e.preventDefault()}
                                >
                                    Class B125, C250 & D400 (12.5 T, 25 T & 40 T)
                                </button>
                            </div>

                            {/* Shape Selector Sub-Tabs */}
                            <div className="flex justify-center gap-2 max-w-md mx-auto p-1 bg-[#F5F5F5] rounded-xl border border-[#D9D9D9]/60">
                                {shapeTabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setSubTab(tab.id)}
                                        className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all flex-1 text-center ${subTab === tab.id
                                            ? 'bg-white text-black shadow-sm'
                                            : 'text-[#333333]/70 hover:text-black'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            <div className="text-center md:text-left md:flex md:justify-between md:items-end">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#333333]/60">Heavy Duty Range</span>
                                    <h3 className="text-2xl font-black uppercase text-black">
                                        {subTab === 'square' ? 'Square' : subTab === 'rect' ? 'Rectangle' : 'Round'} Series (Heavy Duty)
                                    </h3>
                                </div>
                                <p className="text-xs text-[#333333]/80 font-bold uppercase mt-2 md:mt-0 bg-[#F5F5F5] px-3 py-1 rounded-lg border border-[#D9D9D9]/50 w-fit mx-auto md:mx-0">
                                    Load Class: B125 / C250 / D400
                                </p>
                            </div>

                            <TableWrapper>
                                <thead>
                                    {/* Desktop Headers */}
                                    <tr className="hidden md:table-row bg-[#1B8036] text-white text-[11px] md:text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 px-3 text-center border-r border-white/10" colSpan={2}>Frame Outer Size (F)</th>
                                        <th className="py-4 px-3 text-center border-r border-white/10" colSpan={2}>Frame Opening (O)</th>
                                        <th className="py-4 px-3 text-center border-r border-white/10" rowSpan={2}>Frame Height (H)</th>
                                        <th className="py-4 px-3 text-center border-r border-white/10" rowSpan={2}>Cover Size (A x B x T)</th>
                                        <th className="py-4 px-3 text-center" rowSpan={2}>Capacity</th>
                                    </tr>
                                    <tr className="hidden md:table-row bg-[#1B8036] text-white text-[10px] md:text-xs font-bold uppercase border-t border-white/10">
                                        <th className="py-2 px-2 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">MM</th>
                                    </tr>
                                    {/* Mobile Headers */}
                                    <tr className="md:hidden bg-[#1B8036] text-white text-[10px] font-bold uppercase tracking-wider">
                                        <th className="py-3 px-1.5 text-center border-r border-white/10">Outer (F)</th>
                                        <th className="py-3 px-1.5 text-center border-r border-white/10">Opening (O)</th>
                                        <th className="py-3 px-1.5 text-center border-r border-white/10">H / Cover (mm)</th>
                                        <th className="py-3 px-1.5 text-center">Class</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#D9D9D9]/50 text-xs font-semibold">
                                    {(subTab === 'square' ? heavyDutySquareChart : subTab === 'rect' ? heavyDutyRectChart : heavyDutyRoundChart).map((item, i) => (
                                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]/30 hover:bg-[#F5F5F5]/60 transition-colors"}>
                                            {/* Desktop columns */}
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.outerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.outerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.innerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.innerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-[#333333] border-r border-[#D9D9D9]/40">{item.frameHeightMm} mm</td>
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-black font-bold border-r border-[#D9D9D9]/40 whitespace-nowrap">{formatSize(item.coverSizeMm)} mm</td>
                                            <td className="hidden md:table-cell py-3 px-2.5 text-center text-black font-bold whitespace-nowrap">{item.rating}</td>

                                            {/* Mobile combined Outer Size */}
                                            <td className="md:hidden py-3 px-1.5 text-center border-r border-[#D9D9D9]/40 text-black">
                                                <span className="block text-[11px] font-bold text-black">{formatSize(item.outerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.outerInch)}</span>
                                            </td>
                                            {/* Mobile combined Inner Size */}
                                            <td className="md:hidden py-3 px-1.5 text-center border-r border-[#D9D9D9]/40 text-black">
                                                <span className="block text-[11px] font-bold text-[#333333]">{formatSize(item.innerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.innerInch)}</span>
                                            </td>
                                            {/* Mobile Height & Cover */}
                                            <td className="md:hidden py-3 px-1.5 text-center border-r border-[#D9D9D9]/40 text-black">
                                                <span className="block text-[10px] font-bold text-black">H: {item.frameHeightMm} mm</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.coverSizeMm)}</span>
                                            </td>
                                            <td className="md:hidden py-3 px-1.5 text-center text-[10px] font-bold text-[#333333]">{item.rating}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </TableWrapper>
                            <p className="text-[11px] text-[#333333]/80 font-medium text-center md:text-left">
                                * T = cover thickness (for round covers, Cover Size indicates diameter X thickness). Frame height (H) and Cover Size (A X B X T) are for reference — confirm with Flortek before ordering.
                            </p>
                        </div>
                    )}

                    {/* Tab 3: Recessed Covers (35 MM & 65 MM) */}
                    {activeTab === 'recessed' && (
                        <div className="space-y-6">
                            <div className="text-center md:text-left md:flex md:justify-between md:items-end">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#333333]/60">Recessed Covers</span>
                                    <h3 className="text-2xl font-black uppercase text-black">Recessed Manhole Covers (2.5 T & 5.0 T)</h3>
                                </div>
                                <p className="text-xs text-[#333333]/80 font-bold uppercase mt-2 md:mt-0 bg-[#F5F5F5] px-3 py-1 rounded-lg border border-[#D9D9D9]/50 w-fit mx-auto md:mx-0">
                                    Depths: 35 MM & 65 MM
                                </p>
                            </div>

                            <TableWrapper>
                                <thead>
                                    {/* Desktop Headers */}
                                    <tr className="hidden md:table-row bg-[#1B8036] text-white text-[11px] md:text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 px-4 text-center border-r border-white/10" rowSpan={2}>Depth</th>
                                        <th className="py-4 px-4 text-center border-r border-white/10" colSpan={2}>Frame Outer Size</th>
                                        <th className="py-4 px-4 text-center" colSpan={2}>Frame Inner Opening</th>
                                    </tr>
                                    <tr className="hidden md:table-row bg-[#1B8036] text-white text-[10px] md:text-xs font-bold uppercase border-t border-white/10">
                                        <th className="py-2 px-3 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-3 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-3 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-3 text-center">INCH</th>
                                    </tr>
                                    {/* Mobile Headers */}
                                    <tr className="md:hidden bg-[#1B8036] text-white text-[10px] font-bold uppercase tracking-wider">
                                        <th className="py-3 px-2 text-center border-r border-white/10">Depth</th>
                                        <th className="py-3 px-2 text-center border-r border-white/10">Outer Size</th>
                                        <th className="py-3 px-2 text-center">Inner Opening</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#D9D9D9]/50 text-xs md:text-sm font-semibold">
                                    {recessedCovers.map((item, i) => (
                                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]/30 hover:bg-[#F5F5F5]/60 transition-colors"}>
                                            {/* Shared columns */}
                                            <td className="py-3 px-2 md:px-4 text-center text-black font-bold border-r border-[#D9D9D9]/40">{item.depth}</td>

                                            {/* Desktop dimension columns */}
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.outerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.outerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.innerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-4 text-center text-[#333333]">{formatSize(item.innerInch)}</td>

                                            {/* Mobile combined dimensions */}
                                            <td className="md:hidden py-3 px-2 text-center border-r border-[#D9D9D9]/40 text-black">
                                                <span className="block text-xs font-bold text-black">{formatSize(item.outerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.outerInch)}</span>
                                            </td>
                                            <td className="md:hidden py-3 px-2 text-center text-black">
                                                <span className="block text-xs font-bold text-[#333333]">{formatSize(item.innerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.innerInch)}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </TableWrapper>
                        </div>
                    )}

                    {/* Tab 4: Water Gulley Covers */}
                    {activeTab === 'gulley' && (
                        <div className="space-y-6">
                            {/* Gulley Duty Selection */}
                            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto bg-[#F5F5F5] p-1.5 rounded-xl border border-[#D9D9D9]/60">
                                {['Pedestrian / Light Duty', '2.5 T', '5.0 T', 'B125 (12.5 T)'].map((duty) => (
                                    <button
                                        key={duty}
                                        onClick={() => setGulleySubTab(duty)}
                                        className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all flex-1 text-center whitespace-nowrap ${gulleySubTab === duty
                                            ? 'bg-white text-black shadow-sm'
                                            : 'text-[#333333]/70 hover:text-black'
                                            }`}
                                    >
                                        {duty}
                                    </button>
                                ))}
                            </div>

                            <div className="text-center md:text-left md:flex md:justify-between md:items-end">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#333333]/60">Drainage Solutions</span>
                                    <h3 className="text-2xl font-black uppercase text-black">Water Gulley Covers</h3>
                                </div>
                                <p className="text-xs text-[#333333]/80 font-bold uppercase mt-2 md:mt-0 bg-[#F5F5F5] px-3 py-1 rounded-lg border border-[#D9D9D9]/50 w-fit mx-auto md:mx-0">
                                   load capacity: {gulleySubTab}
                                </p>
                            </div>

                            <TableWrapper>
                                <thead>
                                    {/* Desktop Headers */}
                                    <tr className="hidden md:table-row bg-black text-white text-[11px] md:text-xs font-bold uppercase tracking-wider">
                                        <th className="py-4 px-4 text-center border-r border-white/10" rowSpan={2}>Shape</th>
                                        <th className="py-4 px-4 text-center border-r border-white/10" colSpan={2}>Frame Outer Size</th>
                                        <th className="py-4 px-4 text-center border-r border-white/10" colSpan={2}>Frame Inner Opening</th>
                                        <th className="py-4 px-4 text-center" colSpan={2}>Cover Size</th>
                                    </tr>
                                    <tr className="hidden md:table-row bg-black text-white text-[10px] md:text-xs font-bold uppercase border-t border-white/10">
                                        <th className="py-2 px-2 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">INCH</th>
                                        <th className="py-2 px-2 text-center border-r border-white/10">MM</th>
                                        <th className="py-2 px-2 text-center">INCH</th>
                                    </tr>
                                    {/* Mobile Headers */}
                                    <tr className="md:hidden bg-black text-white text-[10px] font-bold uppercase tracking-wider">
                                        <th className="py-3 px-1 text-center border-r border-white/10">Shape</th>
                                        <th className="py-3 px-1.5 text-center border-r border-white/10">Outer</th>
                                        <th className="py-3 px-1.5 text-center border-r border-white/10">Inner</th>
                                        <th className="py-3 px-1.5 text-center">Cover</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#D9D9D9]/50 text-xs font-semibold">
                                    {gulleyCovers.filter(item => item.duty.startsWith(gulleySubTab.split(' ')[0])).map((item, i) => (
                                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]/30 hover:bg-[#F5F5F5]/60 transition-colors"}>
                                            {/* Shared columns */}
                                            <td className="py-3 px-1 text-center text-black font-bold border-r border-[#D9D9D9]/40">{item.shape}</td>

                                            {/* Desktop dimension columns */}
                                            <td className="hidden md:table-cell py-3 px-3 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.outerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-3 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.outerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-3 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.innerMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-3 text-center text-[#333333] border-r border-[#D9D9D9]/40">{formatSize(item.innerInch)}</td>
                                            <td className="hidden md:table-cell py-3 px-3 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.coverMm)}</td>
                                            <td className="hidden md:table-cell py-3 px-3 text-center text-[#333333]">{formatSize(item.coverInch)}</td>

                                            {/* Mobile combined dimension columns */}
                                            <td className="md:hidden py-3 px-1.5 text-center border-r border-[#D9D9D9]/40 text-black">
                                                <span className="block text-xs font-bold text-black">{formatSize(item.outerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.outerInch)}</span>
                                            </td>
                                            <td className="md:hidden py-3 px-1.5 text-center border-r border-[#D9D9D9]/40 text-[#333333]">
                                                <span className="block text-xs font-bold text-[#333333]">{formatSize(item.innerMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.innerInch)}</span>
                                            </td>
                                            <td className="md:hidden py-3 px-1.5 text-center text-[#333333]">
                                                <span className="block text-xs font-bold text-[#333333]">{formatSize(item.coverMm)}</span>
                                                <span className="block text-[9px] text-[#555555] font-normal">{formatSize(item.coverInch)}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </TableWrapper>
                        </div>
                    )}

                    {/* Tab 5: FRP/GRP Moulded Gratings */}
                    {activeTab === 'gratings' && (
                        <div className="space-y-6">
                            <div className="text-center md:text-left md:flex md:justify-between md:items-end">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#333333]/60">Industrial Flooring & Platforms</span>
                                    <h3 className="text-2xl font-black uppercase text-black">FRP / GRP Moulded Gratings</h3>
                                </div>
                                <p className="text-xs text-[#333333]/80 font-bold uppercase mt-2 md:mt-0 bg-[#F5F5F5] px-3 py-1 rounded-lg border border-[#D9D9D9]/50 w-fit mx-auto md:mx-0">
                                    Panel Size: 1220 X 3660 MM
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-4">
                                <div className="lg:col-span-8 space-y-6">
                                    {/* Mobile PDF Viewer Card (Opens crisp branded PDF) */}
                                    <div className="md:hidden bg-white rounded-3xl border border-[#D9D9D9] p-5 shadow-sm text-center space-y-4">
                                        <div className="w-12 h-12 rounded-2xl bg-[#1B8036]/10 text-[#1B8036] flex items-center justify-center mx-auto">
                                            <FileText size={22} />
                                        </div>
                                        <div className="space-y-1">
                                            <span className="inline-block text-[10px] font-black uppercase tracking-widest text-[#1B8036] bg-[#1B8036]/10 px-2.5 py-0.5 rounded-full">
                                                3 Thicknesses • 31 Close Rib Sizes
                                            </span>
                                            <h4 className="text-base font-black uppercase text-black tracking-tight">
                                                FRP / GRP Moulded Gratings
                                            </h4>
                                            <p className="text-xs text-[#333333]/80 font-medium leading-relaxed">
                                                Panel Size: 1220 X 3660 MM • Mesh 38 X 38 MM
                                            </p>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2.5">
                                            <a
                                                href={SIZE_CHART_PDFS.gratings.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full h-12 bg-[#1B8036] hover:bg-[#145C27] text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
                                            >
                                                <ExternalLink size={15} />
                                                Open Size Chart PDF
                                            </a>
                                            <a
                                                href={SIZE_CHART_PDFS.gratings.url}
                                                download={SIZE_CHART_PDFS.gratings.fileName}
                                                className="w-full h-11 bg-[#F5F5F5] hover:bg-[#e9e9e9] text-black border border-[#D9D9D9] rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all"
                                            >
                                                <Download size={14} />
                                                Download PDF
                                            </a>
                                        </div>
                                    </div>

                                    {/* Desktop Quick PDF Action Bar */}
                                    <div className="hidden md:flex items-center justify-between gap-3 bg-white border border-[#D9D9D9]/80 rounded-2xl px-4 py-2.5">
                                        <span className="text-xs font-bold text-[#333333] flex items-center gap-2">
                                            <FileText size={14} className="text-[#1B8036]" />
                                            Need this table as a printable sheet?
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <a
                                                href={SIZE_CHART_PDFS.gratings.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3.5 py-1.5 rounded-lg bg-[#1B8036] hover:bg-[#145C27] text-white text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                                            >
                                                <ExternalLink size={12} />
                                                Open PDF
                                            </a>
                                            <a
                                                href={SIZE_CHART_PDFS.gratings.url}
                                                download={SIZE_CHART_PDFS.gratings.fileName}
                                                className="px-3.5 py-1.5 rounded-lg bg-[#F5F5F5] hover:bg-[#e5e5e5] text-black border border-[#D9D9D9] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                                            >
                                                <Download size={12} />
                                                Download
                                            </a>
                                        </div>
                                    </div>

                                    {/* Desktop Standard Panel Specifications Table */}
                                    <div className="hidden md:block rounded-3xl overflow-hidden border border-[#D9D9D9] shadow-sm bg-white">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-[#1B8036] text-white text-[10px] md:text-xs font-bold uppercase tracking-wider">
                                                        <th className="py-4 px-3 text-center border-r border-white/10">Thickness (MM)</th>
                                                        <th className="py-4 px-3 text-center border-r border-white/10">Bar Thickness (Top/Bottom)</th>
                                                        <th className="py-4 px-3 text-center border-r border-white/10">Mesh Size (MM)</th>
                                                        <th className="py-4 px-3 text-center">Panel Size (MM)</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-[#D9D9D9]/50 text-xs md:text-sm font-semibold">
                                                    {mouldedGratingsSpecs.map((item, i) => (
                                                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#F5F5F5]/30 hover:bg-[#F5F5F5]/60 transition-colors"}>
                                                            <td className="py-3.5 px-3 text-center text-black font-bold border-r border-[#D9D9D9]/40">{item.thicknessMm} mm</td>
                                                            <td className="py-3.5 px-3 text-center text-[#333333] border-r border-[#D9D9D9]/40">{item.barThicknessMm} mm</td>
                                                            <td className="py-3.5 px-3 text-center text-black font-bold border-r border-[#D9D9D9]/40">{formatSize(item.meshSizeMm)}</td>
                                                            <td className="py-3.5 px-3 text-center text-black font-bold">{formatSize(item.panelSizeMm)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Desktop Close Rib Available Dimensions */}
                                    <div className="hidden md:block rounded-3xl overflow-hidden border border-[#D9D9D9] shadow-sm bg-white p-5 sm:p-6 space-y-4">
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#D9D9D9]/50 pb-3">
                                            <h4 className="text-sm font-black uppercase text-black tracking-tight">
                                                Available Dimensions in Close Rib (MM)
                                            </h4>
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B8036] bg-[#1B8036]/10 px-2.5 py-1 rounded-lg w-fit">
                                                38 mm Pitch Series
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
                                            {mouldedGratingCloseRibDimensionsMm.map((dim) => (
                                                <div
                                                    key={dim}
                                                    className="py-2 px-1 text-center rounded-xl border border-[#D9D9D9]/70 bg-[#F5F5F5]/50 text-xs font-bold text-black"
                                                >
                                                    {dim}
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-[#333333] font-semibold pt-1">
                                            * Custom Dimensions Available On Request
                                        </p>
                                    </div>
                                </div>

                                {/* Key Features & Quote Card */}
                                <div className="lg:col-span-4 w-full">
                                    <div className="bg-white rounded-3xl border border-[#D9D9D9] p-6 hover:shadow-lg transition-all duration-500 flex flex-col text-left lg:sticky lg:top-28 w-full space-y-5">
                                        <span className="text-[9px] font-black uppercase tracking-[0.15em] text-[#333333]/60 block">
                                            Technical Highlights
                                        </span>
                                        <h4 className="text-base font-black uppercase text-black tracking-tight">
                                            Why FRP / GRP Gratings?
                                        </h4>
                                        <ul className="space-y-2.5 text-xs text-[#333333] font-medium">
                                            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#1B8036] mt-1.5 shrink-0" /><span>Corrosion &amp; chemical resistant for hostile industrial plants</span></li>
                                            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#1B8036] mt-1.5 shrink-0" /><span>4x lighter than steel, easy to cut and install without welding</span></li>
                                            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#1B8036] mt-1.5 shrink-0" /><span>Non-conductive, fire retardant, and inbuilt UV resistance</span></li>
                                            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#1B8036] mt-1.5 shrink-0" /><span>High impact &amp; fatigue strength, maintenance-free life</span></li>
                                        </ul>
                                        <Link
                                            to="/contact"
                                            className="w-full h-11 bg-[#1B8036] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#333333] transition-colors flex items-center justify-center gap-1.5 shadow-sm outline-none active:scale-95"
                                        >
                                            Request Custom Size
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>

            {/* Terms and Conditions
            <div className="max-w-3xl mx-auto pt-6 border-t border-[#D9D9D9] space-y-6">
                <h4 className="text-base font-black uppercase text-black flex items-center gap-2 justify-center">
                    <span className="w-1.5 h-5 bg-black rounded-full" />
                    Terms & Conditions
                </h4>
                <div className="p-6 bg-white rounded-3xl border border-[#D9D9D9]/60 shadow-sm">
                    <ol className="list-decimal pl-5 space-y-2.5 text-xs text-[#333333] font-medium leading-relaxed">
                        <li>Goods once supplied will <strong>not be taken back</strong> under any circumstances.</li>
                        <li>The Company reserves the right to revise product specifications and designs without any prior notice.</li>
                        <li>All transactions are subject to <strong>Rajkot jurisdiction</strong> only.</li>
                        <li>Due to the hand molding manufacturing process, variation of <strong>&plusmn;3% in weight</strong> and <strong>&plusmn;2% in dimensions</strong> is standard and acceptable.</li>
                    </ol>
                </div>
            </div> */}
        </div>
    );
};

export default SizeChart;
