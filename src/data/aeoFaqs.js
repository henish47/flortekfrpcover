// Single source of truth for FLORTEK Phase 2 AEO Frequently Asked Questions.
// Every factual spec references src/data/dimensions.js or verified visible site content.
// sourceStatus values:
// - "verified_product_data": grounded in src/data/dimensions.js / src/pages/Products.jsx
// - "verified_standard": general EN 124 / engineering framework definition
// - "owner_confirmation_pending": business claim/process needing owner document sign-off

export const FAQ_CATEGORIES = [
    "All",
    "About FRP",
    "Products",
    "Sizes",
    "Load Capacities",
    "Installation",
    "Maintenance",
    "Orders & Quotations",
    "Dealers & Distributors",
    "Export Enquiries"
];

export const aeoFaqs = [
    // ── About FRP ──
    {
        id: "what-is-frp-manhole-cover",
        category: "About FRP",
        question: "What is an FRP manhole cover?",
        answer: "An FRP (Fiber Reinforced Plastic / Fibre Reinforced Polymer) manhole cover is a composite drainage or inspection chamber cover made by reinforcing thermosetting resin with glass fibres and structural fillers. It is used as a lightweight, non-corrosive alternative to traditional cast iron, steel, or RCC covers.",
        sourceStatus: "verified_standard",
        links: [{ label: "Browse 88 FRP Products", to: "/products" }]
    },
    {
        id: "what-is-frp-made-of",
        category: "About FRP",
        question: "What is an FRP manhole cover made of?",
        answer: "FRP covers are composed of glass-fibre reinforcement (for tensile and flexural strength) bonded within a thermosetting polymer resin matrix, along with mineral fillers and UV-stabilizing additives. Exact resin grades and reinforcement ratios vary by load rating and manufacturing process.",
        sourceStatus: "verified_standard",
        links: [{ label: "View Load Classes Guide", to: "/blog/b125-vs-c250-vs-d400-load-classes" }]
    },
    {
        id: "are-frp-covers-waterproof",
        category: "About FRP",
        question: "Are FRP manhole covers waterproof and weather-resistant?",
        answer: "Yes, the cured composite material does not absorb water or swell in standing drainage, and UV-stabilized surfaces help resist outdoor sunlight exposure. For odour or watertight sealing around the chamber lip, verify whether the specific model includes a seating gasket.",
        sourceStatus: "verified_standard",
        links: [{ label: "Installation Guide", to: "/installation" }]
    },
    {
        id: "are-frp-covers-corrosion-resistant",
        category: "About FRP",
        question: "Are FRP manhole covers corrosion resistant?",
        answer: "Yes. Unlike cast iron or unprotected steel, FRP does not rust in wet sewer environments, hydrogen sulphide (H2S) gas, coastal salt air, or mild acidic/alkaline runoff. For aggressive industrial chemical streams, confirm resin compatibility with the technical team before ordering.",
        sourceStatus: "verified_standard",
        links: [{ label: "Industrial FRP Covers", to: "/industrial-frp-covers" }]
    },
    {
        id: "are-frp-covers-electrically-insulating",
        category: "About FRP",
        question: "Are FRP covers electrically insulating?",
        answer: "Yes, standard FRP/GRP composites are non-conductive, making them suitable for electrical cable trenches, substations, telecom pull boxes, and solar parks where reducing conductivity risk matters.",
        sourceStatus: "verified_standard",
        links: [{ label: "FRP Cable Trench Covers", to: "/frp-cable-trench-covers" }]
    },
    {
        id: "how-long-do-frp-covers-last",
        category: "About FRP",
        question: "How long do FRP manhole covers last?",
        answer: "FRP covers are engineered for long outdoor service life without rusting. Actual lifespan depends on matching the cover to real traffic loads, proper concrete frame bedding, UV/chemical exposure, and maintenance handling rather than a single universal number of years.",
        sourceStatus: "owner_confirmation_pending",
        links: [{ label: "Installation & Bedding Guide", to: "/installation" }]
    },
    {
        id: "frp-advantages-and-limitations",
        category: "About FRP",
        question: "What are the advantages and limitations of FRP manhole covers?",
        answer: "Key advantages include lower lifting weight than comparable cast iron or RCC lids, zero rust, zero scrap-metal theft value, and non-conductive behaviour. Honest limitations include higher upfront cost than basic local RCC slabs, polymer combustibility considerations in extreme open-heat zones, and strict reliance on correct frame bedding under heavy wheel loads.",
        sourceStatus: "verified_standard",
        links: [
            { label: "FRP vs Cast Iron", to: "/blog/frp-vs-cast-iron-manhole-covers-comparison" },
            { label: "FRP vs RCC", to: "/blog/frp-vs-rcc-manhole-covers" }
        ]
    },

    // ── Products ──
    {
        id: "what-product-categories-flortek-manufactures",
        category: "Products",
        question: "What product categories does FLORTEK offer?",
        answer: "FLORTEK lists 88 product designs across 5 main categories: Light & Medium Duty Manhole Covers (31 designs, 2.5T & 5.0T), Heavy Duty Covers (33 designs, B125 / C250 / D400), Recessed Covers (4 designs, 35 mm & 65 mm depth), Water Gulley Covers (17 designs), and FRP/GRP Moulded Gratings (3 thickness series).",
        sourceStatus: "verified_product_data",
        links: [{ label: "Explore All 88 Designs", to: "/products" }]
    },
    {
        id: "when-to-use-recessed-covers",
        category: "Products",
        question: "When should recessed FRP manhole covers be used?",
        answer: "Recessed covers feature a hollow top tray (35 mm or 65 mm depth in the FLORTEK catalogue) that holds tiles, pavers, or concrete infill. They are used in residential courtyards, lobbies, gardens, and pedestrian plazas where covers should blend visually with the surrounding floor finish.",
        sourceStatus: "verified_product_data",
        links: [{ label: "View Recessed Sizes", to: "/sizes" }]
    },
    {
        id: "what-are-gulley-covers-used-for",
        category: "Products",
        question: "What are FRP water gulley covers used for?",
        answer: "Slotted water gulley covers allow surface rainwater and stormwater to drain into underground chambers while blocking large debris and supporting pedestrian, 2.5T, 5T, or B125 loads depending on the model. FLORTEK offers cover-only and cover-with-frame options.",
        sourceStatus: "verified_product_data",
        links: [{ label: "View Gulley Cover Sizes", to: "/sizes" }]
    },
    {
        id: "what-are-moulded-gratings-used-for",
        category: "Products",
        question: "What are FRP moulded gratings used for?",
        answer: "FRP/GRP moulded gratings are open-grid structural panels (1220 × 3660 mm with 38 × 38 mm mesh in 25 mm, 30 mm, or 38 mm thicknesses in the FLORTEK catalogue) used for walkways, drainage channels, platforms, and corrosion-prone industrial floors.",
        sourceStatus: "verified_product_data",
        links: [{ label: "View Grating Specs", to: "/sizes" }]
    },
    {
        id: "frp-vs-cast-iron",
        category: "Products",
        question: "How do FRP manhole covers compare with cast iron covers?",
        answer: "FRP covers weigh significantly less for easy inspection handling, do not rust in sewer gases, and have zero scrap-metal theft value. Cast iron remains common where very high rigidity or extreme heat tolerance is required and theft is not a concern.",
        sourceStatus: "verified_standard",
        links: [{ label: "Full FRP vs Cast Iron Guide", to: "/blog/frp-vs-cast-iron-manhole-covers-comparison" }]
    },
    {
        id: "frp-vs-rcc",
        category: "Products",
        question: "How do FRP manhole covers compare with RCC concrete covers?",
        answer: "FRP covers resist edge chipping, spalling, and steel rebar corrosion while weighing less than equivalent RCC slabs. Basic precast RCC slabs typically have a lower upfront purchase price and are non-combustible, making them practical for low-budget or high-heat, rarely opened chambers.",
        sourceStatus: "verified_standard",
        links: [{ label: "Full FRP vs RCC Guide", to: "/blog/frp-vs-rcc-manhole-covers" }]
    },
    {
        id: "custom-colors-and-branding",
        category: "Products",
        question: "Are custom sizes or colour options available?",
        answer: "Project-specific sizes, colours, and surface logo/name embossing can be discussed for bulk enquiries. Availability, mould tooling requirements, and minimum order quantities must be confirmed directly with the FLORTEK sales team.",
        sourceStatus: "owner_confirmation_pending",
        links: [{ label: "Request Custom Quote", to: "/contact" }]
    },

    // ── Sizes ──
    {
        id: "outer-frame-vs-clear-opening",
        category: "Sizes",
        question: "What is the difference between outer frame size and clear opening?",
        answer: "Clear opening (inner frame size) is the unobstructed access hole left open when the lid is removed, which must fit inside your chamber opening for safe entry. Outer frame size is the full outside footprint including the concrete-seating flange.",
        sourceStatus: "verified_product_data",
        links: [{ label: "Size Selection Guide", to: "/blog/frp-manhole-cover-size-selection-guide" }]
    },
    {
        id: "size-measurement",
        category: "Sizes",
        question: "How should I measure an existing chamber or replacement cover?",
        answer: "Lift the existing lid and measure: (1) the clear internal opening inside the masonry/RCC chamber, (2) the outer pocket width/length in surrounding pavement if replacing the frame, and (3) frame depth/height if replacing cover-only on an existing frame.",
        sourceStatus: "verified_product_data",
        links: [{ label: "Open Size Chart & PDF", to: "/sizes" }]
    },
    {
        id: "what-standard-sizes-available",
        category: "Sizes",
        question: "Which standard FRP manhole cover sizes does FLORTEK list?",
        answer: "Light/Medium Duty square covers range from 10\" × 10\" (250 × 250 mm) up to 46\" × 46\" (1155 × 1155 mm); rectangular from 9\" × 12\" to 31\" × 42\"; and round from 16\" (400 mm) to 28\" (710 mm). Heavy Duty B125/C250/D400 covers range from 17\" × 17\" up to 44\" × 44\" outer frame.",
        sourceStatus: "verified_product_data",
        links: [
            { label: "Interactive Size Chart", to: "/sizes" },
            { label: "Download 4-Page PDF", to: "/pdfs/flortek-complete-size-chart.pdf", external: true }
        ]
    },
    {
        id: "square-vs-rectangular-vs-round",
        category: "Sizes",
        question: "When should I choose square, rectangular, or round covers?",
        answer: "Square covers align neatly with floor tile grids and residential chambers. Rectangular covers suit elongated trenches, valve chambers, and cable ducts. Round covers are preferred on roads because a circular lid cannot drop into its own circular opening during handling.",
        sourceStatus: "verified_standard",
        links: [{ label: "Size Selection Guide", to: "/blog/frp-manhole-cover-size-selection-guide" }]
    },

    // ── Load Capacities ──
    {
        id: "what-is-b125-load-class",
        category: "Load Capacities",
        question: "What is B125 load classification?",
        answer: "Under EN 124 terminology, B125 represents a 125 kN (~12.5 tonne) static test load class intended for footways, pedestrian areas, car parks, and multi-storey car parking decks. Always verify batch-specific test reports rather than assuming compliance from the class name alone.",
        sourceStatus: "verified_standard",
        links: [{ label: "B125 vs C250 vs D400 Guide", to: "/blog/b125-vs-c250-vs-d400-load-classes" }]
    },
    {
        id: "what-is-c250-load-class",
        category: "Load Capacities",
        question: "What is C250 load classification?",
        answer: "Under EN 124 terminology, C250 represents a 250 kN (~25 tonne) static test load class intended for kerbside channels of roads (up to 0.5 m into the carriageway and 0.2 m into the footway) and light commercial yards.",
        sourceStatus: "verified_standard",
        links: [{ label: "B125 vs C250 vs D400 Guide", to: "/blog/b125-vs-c250-vs-d400-load-classes" }]
    },
    {
        id: "what-is-d400-load-class",
        category: "Load Capacities",
        question: "What is D400 load classification?",
        answer: "Under EN 124 terminology, D400 represents a 400 kN (~40 tonne) static test load class intended for active road carriageways, hard shoulders, logistics lanes, and parking areas accessible to all types of road vehicles.",
        sourceStatus: "verified_standard",
        links: [{ label: "B125 vs C250 vs D400 Guide", to: "/blog/b125-vs-c250-vs-d400-load-classes" }]
    },
    {
        id: "difference-between-2-5t-and-5t",
        category: "Load Capacities",
        question: "What is the difference between 2.5T and 5T covers?",
        answer: "In FLORTEK's Light & Medium Duty catalogue, 2.5T covers suit pedestrian walkways, gardens, and light domestic access, while 5.0T covers offer higher structural reinforcement for residential driveways and light passenger-car movement. For commercial trucks or active roads, specify Heavy Duty B125, C250, or D400 covers after consulting your project engineer.",
        sourceStatus: "verified_product_data",
        links: [{ label: "Compare Sizes & Weights", to: "/sizes" }]
    },
    {
        id: "does-tonnage-equal-en124-certification",
        category: "Load Capacities",
        question: "Does a 25T or 40T rating automatically guarantee EN 124 certification?",
        answer: "No. Nominal tonnage ratings alone do not verify full EN 124 or IS 1726 standard compliance. For municipal or institutional tenders, always request batch-specific third-party static load test reports matching the exact frame and cover size being supplied.",
        sourceStatus: "verified_standard",
        links: [{ label: "Load Class Compliance Note", to: "/blog/b125-vs-c250-vs-d400-load-classes" }]
    },
    {
        id: "which-cover-for-residential-vs-industrial",
        category: "Load Capacities",
        question: "Which cover is suitable for residential, parking, or industrial areas?",
        answer: "Pedestrian gardens and indoor inspection points generally use Light Duty (2.5T). Apartment driveways and parking decks commonly evaluate 5.0T or B125. Kerbside drains evaluate C250, while truck bays, warehouses, and road carriageways evaluate D400. Final selection should be confirmed by the project engineer based on actual axle loads and site conditions.",
        sourceStatus: "verified_standard",
        links: [{ label: "View Applications", to: "/applications" }]
    },

    // ── Installation ──
    {
        id: "how-to-install-frp-manhole-cover",
        category: "Installation",
        question: "How should an FRP manhole cover frame be installed?",
        answer: "Seat the frame flat and level on a solid, fully supported concrete bed so loads transfer directly into the chamber wall rather than flexing the unsupported frame lip. Align flush with finished road or floor level, fill surrounding gaps cleanly with concrete, and allow full curing before opening the area to traffic.",
        sourceStatus: "verified_standard",
        links: [{ label: "Step-by-Step Installation Guide", to: "/installation" }]
    },
    {
        id: "common-installation-mistakes",
        category: "Installation",
        question: "What common installation mistakes should be avoided?",
        answer: "Avoid leaving hollow voids beneath the frame flange, installing the frame tilted or proud of surrounding pavement, driving vehicles over wet uncured concrete, or ordering by outer frame size instead of clear opening.",
        sourceStatus: "verified_standard",
        links: [{ label: "Read Installation Guide", to: "/installation" }]
    },

    // ── Maintenance ──
    {
        id: "how-to-maintain-frp-covers",
        category: "Maintenance",
        question: "How do you maintain FRP manhole covers?",
        answer: "Periodically clear grit, silt, and debris from the frame seating rebate so the lid sits flat without rocking, check lifting keyholes/locking bolts for smooth operation, and inspect surrounding concrete edges for settlement or cracking.",
        sourceStatus: "verified_standard",
        links: [{ label: "Installation & Care Guide", to: "/installation" }]
    },
    {
        id: "do-frp-covers-need-painting",
        category: "Maintenance",
        question: "Do FRP manhole covers require painting or rust treatment?",
        answer: "No. Because FRP does not oxidize like cast iron or steel, routine anti-rust painting is unnecessary. Colour is integrated into the composite surface rather than applied as a rust-prone topcoat.",
        sourceStatus: "verified_standard",
        links: [{ label: "Explore Product Colours", to: "/products" }]
    },

    // ── Orders & Quotations ──
    {
        id: "how-to-request-quotation",
        category: "Orders & Quotations",
        question: "How do I request a quotation from FLORTEK?",
        answer: "Use the 'Get Quote' button on any product card or size table, submit the Contact form, email flortekindustries@gmail.com, or message WhatsApp at +91-8000888620 or +91-9724035200.",
        sourceStatus: "verified_product_data",
        links: [{ label: "Go to Contact Page", to: "/contact" }]
    },
    {
        id: "what-info-needed-for-quote",
        category: "Orders & Quotations",
        question: "What information should I share to get an accurate quotation?",
        answer: "Share the product category (manhole cover, recessed, gulley, or grating), shape, required Clear Opening or Outer Frame size (in inches or mm), intended load class or traffic type, quantity, preferred colour, and delivery city/PIN code.",
        sourceStatus: "verified_product_data",
        links: [{ label: "Check Standard Sizes", to: "/sizes" }]
    },
    {
        id: "does-flortek-supply-bulk-orders",
        category: "Orders & Quotations",
        question: "Does FLORTEK supply bulk orders for builders and contractors?",
        answer: "Yes, FLORTEK handles direct factory enquiries for residential townships, commercial projects, industrial estates, and civil contractors. Confirm current lead times, packaging quantities, and freight terms during quotation.",
        sourceStatus: "owner_confirmation_pending",
        links: [{ label: "Request Bulk Quote", to: "/contact" }]
    },
    {
        id: "where-is-flortek-located",
        category: "Orders & Quotations",
        question: "Where is FLORTEK located and what are its working hours?",
        answer: "Radhe Industrial Zone, Survey No.99/1-2, Plot No.4/37, Veraval Shapar, Rajkot - 360024, Gujarat, India. Working hours: Thursday–Tuesday, 09:00–18:00 IST (Closed Wednesday).",
        sourceStatus: "verified_product_data",
        links: [{ label: "View Contact Details", to: "/contact" }]
    },

    // ── Dealers & Distributors ──
    {
        id: "how-to-become-dealer-distributor",
        category: "Dealers & Distributors",
        question: "How can I become a FLORTEK dealer or distributor?",
        answer: "Submit a dealership enquiry via the Contact page, WhatsApp (+91-8000888620), or email (flortekindustries@gmail.com) with your company name, city/region, current building-material lines, and expected monthly volume. Commercial terms are shared directly by the sales team.",
        sourceStatus: "owner_confirmation_pending",
        links: [{ label: "Contact Sales Team", to: "/contact" }]
    },

    // ── Export Enquiries ──
    {
        id: "does-flortek-export",
        category: "Export Enquiries",
        question: "Does FLORTEK accept international export enquiries?",
        answer: "Yes, international B2B enquiries can be submitted via the Export page or email (flortekindustries@gmail.com). Share destination country/port, required load standard, dimensions, quantities, and packaging preferences so the team can confirm feasibility and documentation.",
        sourceStatus: "owner_confirmation_pending",
        links: [{ label: "Visit Export Page", to: "/frp-cover-exporter" }]
    }
];

export default aeoFaqs;
