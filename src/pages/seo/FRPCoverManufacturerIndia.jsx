import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import {
    Shield,
    Layers,
    Truck,
    Ruler,
    ArrowRight,
    Home,
    Building2,
    Factory,
    CheckCircle2,
    Download,
    MapPin,
    ChevronDown
} from 'lucide-react';
import SEOInquiryForm from '../../components/common/SEOInquiryForm';
import { businessInfo } from '../../data/businessInfo';

const loadRatingRows = [
    {
        duty: 'Light Duty',
        rating: '2.5 T (25 kN)',
        classRef: 'Pedestrian / Light',
        typicalUse: 'Residential lawns, footpaths, garden inspection chambers, walkways',
    },
    {
        duty: 'Medium-Light Duty',
        rating: '5.0 T (50 kN)',
        classRef: 'Light Utility',
        typicalUse: 'Two-wheeler access, light utility yards, residential campuses, gulley drains',
    },
    {
        duty: 'Medium Duty',
        rating: '12.5 T (125 kN)',
        classRef: 'B125',
        typicalUse: 'Car parking areas, private driveways, residential society internal roads',
    },
    {
        duty: 'Heavy Duty',
        rating: '25 T (250 kN)',
        classRef: 'C250',
        typicalUse: 'Kerbside channels, service lanes, petrol pumps, commercial complexes',
    },
    {
        duty: 'Extra Heavy Duty',
        rating: '40 T (400 kN)',
        classRef: 'D400',
        typicalUse: 'Main carriageways, industrial driveways, heavy commercial and highway approaches',
    },
];

const productMatrixRows = [
    {
        category: 'Light & Medium Duty (Square)',
        count: '14 sizes',
        outerRange: '250 × 250 mm to 1155 × 1155 mm',
        clearRange: '200 × 200 mm to 1000 × 1000 mm',
        load: '2.5T / 5T',
    },
    {
        category: 'Light & Medium Duty (Rectangular)',
        count: '12 sizes',
        outerRange: '230 × 300 mm to 785 × 1065 mm',
        clearRange: '165 × 235 mm to 600 × 900 mm',
        load: '2.5T / 5T',
    },
    {
        category: 'Light & Medium Duty (Circular)',
        count: '5 sizes',
        outerRange: '400 mm to 710 mm dia',
        clearRange: '300 mm to 600 mm dia',
        load: '2.5T / 5T',
    },
    {
        category: 'Heavy Duty Covers (Square, Rect, Round)',
        count: '15 chart rows',
        outerRange: '430 × 430 mm to 1110 × 1110 mm',
        clearRange: '300 × 300 mm to 900 × 900 mm',
        load: 'B125 / C250 / D400',
    },
    {
        category: 'Recessed Tile / Paver Covers',
        count: '7 sizes (35 & 65 mm tray)',
        outerRange: '430 × 430 mm to 730 × 730 mm',
        clearRange: '300 × 300 mm to 600 × 600 mm',
        load: '2.5T / 5T',
    },
    {
        category: 'FRP Water Gulley Covers',
        count: '20 sizes (Square & Rect)',
        outerRange: '300 × 300 mm to 580 × 730 mm',
        clearRange: '250 × 250 mm to 450 × 600 mm',
        load: 'Pedestrian to B125',
    },
    {
        category: 'FRP / GRP Moulded Gratings',
        count: '3 thicknesses + 31 rib sizes',
        outerRange: '1220 × 3660 mm panels (38 × 38 mm mesh)',
        clearRange: '25 mm, 30 mm & 38 mm thickness',
        load: 'Project-specific',
    },
];

