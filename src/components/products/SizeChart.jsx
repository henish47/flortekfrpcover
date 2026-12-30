import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    X,
    Square,
    RectangleHorizontal,
    Circle,
    Image as ImageIcon,
    FileText,
    Download,
    ExternalLink
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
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

const COMPLETE_SIZE_CHART_PDF = {
    url: '/pdfs/flortek-complete-size-chart.pdf',
    fileName: 'flortek-complete-size-chart.pdf'
};

const formatSize = (str) => {
    if (!str) return '';
    return String(str).replace(/\s*x\s*/gi, ' X ');
};

const normalizeSearch = (str = '') =>
    String(str)
        .toLowerCase()
        .replace(/["']/g, '')
        .replace(/\s*x\s*/g, 'x')
        .replace(/[-_/(),]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

const matchesRowSearch = (values, query) => {
    const cleaned = normalizeSearch(query);
    if (!cleaned) return true;
    const tokens = cleaned.split(' ').filter(Boolean);
    const haystack = normalizeSearch(values.join(' '));
    return tokens.every((t) => haystack.includes(t));
};

/* --- Technical Top-View Dimension Diagrams (SVG) --- */
const TechnicalDiagram = ({ shape, isHeavy, isRecessed, isGulley, isGrating }) => {
    if (isGrating) {
        return (
            <div className="flex flex-col items-center justify-center w-full">
                <span className="text-[9px] font-black uppercase tracking-widest bg-[#EEF3EE] text-[#111812] px-2.5 py-0.5 rounded mb-2">
                    Mesh Detail
                </span>
                <svg viewBox="0 0 180 160" className="w-full max-w-[165px] h-auto" role="img" aria-label="Moulded grating mesh technical diagram">
                    {/* Dimension line top */}
                    <line x1="30" y1="22" x2="150" y2="22" stroke="#111812" strokeWidth="1" />
                    <line x1="30" y1="18" x2="30" y2="26" stroke="#111812" strokeWidth="1" />
                    <line x1="150" y1="18" x2="150" y2="26" stroke="#111812" strokeWidth="1" />
                    <text x="90" y="15" textAnchor="middle" fontSize="9" fontWeight="700" fill="#111812">Panel 1220 X 3660 mm</text>

                    {/* Outer grating panel */}
                    <rect x="30" y="30" width="120" height="96" rx="3" fill="#F8FAF8" stroke="#111812" strokeWidth="1.8" />
                    {[0, 1, 2, 3, 4].map((c) => (
                        <line key={`v-${c}`} x1={50 + c * 20} y1="30" x2={50 + c * 20} y2="126" stroke="#1B8036" strokeWidth="2.5" opacity="0.7" />
                    ))}
                    {[0, 1, 2, 3].map((r) => (
                        <line key={`h-${r}`} x1="30" y1={49 + r * 19} x2="150" y2={49 + r * 19} stroke="#1B8036" strokeWidth="2.5" opacity="0.7" />
                    ))}
                    {/* Highlight single mesh */}
                    <rect x="70" y="68" width="20" height="19" fill="#FFC700" fillOpacity="0.35" stroke="#111812" strokeWidth="1.2" />
                    <text x="90" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fill="#111812">Mesh: 38 X 38 mm</text>
                    <text x="90" y="155" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4B5563">Bar: 7.0 / 5.0 mm</text>
                </svg>
            </div>
        );
    }

    if (shape === 'round') {
        return (
            <div className="flex flex-col items-center justify-center w-full">
                <span className="text-[9px] font-black uppercase tracking-widest bg-[#EEF3EE] text-[#111812] px-2.5 py-0.5 rounded mb-2">
                    Top View
                </span>
                <svg viewBox="0 0 185 165" className="w-full max-w-[165px] h-auto" role="img" aria-label="Round manhole cover technical diagram">
                    {/* Outer diameter line */}
                    <line x1="25" y1="22" x2="145" y2="22" stroke="#111812" strokeWidth="1" />
                    <line x1="25" y1="18" x2="25" y2="26" stroke="#111812" strokeWidth="1" />
                    <line x1="145" y1="18" x2="145" y2="26" stroke="#111812" strokeWidth="1" />
                    <text x="85" y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="#111812">
                        {isHeavy ? 'Outer Frame (F)' : 'Outer Size (O)'}
                    </text>

                    {/* Circles */}
                    <circle cx="85" cy="90" r="60" fill="#F8FAF8" stroke="#111812" strokeWidth="1.8" />
                    <circle cx="85" cy="90" r="46" fill="#fff" stroke="#1B8036" strokeWidth="1.3" strokeDasharray="3 2" />
                    <circle cx="85" cy="90" r="39" fill="none" stroke="#9CA3AF" strokeWidth="0.9" />

                    {/* Inner diameter arrow */}
                    <line x1="40" y1="74" x2="130" y2="74" stroke="#111812" strokeWidth="0.9" />
                    <text x="85" y="69" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#111812">
                        {isHeavy ? 'Opening (O)' : 'Inner Size (I)'}
                    </text>

                    {/* Logo badge */}
                    <rect x="64" y="88" width="42" height="14" rx="2.5" fill="none" stroke="#111812" strokeWidth="1" />
                    <text x="85" y="98" textAnchor="middle" fontSize="7" fontWeight="900" fill="#111812">FLORTEK</text>

                    {/* Right side label */}
                    <line x1="156" y1="30" x2="156" y2="150" stroke="#111812" strokeWidth="0.9" />
                    <line x1="152" y1="30" x2="160" y2="30" stroke="#111812" strokeWidth="0.9" />
                    <line x1="152" y1="150" x2="160" y2="150" stroke="#111812" strokeWidth="0.9" />
                    <text x="171" y="88" textAnchor="middle" fontSize="8" fontWeight="700" fill="#111812" transform="rotate(90 171 88)">
                        {isHeavy ? 'Dia. (F)' : 'Dia. (O)'}
                    </text>
                    {isHeavy && (
                        <text x="85" y="162" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1B8036">
                            Frame Height (H) &bull; Cover (D X T)
                        </text>
                    )}
                </svg>
            </div>
        );
    }

    const isRect = shape === 'rect';
    const outerX = isRect ? 18 : 28;
    const outerY = isRect ? 42 : 30;
    const outerW = isRect ? 132 : 114;
    const outerH = isRect ? 86 : 114;
    const innerPad = 14;

    return (
        <div className="flex flex-col items-center justify-center w-full">
            <span className="text-[9px] font-black uppercase tracking-widest bg-[#EEF3EE] text-[#111812] px-2.5 py-0.5 rounded mb-2">
                Top View
            </span>
            <svg viewBox="0 0 185 168" className="w-full max-w-[165px] h-auto" role="img" aria-label={`${shape} cover technical dimension diagram`}>
                {/* Top Outer dimension */}
                <line x1={outerX} y1={outerY - 10} x2={outerX + outerW} y2={outerY - 10} stroke="#111812" strokeWidth="1" />
                <line x1={outerX} y1={outerY - 14} x2={outerX} y2={outerY - 6} stroke="#111812" strokeWidth="1" />
                <line x1={outerX + outerW} y1={outerY - 14} x2={outerX + outerW} y2={outerY - 6} stroke="#111812" strokeWidth="1" />
                <text x={outerX + outerW / 2} y={outerY - 16} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#111812">
                    {isHeavy ? 'Outer Frame (F)' : 'Outer Size (O)'}
                </text>

                {/* Outer frame */}
                <rect x={outerX} y={outerY} width={outerW} height={outerH} rx="6" fill="#F8FAF8" stroke="#111812" strokeWidth="1.8" />

                {/* Inner opening */}
                <rect
                    x={outerX + innerPad}
                    y={outerY + innerPad}
                    width={outerW - innerPad * 2}
                    height={outerH - innerPad * 2}
                    rx="3"
                    fill="#ffffff"
                    stroke="#1B8036"
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                />

                {/* Gully slots if gulley */}
                {isGulley &&
                    [0, 1, 2, 3].map((i) => (
                        <rect
                            key={i}
                            x={outerX + innerPad + 10}
                            y={outerY + innerPad + 10 + i * 16}
                            width={outerW - innerPad * 2 - 20}
                            height="6"
                            rx="2"
                            fill="#E5ECE6"
                            stroke="#6B7280"
                            strokeWidth="0.7"
                        />
                    ))}

                {/* Recessed inner tray indicator */}
                {isRecessed && (
                    <rect
                        x={outerX + innerPad + 6}
                        y={outerY + innerPad + 6}
                        width={outerW - innerPad * 2 - 12}
                        height={outerH - innerPad * 2 - 12}
                        rx="2"
                        fill="#F3F4F6"
                        stroke="#9CA3AF"
                        strokeWidth="0.9"
                    />
                )}

                {/* Inner label */}
                <text
                    x={outerX + outerW / 2}
                    y={outerY + innerPad + 15}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fill="#111812"
                >
                    {isHeavy ? 'Opening (O)' : 'Inner Size (I)'}
                </text>

                {/* Center Brand Badge */}
                {!isGulley && (
                    <>
                        <rect
                            x={outerX + outerW / 2 - 21}
                            y={outerY + outerH / 2 - 4}
                            width="42"
                            height="14"
                            rx="2.5"
                            fill="#fff"
                            stroke="#111812"
                            strokeWidth="0.9"
                        />
                        <text
                            x={outerX + outerW / 2}
                            y={outerY + outerH / 2 + 5.5}
                            textAnchor="middle"
                            fontSize="7"
                            fontWeight="900"
                            fill="#111812"
                        >
                            FLORTEK
                        </text>
                    </>
                )}

                {/* Right side outer dimension */}
                <line x1={outerX + outerW + 10} y1={outerY} x2={outerX + outerW + 10} y2={outerY + outerH} stroke="#111812" strokeWidth="1" />
                <line x1={outerX + outerW + 6} y1={outerY} x2={outerX + outerW + 14} y2={outerY} stroke="#111812" strokeWidth="1" />
                <line x1={outerX + outerW + 6} y1={outerY + outerH} x2={outerX + outerW + 14} y2={outerY + outerH} stroke="#111812" strokeWidth="1" />
                <text
                    x={outerX + outerW + 23}
                    y={outerY + outerH / 2}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fill="#111812"
                    transform={`rotate(90 ${outerX + outerW + 23} ${outerY + outerH / 2})`}
                >
                    {isHeavy ? 'Outer (F)' : 'Outer (O)'}
                </text>

                {/* Bottom note for Heavy Duty / Recessed */}
                {(isHeavy || isRecessed) && (
                    <text x={outerX + outerW / 2} y="160" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1B8036">
                        {isHeavy ? 'Height (H) • Cover (A X B X T)' : 'Depths: 35 MM & 65 MM'}
                    </text>
                )}
            </svg>
        </div>
    );
};

/* --- Category Thumbnail Icon for Moulded Gratings --- */
const GratingThumbnail = () => (
    <svg viewBox="0 0 60 60" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="52" height="52" rx="6" fill="#E8F3EA" stroke="#1B8036" strokeWidth="2" />
        {[16, 28, 40].map((v) => (
            <React.Fragment key={v}>
                <line x1={v} y1="4" x2={v} y2="56" stroke="#1B8036" strokeWidth="2.5" />
                <line x1="4" y1={v} x2="56" y2={v} stroke="#1B8036" strokeWidth="2.5" />
            </React.Fragment>
        ))}
    </svg>
);

const SizeChart = () => {
    const { openModal } = useModal();
    const [activeTab, setActiveTab] = useState('light');
    const [subTab, setSubTab] = useState('square'); // 'square' | 'rect' | 'round'
    const [heavyClassFilter, setHeavyClassFilter] = useState('ALL'); // 'ALL' | 'B125' | 'C250' | 'D400'
    const [recessedDepthFilter, setRecessedDepthFilter] = useState('ALL'); // 'ALL' | '35 MM' | '65 MM'
    const [gulleySubTab, setGulleySubTab] = useState('Pedestrian / Light Duty');
    const [searchQuery, setSearchQuery] = useState('');

    const categoryCards = [
        {
            id: 'light',
            label: 'Light & Medium Duty',
            thumb: '/images/FRP-12x12-2.5T-FW.png',
            alt: 'Light and Medium Duty FRP Cover'
        },
        {
            id: 'heavy',
            label: 'Heavy Duty Range',
            thumb: '/images/FRP 600x600 BS En 124_D400 GRAY.png',
            alt: 'Heavy Duty FRP Cover'
        },
        {
            id: 'recessed',
            label: 'Recessed Covers',
            thumb: '/images/recessed/RECESS COVER _ 450X450_2.5T_GRAY.jpg',
            alt: 'Recessed FRP Manhole Cover'
        },
        {
            id: 'gulley',
            label: 'Water Gulley Covers',
            thumb: '/images/GULLY  COVER - 18X18-GRAY.png',
            alt: 'Water Gulley FRP Cover'
        },
        {
            id: 'gratings',
            label: 'Moulded Gratings',
            thumb: null,
            alt: 'FRP Moulded Gratings'
        }
    ];

    const shapeTabs = [
        { id: 'square', label: 'Square Shape', Icon: Square },
        { id: 'rect', label: 'Rectangle Shape', Icon: RectangleHorizontal },
        { id: 'round', label: 'Round Shape', Icon: Circle }
    ];

    const getPreviewMeta = () => {
        if (activeTab === 'light') {
            if (subTab === 'square') {
                return {
                    image: '/images/FRP-12x12-2.5T-FW.png',
                    title: 'Light Duty Square Cover',
                    desc: 'Pedestrian walkways, residential zones, and light vehicular areas.'
                };
            }
            if (subTab === 'rect') {
                return {
                    image: '/images/FRP-18x24-2.5T-FW.png',
                    title: 'Light Duty Rectangle Cover',
                    desc: 'Domestic utility chambers, water meters, and surface cable ducts.'
                };
            }
            return {
                image: '/images/circular/Round 24 5T.jpg.jpeg',
                title: 'Light Duty Round Cover',
                desc: 'Circular inspection chambers and residential sewerage networks.'
            };
        }
        if (activeTab === 'heavy') {
            if (subTab === 'square') {
                return {
                    image: '/images/FRP 600x600 BS En 124_D400 GRAY.png',
                    title: 'Heavy Duty Square Cover',
                    desc: 'Class B125 / C250 / D400 covers for highways, depots, and heavy traffic.'
                };
            }
            if (subTab === 'rect') {
                return {
                    image: '/images/FRP-450x600-BSEN-124-B125.png',
                    title: 'Heavy Duty Rectangle Cover',
                    desc: 'High-strength rectangular covers engineered for heavy carriageways.'
                };
            }
            return {
                image: '/images/FRP 600 BS EN_124_B125.png',
                title: 'Heavy Duty Round Cover',
                desc: 'Circular heavy-duty covers for municipal roads and traffic lanes.'
            };
        }
        if (activeTab === 'recessed') {
            return {
                image: '/images/recessed/RECESS COVER _ 450X450_2.5T_GRAY.jpg',
                title: 'Recessed Manhole Cover',
                desc: 'Designed to hold tiles, pavers, or concrete for concealed access.'
            };
        }
        if (activeTab === 'gulley') {
            return {
                image: '/images/GULLY  COVER - 18X18-GRAY.png',
                title: 'Water Gulley Cover',
                desc: 'High-flow slotted drainage grating for stormwater collection.'
            };
        }
        return {
            image: null,
            title: 'FRP / GRP Moulded Gratings',
            desc: 'Corrosion-resistant, non-conductive industrial flooring panels (1220 X 3660 mm).'
        };
    };

    const filteredLightRows = useMemo(() => {
        const source = subTab === 'square' ? lightDutySquare : subTab === 'rect' ? lightDutyRect : lightDutyRound;
        return source.filter((item) => matchesRowSearch([item.outerInch, item.outerMm, item.innerInch, item.innerMm], searchQuery));
    }, [subTab, searchQuery]);

    const filteredHeavyRows = useMemo(() => {
        const source = subTab === 'square' ? heavyDutySquareChart : subTab === 'rect' ? heavyDutyRectChart : heavyDutyRoundChart;
        return source.filter((item) => {
            if (heavyClassFilter !== 'ALL' && !item.rating.includes(heavyClassFilter)) return false;
            return matchesRowSearch([item.outerInch, item.outerMm, item.innerInch, item.innerMm, item.frameHeightMm, item.coverSizeMm, item.rating], searchQuery);
        });
    }, [subTab, heavyClassFilter, searchQuery]);

    const filteredRecessedRows = useMemo(() => {
        return recessedCovers.filter((item) => {
            if (recessedDepthFilter !== 'ALL' && item.depth !== recessedDepthFilter) return false;
            return matchesRowSearch([item.depth, item.outerInch, item.outerMm, item.innerInch, item.innerMm], searchQuery);
        });
    }, [recessedDepthFilter, searchQuery]);

    const filteredGulleyRows = useMemo(() => {
        return gulleyCovers.filter((item) => {
            if (!item.duty.startsWith(gulleySubTab.split(' ')[0])) return false;
            return matchesRowSearch([item.shape, item.outerMm, item.outerInch, item.innerMm, item.innerInch, item.coverMm, item.coverInch, item.duty], searchQuery);
        });
    }, [gulleySubTab, searchQuery]);

    const filteredGratingDims = useMemo(() => {
        const q = normalizeSearch(searchQuery);
        if (!q) return mouldedGratingCloseRibDimensionsMm;
        return mouldedGratingCloseRibDimensionsMm.filter((d) => String(d).includes(q));
    }, [searchQuery]);

    const preview = getPreviewMeta();

    const getTableHeaderInfo = () => {
        const shapeLabel = subTab === 'square' ? 'Square' : subTab === 'rect' ? 'Rectangle' : 'Round';
        if (activeTab === 'light') {
            return {
                eyebrow: 'MANHOLE COVERS',
                title: `${shapeLabel} Series (2.5T & 5.0T)`,
                badge: 'LOAD CLASS: LIGHT DUTY / MEDIUM DUTY'
            };
        }
        if (activeTab === 'heavy') {
            return {
                eyebrow: 'HEAVY DUTY RANGE',
                title: `${shapeLabel} Series (Heavy Duty)`,
                badge: 'LOAD CLASS: B125 / C250 / D400'
            };
        }
        if (activeTab === 'recessed') {
            return {
                eyebrow: 'RECESSED COVERS',
                title: 'Recessed Manhole Covers (2.5T & 5.0T)',
                badge: 'DEPTHS: 35 MM & 65 MM'
            };
        }
        if (activeTab === 'gulley') {
            return {
                eyebrow: 'DRAINAGE SOLUTIONS',
                title: 'Water Gulley Covers',
                badge: `LOAD CAPACITY: ${gulleySubTab.toUpperCase()}`
            };
        }
        return {
            eyebrow: 'INDUSTRIAL FLOORING',
            title: 'FRP / GRP Moulded Gratings',
            badge: 'PANEL: 1220 X 3660 MM • MESH 38 X 38 MM'
        };
    };

    const headerInfo = getTableHeaderInfo();

    return (
        <div className="space-y-6 sm:space-y-7">
            {/* 1. Product Category Selector Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {categoryCards.map((card) => {
                    const isActive = activeTab === card.id;
                    return (
                        <button
                            key={card.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(card.id);
                                setSearchQuery('');
                                if (card.id === 'light' || card.id === 'heavy') setSubTab('square');
                                if (card.id === 'heavy') setHeavyClassFilter('ALL');
                                if (card.id === 'recessed') setRecessedDepthFilter('ALL');
                                if (card.id === 'gulley') setGulleySubTab('Pedestrian / Light Duty');
                            }}
                            className={`relative flex items-center gap-3 p-3 sm:p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer group ${
                                isActive
                                    ? 'bg-[#EFF8F1] border-[#1B8036] border-[1.5px] shadow-sm'
                                    : 'bg-white border-[#DDE3DD] hover:border-[#1B8036]/60 hover:shadow-sm'
                            }`}
                        >
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#F5F7F5] border border-[#E5EAE5] flex items-center justify-center p-1 shrink-0 overflow-hidden">
                                {card.thumb ? (
                                    <img
                                        src={card.thumb}
                                        alt={card.alt}
                                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <GratingThumbnail />
                                )}
                            </div>
                            <span className={`text-xs sm:text-[13px] font-black leading-tight ${isActive ? 'text-[#111812]' : 'text-[#222C24]'}`}>
                                {card.label}
                            </span>

                            {/* Active Yellow Bottom Pill Indicator */}
                            {isActive && (
                                <motion.span
                                    layoutId="active-category-bar"
                                    className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-14 h-1 bg-[#FFC700] rounded-full"
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* 2. Sub-Filter / Shape Selector Segmented Pill */}
            {(activeTab === 'light' || activeTab === 'heavy') && (
                <div className="flex flex-col items-center gap-3">
                    <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1.5 bg-white rounded-2xl border border-[#DCE2DC] shadow-xs">
                        {shapeTabs.map(({ id, label, Icon }) => {
                            const isActive = subTab === id;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => setSubTab(id)}
                                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                        isActive
                                            ? 'bg-[#1B8036] text-white shadow-xs'
                                            : 'text-[#222C24] hover:bg-[#F3F6F3]'
                                    }`}
                                >
                                    <Icon size={14} strokeWidth={2.2} />
                                    <span>{label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {activeTab === 'heavy' && (
                        <div className="flex flex-wrap justify-center gap-1.5">
                            {['ALL', 'B125', 'C250', 'D400'].map((cls) => (
                                <button
                                    key={cls}
                                    type="button"
                                    onClick={() => setHeavyClassFilter(cls)}
                                    className={`px-3 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                                        heavyClassFilter === cls
                                            ? 'bg-[#111812] text-white border-[#111812]'
                                            : 'bg-white text-[#222C24] border-[#DCE2DC] hover:border-[#1B8036]'
                                    }`}
                                >
                                    {cls === 'ALL' ? 'All Load Classes' : cls}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'recessed' && (
                <div className="flex justify-center">
                    <div className="inline-flex items-center gap-1 p-1.5 bg-white rounded-2xl border border-[#DCE2DC] shadow-xs">
                        {['ALL', '35 MM', '65 MM'].map((depth) => (
                            <button
                                key={depth}
                                type="button"
                                onClick={() => setRecessedDepthFilter(depth)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                    recessedDepthFilter === depth
                                        ? 'bg-[#1B8036] text-white shadow-xs'
                                        : 'text-[#222C24] hover:bg-[#F3F6F3]'
                                }`}
                            >
                                {depth === 'ALL' ? 'All Depths' : `${depth} Depth`}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'gulley' && (
                <div className="flex justify-center">
                    <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1.5 bg-white rounded-2xl border border-[#DCE2DC] shadow-xs">
                        {['Pedestrian / Light Duty', '2.5 T', '5.0 T', 'B125 (12.5 T)'].map((duty) => (
                            <button
                                key={duty}
                                type="button"
                                onClick={() => setGulleySubTab(duty)}
                                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                                    gulleySubTab === duty
                                        ? 'bg-[#1B8036] text-white shadow-xs'
                                        : 'text-[#222C24] hover:bg-[#F3F6F3]'
                                }`}
                            >
                                {duty}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Mobile Quick Single-PDF Banner (All Categories in 1 PDF) */}
            <div className="md:hidden bg-white rounded-2xl border border-[#DCE2DC] p-4 shadow-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#EFF8F1] text-[#1B8036] flex items-center justify-center shrink-0">
                        <FileText size={19} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs font-black text-[#111812] truncate">Complete Size Chart PDF</p>
                        <p className="text-[10px] font-semibold text-[#4B5563]">All 5 categories in 1 printable file</p>
                    </div>
                </div>
                <a
                    href={COMPLETE_SIZE_CHART_PDF.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B8036] text-white text-[11px] font-bold shrink-0 active:scale-95 transition-transform"
                >
                    <ExternalLink size={12} />
                    Open PDF
                </a>
            </div>

            {/* 3. Main Two-Column Section */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`${activeTab}-${subTab}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start"
                >
                    {/* LEFT: Searchable Size Table Card */}
                    <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl border border-[#DCE2DC] shadow-sm p-4 sm:p-6 space-y-5">
                        {/* Card Header + Search */}
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="w-4 h-1 bg-[#FFC700] rounded-full" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#556358]">
                                        {headerInfo.eyebrow}
                                    </span>
                                </div>
                                <h2 className="text-xl sm:text-2xl font-black uppercase text-[#111812] tracking-tight leading-tight">
                                    {headerInfo.title}
                                </h2>
                            </div>

                            <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                                <span className="inline-block w-fit text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#222C24] bg-[#F1F5F1] border border-[#DCE2DC] px-2.5 py-1 rounded-lg">
                                    {headerInfo.badge}
                                </span>
                                <div className="relative w-full sm:w-64">
                                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#556358]" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search sizes (e.g. 24 x 24)"
                                        className="w-full pl-9 pr-8 py-2 rounded-xl border border-[#D4DDD5] bg-[#FAFCFA] focus:bg-white focus:border-[#1B8036] focus:outline-none text-xs font-semibold text-[#111812] placeholder:text-[#6B776D]"
                                    />
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchQuery('')}
                                            aria-label="Clear size search"
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-[#556358] hover:text-black p-0.5"
                                        >
                                            <X size={13} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Table Views */}
                        {activeTab === 'light' && (
                            <div className="rounded-2xl overflow-hidden border border-[#DCE2DC]">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-center border-collapse min-w-[340px]">
                                        <thead>
                                            <tr className="bg-[#1B8036] text-white text-[11px] font-black uppercase tracking-wider">
                                                <th className="py-3 px-3 border-r border-white/15" colSpan={2}>Frame Outer Size</th>
                                                <th className="py-3 px-3" colSpan={2}>Frame Inner Size</th>
                                            </tr>
                                            <tr className="bg-[#166D2D] text-white text-[10px] font-bold uppercase tracking-wider">
                                                <th className="py-2 px-3 border-r border-white/15">INCH</th>
                                                <th className="py-2 px-3 border-r border-white/15">MM</th>
                                                <th className="py-2 px-3 border-r border-white/15">INCH</th>
                                                <th className="py-2 px-3">MM</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#E6ECE7] text-xs sm:text-sm">
                                            {filteredLightRows.length > 0 ? (
                                                filteredLightRows.map((item, i) => (
                                                    <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAF8]'} hover:bg-[#EFF8F1] transition-colors`}>
                                                        <td className="py-2.5 px-3 font-medium text-[#374151] border-r border-[#E6ECE7]">{formatSize(item.outerInch)}</td>
                                                        <td className="py-2.5 px-3 font-extrabold text-[#111812] border-r border-[#E6ECE7]">{formatSize(item.outerMm)}</td>
                                                        <td className="py-2.5 px-3 font-medium text-[#374151] border-r border-[#E6ECE7]">{formatSize(item.innerInch)}</td>
                                                        <td className="py-2.5 px-3 font-extrabold text-[#111812]">{formatSize(item.innerMm)}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={4} className="py-8 text-xs font-semibold text-[#556358]">
                                                        No sizes match &ldquo;{searchQuery}&rdquo;.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'heavy' && (
                            <div className="space-y-2.5">
                                <div className="rounded-2xl overflow-hidden border border-[#DCE2DC]">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-center border-collapse min-w-[620px]">
                                            <thead>
                                                <tr className="bg-[#1B8036] text-white text-[10.5px] font-black uppercase tracking-wider">
                                                    <th className="py-3 px-2.5 border-r border-white/15" colSpan={2}>Frame Outer (F)</th>
                                                    <th className="py-3 px-2.5 border-r border-white/15" colSpan={2}>Frame Opening (O)</th>
                                                    <th className="py-3 px-2.5 border-r border-white/15" rowSpan={2}>Height (H)</th>
                                                    <th className="py-3 px-2.5 border-r border-white/15" rowSpan={2}>Cover Size (A X B X T)</th>
                                                    <th className="py-3 px-2.5" rowSpan={2}>Load Class</th>
                                                </tr>
                                                <tr className="bg-[#166D2D] text-white text-[9.5px] font-bold uppercase tracking-wider">
                                                    <th className="py-2 px-2 border-r border-white/15">INCH</th>
                                                    <th className="py-2 px-2 border-r border-white/15">MM</th>
                                                    <th className="py-2 px-2 border-r border-white/15">INCH</th>
                                                    <th className="py-2 px-2 border-r border-white/15">MM</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-[#E6ECE7] text-xs">
                                                {filteredHeavyRows.length > 0 ? (
                                                    filteredHeavyRows.map((item, i) => (
                                                        <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAF8]'} hover:bg-[#EFF8F1] transition-colors`}>
                                                            <td className="py-2.5 px-2 font-medium text-[#374151] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.outerInch)}</td>
                                                            <td className="py-2.5 px-2 font-extrabold text-[#111812] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.outerMm)}</td>
                                                            <td className="py-2.5 px-2 font-medium text-[#374151] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.innerInch)}</td>
                                                            <td className="py-2.5 px-2 font-extrabold text-[#111812] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.innerMm)}</td>
                                                            <td className="py-2.5 px-2 font-semibold text-[#374151] border-r border-[#E6ECE7] whitespace-nowrap">{item.frameHeightMm} mm</td>
                                                            <td className="py-2.5 px-2 font-extrabold text-[#111812] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.coverSizeMm)} mm</td>
                                                            <td className="py-2.5 px-2 font-black text-[#1B8036] whitespace-nowrap">{item.rating}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={7} className="py-8 text-xs font-semibold text-[#556358]">
                                                            No heavy duty sizes match your search/filter.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <p className="text-[11px] text-[#4B5563] font-medium">
                                    * T = cover thickness (for round covers, Cover Size indicates diameter X thickness). Frame height (H) and Cover Size (A X B X T) are for reference &mdash; confirm with Flortek before ordering.
                                </p>
                            </div>
                        )}

                        {activeTab === 'recessed' && (
                            <div className="space-y-2.5">
                                <div className="rounded-2xl overflow-hidden border border-[#DCE2DC]">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-center border-collapse min-w-[400px]">
                                            <thead>
                                                <tr className="bg-[#1B8036] text-white text-[11px] font-black uppercase tracking-wider">
                                                    <th className="py-3 px-3 border-r border-white/15" rowSpan={2}>Depth</th>
                                                    <th className="py-3 px-3 border-r border-white/15" colSpan={2}>Frame Outer Size</th>
                                                    <th className="py-3 px-3" colSpan={2}>Frame Inner Opening</th>
                                                </tr>
                                                <tr className="bg-[#166D2D] text-white text-[10px] font-bold uppercase tracking-wider">
                                                    <th className="py-2 px-3 border-r border-white/15">INCH</th>
                                                    <th className="py-2 px-3 border-r border-white/15">MM</th>
                                                    <th className="py-2 px-3 border-r border-white/15">MM</th>
                                                    <th className="py-2 px-3">INCH</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-[#E6ECE7] text-xs sm:text-sm">
                                                {filteredRecessedRows.length > 0 ? (
                                                    filteredRecessedRows.map((item, i) => (
                                                        <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAF8]'} hover:bg-[#EFF8F1] transition-colors`}>
                                                            <td className="py-2.5 px-3 font-black text-[#1B8036] border-r border-[#E6ECE7] whitespace-nowrap">{item.depth}</td>
                                                            <td className="py-2.5 px-3 font-medium text-[#374151] border-r border-[#E6ECE7]">{formatSize(item.outerInch)}</td>
                                                            <td className="py-2.5 px-3 font-extrabold text-[#111812] border-r border-[#E6ECE7]">{formatSize(item.outerMm)}</td>
                                                            <td className="py-2.5 px-3 font-extrabold text-[#111812] border-r border-[#E6ECE7]">{formatSize(item.innerMm)}</td>
                                                            <td className="py-2.5 px-3 font-medium text-[#374151]">{formatSize(item.innerInch)}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={5} className="py-8 text-xs font-semibold text-[#556358]">
                                                            No recessed sizes match your search/filter.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <p className="text-[11px] text-[#4B5563] font-medium">
                                    * 750 X 750 mm (30 X 30 inch) clear opening is available in 35 MM depth only.
                                </p>
                            </div>
                        )}

                        {activeTab === 'gulley' && (
                            <div className="rounded-2xl overflow-hidden border border-[#DCE2DC]">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-center border-collapse min-w-[540px]">
                                        <thead>
                                            <tr className="bg-[#1B8036] text-white text-[10.5px] font-black uppercase tracking-wider">
                                                <th className="py-3 px-2.5 border-r border-white/15" rowSpan={2}>Shape</th>
                                                <th className="py-3 px-2.5 border-r border-white/15" colSpan={2}>Frame Outer Size</th>
                                                <th className="py-3 px-2.5 border-r border-white/15" colSpan={2}>Frame Inner Opening</th>
                                                <th className="py-3 px-2.5" colSpan={2}>Cover Size</th>
                                            </tr>
                                            <tr className="bg-[#166D2D] text-white text-[9.5px] font-bold uppercase tracking-wider">
                                                <th className="py-2 px-2 border-r border-white/15">MM</th>
                                                <th className="py-2 px-2 border-r border-white/15">INCH</th>
                                                <th className="py-2 px-2 border-r border-white/15">MM</th>
                                                <th className="py-2 px-2 border-r border-white/15">INCH</th>
                                                <th className="py-2 px-2 border-r border-white/15">MM</th>
                                                <th className="py-2 px-2">INCH</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#E6ECE7] text-xs">
                                            {filteredGulleyRows.length > 0 ? (
                                                filteredGulleyRows.map((item, i) => (
                                                    <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAF8]'} hover:bg-[#EFF8F1] transition-colors`}>
                                                        <td className="py-2.5 px-2 font-black text-[#1B8036] border-r border-[#E6ECE7]">{item.shape}</td>
                                                        <td className="py-2.5 px-2 font-extrabold text-[#111812] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.outerMm)}</td>
                                                        <td className="py-2.5 px-2 font-medium text-[#374151] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.outerInch)}</td>
                                                        <td className="py-2.5 px-2 font-extrabold text-[#111812] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.innerMm)}</td>
                                                        <td className="py-2.5 px-2 font-medium text-[#374151] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.innerInch)}</td>
                                                        <td className="py-2.5 px-2 font-extrabold text-[#111812] border-r border-[#E6ECE7] whitespace-nowrap">{formatSize(item.coverMm)}</td>
                                                        <td className="py-2.5 px-2 font-medium text-[#374151] whitespace-nowrap">{formatSize(item.coverInch)}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={7} className="py-8 text-xs font-semibold text-[#556358]">
                                                        No gully sizes match &ldquo;{searchQuery}&rdquo;.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'gratings' && (
                            <div className="space-y-5">
                                <div className="rounded-2xl overflow-hidden border border-[#DCE2DC]">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-center border-collapse min-w-[400px]">
                                            <thead>
                                                <tr className="bg-[#1B8036] text-white text-[10.5px] font-black uppercase tracking-wider">
                                                    <th className="py-3 px-3 border-r border-white/15">Thickness (MM)</th>
                                                    <th className="py-3 px-3 border-r border-white/15">Bar Thickness (Top/Bot)</th>
                                                    <th className="py-3 px-3 border-r border-white/15">Mesh Size (MM)</th>
                                                    <th className="py-3 px-3">Panel Size (MM)</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-[#E6ECE7] text-xs sm:text-sm">
                                                {mouldedGratingsSpecs.map((item, i) => (
                                                    <tr key={i} className={`${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAF8]'} hover:bg-[#EFF8F1] transition-colors`}>
                                                        <td className="py-3 px-3 font-extrabold text-[#111812] border-r border-[#E6ECE7]">{item.thicknessMm} mm</td>
                                                        <td className="py-3 px-3 font-medium text-[#374151] border-r border-[#E6ECE7]">{item.barThicknessMm} mm</td>
                                                        <td className="py-3 px-3 font-extrabold text-[#111812] border-r border-[#E6ECE7]">{formatSize(item.meshSizeMm)}</td>
                                                        <td className="py-3 px-3 font-extrabold text-[#1B8036]">{formatSize(item.panelSizeMm)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="text-xs font-black uppercase tracking-wider text-[#111812]">
                                            Available Dimensions in Close Rib (MM)
                                        </h3>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B8036] bg-[#EFF8F1] px-2.5 py-0.5 rounded-full border border-[#1B8036]/20">
                                            38 mm Pitch Series ({filteredGratingDims.length})
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
                                        {filteredGratingDims.map((dim) => (
                                            <div
                                                key={dim}
                                                className="py-2 px-1 text-center rounded-xl border border-[#DCE2DC] bg-[#F8FAF8] hover:bg-[#EFF8F1] hover:border-[#1B8036] text-xs font-extrabold text-[#111812] transition-colors"
                                            >
                                                {dim}
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-[11px] text-[#4B5563] font-medium">
                                        * Custom Dimensions Available On Request
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* RIGHT: Sticky Product Preview + Technical Dimension Diagram Card */}
                    <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
                        <div className="bg-white rounded-3xl border border-[#DCE2DC] shadow-sm p-5 sm:p-6 space-y-5">
                            {/* Title + yellow accent bar */}
                            <div>
                                <h3 className="text-lg sm:text-xl font-black text-[#111812] tracking-tight">
                                    {preview.title}
                                </h3>
                                <span className="block w-10 h-1 bg-[#FFC700] rounded-full mt-2" />
                                <p className="text-xs text-[#4B5563] font-medium mt-2.5 leading-relaxed">
                                    {preview.desc}
                                </p>
                            </div>

                            {/* Photo + SVG Technical Diagram side-by-side */}
                            <div className="grid grid-cols-2 gap-3 items-center py-2">
                                <div className="aspect-square rounded-2xl bg-[#F5F7F5] border border-[#E6ECE7] flex items-center justify-center p-3 overflow-hidden group">
                                    {preview.image ? (
                                        <img
                                            src={preview.image}
                                            alt={preview.title}
                                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 text-center">
                                            <GratingThumbnail />
                                            <span className="text-[10px] font-black uppercase text-[#1B8036]">38 X 38 Mesh</span>
                                        </div>
                                    )}
                                </div>

                                <div className="aspect-square rounded-2xl bg-[#FAFCFA] border border-[#E6ECE7] flex items-center justify-center p-2">
                                    <TechnicalDiagram
                                        shape={activeTab === 'recessed' || activeTab === 'gulley' ? 'square' : subTab}
                                        isHeavy={activeTab === 'heavy'}
                                        isRecessed={activeTab === 'recessed'}
                                        isGulley={activeTab === 'gulley'}
                                        isGrating={activeTab === 'gratings'}
                                    />
                                </div>
                            </div>

                            {/* Primary CTA Row (VIEW GALLERY + GET QUOTE) matching reference */}
                            <div className="grid grid-cols-2 gap-3">
                                <Link
                                    to="/products"
                                    className="h-12 bg-[#1B8036] hover:bg-[#145C27] text-white rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
                                >
                                    <ImageIcon size={15} />
                                    View Gallery
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => openModal()}
                                    className="h-12 bg-[#FFC700] hover:bg-[#e5b300] text-[#111812] rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
                                >
                                    <FileText size={15} />
                                    Get Quote
                                </button>
                            </div>

                            {/* Download Complete Size Chart PDF */}
                            <div className="pt-3 border-t border-[#E6ECE7] flex items-center justify-between gap-2">
                                <a
                                    href={COMPLETE_SIZE_CHART_PDF.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] font-bold text-[#1B8036] hover:underline inline-flex items-center gap-1.5"
                                >
                                    <ExternalLink size={12} />
                                    Open Complete Size PDF
                                </a>
                                <a
                                    href={COMPLETE_SIZE_CHART_PDF.url}
                                    download={COMPLETE_SIZE_CHART_PDF.fileName}
                                    className="text-[11px] font-bold text-[#222C24] hover:text-[#1B8036] inline-flex items-center gap-1"
                                >
                                    <Download size={12} />
                                    Download
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default SizeChart;