const showcaseThumbs = [
    {
        title: 'Square 2.5T / 5T',
        src: '/images/thumbs/square-2.5t-240.webp',
        srcSet: '/images/thumbs/square-2.5t-240.webp 240w, /images/thumbs/square-2.5t-480.webp 480w',
        to: '/products',
    },
    {
        title: 'Heavy Duty C250 (25T)',
        src: '/images/thumbs/c250-25t-240.webp',
        srcSet: '/images/thumbs/c250-25t-240.webp 240w, /images/thumbs/c250-25t-480.webp 480w',
        to: '/heavy-duty-frp-covers',
    },
    {
        title: 'Circular B125 (12.5T)',
        src: '/images/thumbs/b125-12.5t-240.webp',
        srcSet: '/images/thumbs/b125-12.5t-240.webp 240w, /images/thumbs/b125-12.5t-480.webp 480w',
        to: '/frp-manhole-covers',
    },
    {
        title: 'Extra Heavy D400 (40T)',
        src: '/images/thumbs/d400-40t-240.webp',
        srcSet: '/images/thumbs/d400-40t-240.webp 240w, /images/thumbs/d400-40t-480.webp 480w',
        to: '/heavy-duty-frp-covers',
    },
    {
        title: 'Water Gulley Cover',
        src: '/images/thumbs/gully-5t-240.webp',
        srcSet: '/images/thumbs/gully-5t-240.webp 240w, /images/thumbs/gully-5t-480.webp 480w',
        to: '/frp-drain-covers',
    },
    {
        title: 'Recessed Tile Cover',
        src: '/images/thumbs/recessed-2.5t-240.webp',
        srcSet: '/images/thumbs/recessed-2.5t-240.webp 240w, /images/thumbs/recessed-2.5t-480.webp 480w',
        to: '/sizes',
    },
];

const indiaFaqs = [
    {
        q: 'What does FLORTEK manufacture in India?',
        a: 'FLORTEK (FLORK INDUTRIES PRIVATE LIMITED), established in 2017 in Shapar Veraval, Rajkot, Gujarat, manufactures FRP/GRP composite manhole covers across 88 catalogued designs, including light/medium duty covers (2.5T & 5T), heavy-duty covers (B125, C250, D400 up to 40T), recessed paver covers (35 mm & 65 mm trays), water gulley covers, and moulded grating panels.',
    },
    {
        q: 'Which FRP manhole cover sizes are available from your Rajkot factory?',
        a: 'Standard clear openings span from 200 × 200 mm (8 × 8 in) up to 1000 × 1000 mm (40 × 40 in) in square light/medium duty, 300 × 300 mm to 900 × 900 mm in heavy-duty classes, 300 mm to 600 mm diameter in circular covers, and 250 × 250 mm to 450 × 600 mm in water gulley covers. Full outer-frame and clear-opening charts are published on our Sizes page.',
    },
    {
        q: 'How do I choose between 2.5T, 5T, B125, C250 and D400 load classes?',
        a: 'Select 2.5T or 5T for pedestrian walkways, gardens, and light residential areas; B125 (12.5T) for car parking and private driveways; C250 (25T) for service lanes, kerbside drains, and petrol pumps; and D400 (40T) for main roads and heavy commercial vehicular zones. Always confirm project-specific load and installation requirements with your structural engineer before ordering.',
    },
    {
        q: 'What details should buyers share to get an accurate factory quotation?',
        a: 'Share the product type (solid manhole, recessed, gulley, or grating), shape, required clear opening or outer frame size (in mm or inches), target load class (2.5T to D400), order quantity, and delivery city or port. Our Rajkot team responds with specifications and dispatch timelines for nationwide Indian supply and export enquiries.',
    },
];

const FRPCoverManufacturerIndia = () => {
    const pageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "FAQPage",
                "mainEntity": indiaFaqs.map((item) => ({
                    "@type": "Question",
                    "name": item.q,
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": item.a,
                    },
                })),
            },
        ],
    };

    return (
        <div className="bg-white min-h-screen pt-24 md:pt-32 pb-20 font-sans">
            <SEO
                title="FRP Manhole Cover Manufacturer India: 88 Designs | FLORTEK"
                description="Direct FRP manhole cover manufacturer in Rajkot, India. Explore 88 designs rated 2.5T to D400 (40T), size charts, recessed & gully covers. Request a quote."
                keywords="FRP manhole cover manufacturer in India, FRP manhole cover manufacturer India, FRP cover manufacturer India, composite manhole cover factory Rajkot, heavy duty FRP cover supplier India, buy manhole covers bulk India, FLORTEK"
                schema={pageSchema}
                canonicalUrl="https://www.flortekfrpcover.com/frp-cover-manufacturer-india"
            />

            {/* Breadcrumb Navigation */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8">
                <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
                    <Link to="/" className="hover:text-[#135E28] flex items-center gap-1 transition-colors">
                        <Home size={12} aria-hidden="true" /> Home
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span className="text-black">FRP Manhole Cover Manufacturer in India</span>
                </nav>
            </div>

            {/* Hero / Answer-First Summary */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 mb-14">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B8036]/10 border border-[#1B8036]/30 text-[#135E28] text-[10px] font-black uppercase tracking-[0.2em] mb-5">
                    <MapPin size={12} aria-hidden="true" /> Est. {businessInfo.established} · Shapar Veraval, Rajkot, Gujarat
                </span>
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-black mb-5 uppercase tracking-tighter leading-tight">
                    FRP Manhole Cover Manufacturer in India
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-neutral-800 max-w-4xl leading-relaxed font-medium">
                    <strong>FLORTEK</strong> ({businessInfo.displayLegalName}) manufactures Fiber Reinforced Polymer (FRP / GRP) manhole covers, recessed paver covers, water gulley covers, and moulded gratings from its factory in Rajkot, Gujarat. Established in {businessInfo.established}, FLORTEK supplies builders, contractors, civil engineers, dealers, and industrial buyers across India across <strong>88 catalogued designs</strong> rated from <strong>2.5T up to D400 (40T)</strong>.
                </p>

                <div className="flex flex-wrap gap-3 mt-7">
                    <Link
                        to="/sizes"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1B8036] hover:bg-[#145C27] text-white font-bold uppercase tracking-wider text-xs rounded-xl transition-colors"
                    >
                        <Ruler size={14} aria-hidden="true" /> Interactive Size Chart
                    </Link>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFC700] hover:bg-[#E6B200] text-[#0B1B3D] font-extrabold uppercase tracking-wider text-xs rounded-xl transition-colors"
                    >
                        Browse All 88 Designs <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <a
                        href="/brochure.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F5F5F5] hover:bg-[#EBEBEB] text-black font-bold uppercase tracking-wider text-xs rounded-xl border border-[#D9D9D9] transition-colors"
                    >
                        <Download size={14} aria-hidden="true" /> Download Brochure PDF
                    </a>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Engineering & Procurement Body */}
                <div className="lg:col-span-8 space-y-14">

                    {/* Product Visual Strip */}
                    <section aria-labelledby="india-showcase-heading" className="space-y-4">
                        <h2 id="india-showcase-heading" className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            Core FRP Composite Product Categories
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {showcaseThumbs.map((item) => (
                                <Link
                                    key={item.title}
                                    to={item.to}
                                    className="group border border-[#D9D9D9] hover:border-[#1B8036] rounded-2xl p-4 bg-white transition-all flex flex-col items-center text-center"
                                >
                                    <div className="w-28 h-28 flex items-center justify-center mb-3">
                                        <img
                                            src={item.src}
                                            srcSet={item.srcSet}
                                            sizes="112px"
                                            alt={`${item.title} by FLORTEK`}
                                            width={112}
                                            height={112}
                                            loading="lazy"
                                            decoding="async"
                                            className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform"
                                        />
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-tight text-black group-hover:text-[#135E28]">
                                        {item.title}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Load Rating Specification Table */}
                    <section aria-labelledby="load-table-heading" className="space-y-4">
                        <h2 id="load-table-heading" className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            FRP Manhole Cover Load Rating Guide
                        </h2>
                        <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                            Selecting the correct load class ensures safe service life and prevents premature cracking or over-specification. Below is the nominal load-rating reference for FLORTEK covers. Confirm project-specific test documentation before final tender submission.
                        </p>
                        <div className="overflow-x-auto border border-[#D9D9D9] rounded-2xl">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead className="bg-[#0B1B3D] text-white text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="p-3.5 font-bold">Duty Tier</th>
                                        <th className="p-3.5 font-bold">Nominal Load</th>
                                        <th className="p-3.5 font-bold">Class Ref</th>
                                        <th className="p-3.5 font-bold">Typical Applications</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E5E7EB]">
                                    {loadRatingRows.map((row) => (
                                        <tr key={row.rating} className="hover:bg-[#F8F9FA]">
                                            <td className="p-3.5 font-bold text-black">{row.duty}</td>
                                            <td className="p-3.5 font-black text-[#135E28] whitespace-nowrap">{row.rating}</td>
                                            <td className="p-3.5 font-bold text-black whitespace-nowrap">{row.classRef}</td>
                                            <td className="p-3.5 text-neutral-800">{row.typicalUse}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-neutral-700">
                            Need a side-by-side comparison of B125, C250, and D400? Read our{' '}
                            <Link to="/blog/b125-vs-c250-vs-d400-load-classes" className="font-bold text-[#135E28] underline hover:text-black">
                                B125 vs C250 vs D400 load classes guide
                            </Link>.
                        </p>
                    </section>

                    {/* Verified Product & Dimension Matrix */}
                    <section aria-labelledby="matrix-heading" className="space-y-4">
                        <h2 id="matrix-heading" className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            Verified Size &amp; Dimension Coverage (mm)
                        </h2>
                        <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                            Every cover order requires matching the <strong>clear opening</strong> (inner chamber passage) rather than only the outer frame size. This summary reflects FLORTEK&apos;s published dimensional charts in millimetres (inch equivalents are included on the{' '}
                            <Link to="/sizes" className="font-bold text-[#135E28] underline hover:text-black">
                                Sizes &amp; PDF Chart page
                            </Link>).
                        </p>
                        <div className="overflow-x-auto border border-[#D9D9D9] rounded-2xl">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                <thead className="bg-[#F5F5F5] text-black uppercase tracking-wider text-[11px]">
                                    <tr>
                                        <th className="p-3 font-black">Product Category</th>
                                        <th className="p-3 font-black">Range</th>
                                        <th className="p-3 font-black">Outer Frame Size</th>
                                        <th className="p-3 font-black">Clear Opening / Spec</th>
                                        <th className="p-3 font-black">Load Rating</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E5E7EB]">
                                    {productMatrixRows.map((row) => (
                                        <tr key={row.category} className="hover:bg-[#F8F9FA]">
                                            <td className="p-3 font-bold text-black">{row.category}</td>
                                            <td className="p-3 text-neutral-800 whitespace-nowrap">{row.count}</td>
                                            <td className="p-3 text-neutral-800">{row.outerRange}</td>
                                            <td className="p-3 text-neutral-800">{row.clearRange}</td>
                                            <td className="p-3 font-bold text-[#135E28] whitespace-nowrap">{row.load}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-neutral-700">
                            Unsure how to measure a replacement chamber? Review our{' '}
                            <Link to="/blog/frp-manhole-cover-size-selection-guide" className="font-bold text-[#135E28] underline hover:text-black">
                                FRP manhole cover size selection guide (mm &amp; inches)
                            </Link>.
                        </p>
                    </section>

                    {/* Manufacturing & Key Advantages */}
                    <section aria-labelledby="why-india-heading" className="space-y-4">
                        <h2 id="why-india-heading" className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            Why Builders &amp; Contractors Source from FLORTEK
                        </h2>
                        <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                            Compared with cast iron and precast concrete, properly selected FRP composite covers address common Indian site challenges—scrap-metal theft on public roads, sewer H2S gas corrosion, heavy crane-assisted lifting, and rust-seized frames. See our{' '}
                            <Link to="/frp-vs-cast-iron-covers" className="font-bold text-[#135E28] underline hover:text-black">
                                FRP vs cast iron comparison
                            </Link>{' '}
                            and{' '}
                            <Link to="/blog/frp-vs-rcc-manhole-covers" className="font-bold text-[#135E28] underline hover:text-black">
                                FRP vs RCC comparison
                            </Link>{' '}
                            for balanced trade-offs including upfront cost and traffic limits.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {[
                                { icon: Shield, title: 'Zero Scrap Value (Anti-Theft)', desc: 'Composite polymer contains no recyclable metal, eliminating common theft risk around public roads and housing societies.' },
                                { icon: Layers, title: 'Corrosion & Moisture Resistance', desc: 'Resists rusting from drainage water, coastal humidity, and sewer gases far better than uncoated metallic lids.' },
                                { icon: Factory, title: 'Rajkot Manufacturing Base', desc: 'Direct factory supply from Radhe Industrial Zone, Shapar Veraval, Rajkot — Gujarat’s established industrial belt.' },
                                { icon: Truck, title: 'Pan-India & Export Enquiries', desc: 'Direct dispatch coordination across Gujarat and major Indian cities, plus palletized export packaging on request.' },
                            ].map((item) => (
                                <div key={item.title} className="p-5 border border-[#D9D9D9] rounded-2xl bg-[#F8F9FA] flex gap-4">
                                    <item.icon className="shrink-0 text-[#135E28] mt-0.5" size={20} aria-hidden="true" />
                                    <div>
                                        <h3 className="font-black text-black text-xs sm:text-sm uppercase tracking-tight">{item.title}</h3>
                                        <p className="text-xs text-neutral-800 mt-1 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* How to Specify & Order Checklist */}
                    <section aria-labelledby="spec-checklist-heading" className="space-y-4">
                        <h2 id="spec-checklist-heading" className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            5-Step Checklist for Bulk &amp; Project Quotations
                        </h2>
                        <ol className="space-y-3 text-sm text-neutral-800">
                            {[
                                'Confirm cover type: solid manhole cover, recessed paver tray (35/65 mm), slotted water gulley, or moulded grating.',
                                'Measure the chamber’s clear opening (inner passage) and verify frame seating clearance on site.',
                                'Match the traffic load class (2.5T, 5T, B125, C250, or D400) to the heaviest expected vehicle axle load.',
                                'Specify site environment notes (chemical exposure, coastal salt air, pedestrian slip resistance, or custom logo embossing).',
                                'Share approximate quantity, delivery city/state, and required dispatch timeline via the quote form or WhatsApp.',
                            ].map((step, i) => (
                                <li key={i} className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E5E7EB] bg-white">
                                    <CheckCircle2 size={18} className="text-[#135E28] shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ol>
                        <div className="flex flex-wrap gap-3 text-xs font-bold text-neutral-700 pt-1">
                            <span>Also review:</span>
                            <Link to="/installation" className="text-[#135E28] underline hover:text-black">
                                Installation &amp; Frame Bedding Guide
                            </Link>
                            <span aria-hidden="true">·</span>
                            <a href="/pdfs/flortek-complete-size-chart.pdf" target="_blank" rel="noopener noreferrer" className="text-[#135E28] underline hover:text-black">
                                4-Page Size Chart PDF
                            </a>
                        </div>
                    </section>

                    {/* Visible FAQ Matching FAQPage JSON-LD */}
                    <section aria-labelledby="india-faq-heading" className="space-y-4 pt-6 border-t border-[#E5E7EB]">
                        <h2 id="india-faq-heading" className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-3">
                            {indiaFaqs.map((item) => (
                                <details
                                    key={item.q}
                                    className="group border border-[#D9D9D9] rounded-2xl bg-white overflow-hidden"
                                >
                                    <summary className="cursor-pointer list-none p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-black hover:bg-[#F8F9FA]">
                                        <span>{item.q}</span>
                                        <ChevronDown size={18} className="shrink-0 text-[#135E28] transition-transform group-open:rotate-180" aria-hidden="true" />
                                    </summary>
                                    <div className="px-4 sm:px-5 pb-5 text-sm text-neutral-800 leading-relaxed border-t border-[#F0F0F0] pt-3">
                                        {item.a}
                                    </div>
                                </details>
                            ))}
                        </div>
                        <p className="text-xs text-neutral-700 pt-2">
                            Looking for more engineering or dealer answers? Visit our{' '}
                            <Link to="/faq" className="font-bold text-[#135E28] underline hover:text-black">
                                centralized FAQ with 34 verified answers
                            </Link>.
                        </p>
                    </section>
                </div>

                {/* Sidebar Column */}
                <aside className="lg:col-span-4 space-y-8">
                    <SEOInquiryForm subject="FRP Manhole Cover Manufacturer India" />

                    {/* Verified Factory Identity Card */}
                    <div className="border border-[#D9D9D9] rounded-3xl p-6 bg-[#F8F9FA] space-y-3 text-xs text-neutral-800">
                        <h3 className="text-sm font-black text-black uppercase tracking-wider flex items-center gap-2">
                            <Building2 size={16} className="text-[#135E28]" aria-hidden="true" /> Factory Details
                        </h3>
                        <p className="font-bold text-black">{businessInfo.brandName} ({businessInfo.displayLegalName})</p>
                        <p>{businessInfo.address.full}</p>
                        <p><strong>Daily Hours:</strong> {businessInfo.openingHours.display}</p>
                        <p>
                            <strong>Phone:</strong>{' '}
                            <a href={businessInfo.phones.primary.href} className="font-bold text-[#135E28] hover:underline">
                                {businessInfo.phones.primary.display}
                            </a>
                            {' / '}
                            <a href={businessInfo.phones.secondary.href} className="font-bold text-[#135E28] hover:underline">
                                {businessInfo.phones.secondary.display}
                            </a>
                        </p>
                        <p>
                            <strong>Email:</strong>{' '}
                            <a href={`mailto:${businessInfo.email}`} className="font-bold text-[#135E28] hover:underline">
                                {businessInfo.email}
                            </a>
                        </p>
                    </div>

                    {/* Related Pages Links */}
                    <div className="border border-[#D9D9D9] rounded-3xl p-6 bg-[#F5F5F5]/40">
                        <h3 className="text-sm font-black text-black uppercase tracking-wider mb-4">Related Solutions</h3>
                        <ul className="space-y-3 text-xs font-bold uppercase tracking-wide">
                            {[
                                { label: 'Manufacturer in Gujarat', to: '/frp-cover-manufacturer-gujarat' },
                                { label: 'FRP Manhole Covers', to: '/frp-manhole-covers' },
                                { label: 'Heavy Duty Covers (D400 / C250)', to: '/heavy-duty-frp-covers' },
                                { label: 'FRP Drain & Gully Covers', to: '/frp-drain-covers' },
                                { label: 'FRP Cable Trench Covers', to: '/frp-cable-trench-covers' },
                                { label: 'FRP Cover Exporter', to: '/frp-cover-exporter' },
                                { label: 'FRP vs Cast Iron Guide', to: '/frp-vs-cast-iron-covers' },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} className="text-neutral-800 hover:text-[#135E28] flex items-center gap-2 transition-colors">
                                        <ArrowRight size={12} className="text-[#135E28]" aria-hidden="true" /> {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default FRPCoverManufacturerIndia;
