import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { seoData } from '../../utils/seoData';

const SEO = ({ title: propTitle, description: propDescription, keywords: propKeywords, type, schema, canonicalUrl }) => {
    const location = useLocation();
    const pathname = location.pathname;
    const siteTitle = "FLORTEK INDUSTRIES PVT. LTD.";
    const domain = "https://www.flortekfrpcover.com";

    // 1. Fetch metadata from centralized database or fall back to props
    const pageMeta = seoData[pathname] || {};
    const seoTitle = pageMeta.title || propTitle || "FRP Manhole Covers Manufacturer | FLORTEK INDUSTRIES PVT. LTD.";
    const seoDescription = pageMeta.description || propDescription || "FLORTEK INDUSTRIES PVT. LTD. is a premier manufacturer of high-quality FRP and composite manhole covers in Rajkot, Gujarat. Built for heavy-duty infrastructure.";
    const seoKeywords = pageMeta.keywords || propKeywords || "FRP Manhole Cover, BMC Manhole Cover, Steel Manhole Cover, Drainage Grating, Flortek";

    // 2. Generate clean self-referencing canonical URL:
    //    - Home: https://www.flortekfrpcover.com/
    //    - Inner pages & blog posts: https://www.flortekfrpcover.com/<slug> (no trailing slash)
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const rawCanonical = canonicalUrl || `${domain}${normalizedPath}`;
    const cleanUrl = (rawCanonical === domain || rawCanonical === `${domain}/`)
        ? `${domain}/`
        : rawCanonical.replace(/\/+$/, '');

    // 3. Build Single Unified Schema @graph
    const graph = [];

    // WebSite Schema
    const websiteSchema = {
        "@type": "WebSite",
        "@id": `${domain}/#website`,
        "url": `${domain}/`,
        "name": "FLORTEK INDUSTRIES PVT. LTD.",
        "description": "Manufacturer of BS EN 124 certified FRP, BMC, and composite manhole covers, drain covers, and gully gratings in Rajkot, Gujarat, India.",
        "publisher": {
            "@id": `${domain}/#organization`
        },
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${domain}/products?search={search_term_string}`
            },
            "query-input": "required name=search_term_string"
        }
    };
    graph.push(websiteSchema);

    // Organization Schema
    const organizationSchema = {
        "@type": ["Organization", "Manufacturer"],
        "@id": `${domain}/#organization`,
        "name": "FLORTEK INDUSTRIES PVT. LTD.",
        "legalName": "FLORTEK INDUSTRIES PVT. LTD.",
        "foundingDate": "2017",
        "url": `${domain}/`,
        "logo": {
            "@type": "ImageObject",
            "@id": `${domain}/#logo`,
            "url": `${domain}/flortek_logo_2.webp`,
            "caption": "FLORTEK INDUSTRIES PVT. LTD."
        },
        "image": {
            "@id": `${domain}/#logo`
        },
        "email": "flortekindustries@gmail.com",
        "telephone": ["+91-8000888620", "+91-9724035200"],
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": "+91-8000888620",
                "email": "flortekindustries@gmail.com",
                "contactType": "sales",
                "areaServed": "IN",
                "availableLanguage": ["English", "Hindi", "Gujarati"]
            },
            {
                "@type": "ContactPoint",
                "telephone": "+91-9724035200",
                "email": "flortekindustries@gmail.com",
                "contactType": "customer service",
                "areaServed": ["IN", "AE", "OM", "SA", "US"],
                "availableLanguage": ["English", "Hindi", "Gujarati"]
            }
        ],
        "knowsAbout": [
            "Fiber Reinforced Plastic (FRP)",
            "Fibre Reinforced Polymer Manhole Covers",
            "Composite Manhole Covers",
            "GRP Inspection Chamber Covers",
            "Light and Medium Duty Covers (2.5T & 5.0T)",
            "Heavy Duty Covers (B125, C250, D400)",
            "Recessed FRP Manhole Covers",
            "FRP Water Gulley Covers",
            "FRP Cable Trench Covers",
            "FRP Moulded Gratings"
        ],
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Radhe Industrial Zone, Survey No.99/1-2, Plot No.4/37, Veraval Shapar",
            "addressLocality": "Rajkot",
            "addressRegion": "Gujarat",
            "postalCode": "360024",
            "addressCountry": "IN"
        },
        "areaServed": [
            "India",
            "Gujarat",
            "Maharashtra",
            "Delhi NCR",
            "Karnataka",
            "Tamil Nadu",
            "Rajasthan",
            "Madhya Pradesh",
            "UAE",
            "Saudi Arabia",
            "Worldwide"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "FRP & Composite Infrastructure Products",
            "itemListElement": [
                {
                    "@type": "OfferCatalog",
                    "name": "FRP Manhole Covers (BS EN 124 Compliant)",
                    "description": "Heavy-duty FRP circular and square manhole covers from 2.5T to 40T load capacity."
                },
                {
                    "@type": "OfferCatalog",
                    "name": "FRP Drain & Gully Gratings",
                    "description": "High-flow composite drainage gratings and gully covers for roads and highways."
                },
                {
                    "@type": "OfferCatalog",
                    "name": "FRP Cable Trench Covers",
                    "description": "Non-conductive electrical and utility trench covers for power substations and industrial plants."
                },
                {
                    "@type": "OfferCatalog",
                    "name": "FRP Recessed Manhole Covers",
                    "description": "35 mm and 65 mm depth recessed composite covers designed for tile, paver, and concrete infill (2.5T & 5.0T)."
                },
                {
                    "@type": "OfferCatalog",
                    "name": "FRP / GRP Moulded Gratings",
                    "description": "25 mm, 30 mm, and 38 mm thick moulded grating panels (1220 x 3660 mm, 38 x 38 mm mesh) with 31 close-rib dimensions."
                }
            ]
        },
        "sameAs": [
            "https://www.youtube.com/@flortekindustries7143",
            "https://wa.me/919724035200",
            "https://www.instagram.com/flortek_frp_manhole_cover"
        ]
    };
    graph.push(organizationSchema);

    // LocalBusiness Schema
    const localBusinessSchema = {
        "@type": "LocalBusiness",
        "@id": `${domain}/#localbusiness`,
        "name": "FLORTEK INDUSTRIES PVT. LTD.",
        "image": `${domain}/flortek_logo_2.webp`,
        "url": `${domain}/`,
        "telephone": ["+91-8000888620", "+91-9724035200"],
        "email": "flortekindustries@gmail.com",
        "priceRange": "$$",
        "currenciesAccepted": "INR, USD",
        "paymentAccepted": "Cash, Credit Card, Bank Transfer, Cheque",
        "hasMap": "https://maps.google.com/?q=22.1509449,70.7968815",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Radhe Industrial Zone, Survey No.99/1-2, Plot No.4/37, Veraval Shapar",
            "addressLocality": "Rajkot",
            "addressRegion": "Gujarat",
            "postalCode": "360024",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 22.1509449,
            "longitude": 70.7968815
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                    "Monday",
                    "Tuesday"
                ],
                "opens": "09:00",
                "closes": "18:00"
            },
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Wednesday",
                "opens": "00:00",
                "closes": "00:00"
            }
        ]
    };
    graph.push(localBusinessSchema);

    // WebPage Schema
    const webpageId = cleanUrl.endsWith('/') ? `${cleanUrl}#webpage` : `${cleanUrl}/#webpage`;
    const webpageSchema = {
        "@type": "WebPage",
        "@id": webpageId,
        "url": cleanUrl,
        "name": seoTitle,
        "description": seoDescription,
        "isPartOf": {
            "@id": `${domain}/#website`
        },
        "publisher": {
            "@id": `${domain}/#organization`
        },
        "author": {
            "@id": `${domain}/#organization`
        },
        "creator": [
            {
                "@type": "Person",
                "name": "Naresh Savaliya",
                "jobTitle": "Co-Founder & Managing Director",
                "worksFor": {
                    "@id": `${domain}/#organization`
                }
            },
            {
                "@type": "Person",
                "name": "Nikunj Savaliya",
                "jobTitle": "Co-Founder & Director",
                "worksFor": {
                    "@id": `${domain}/#organization`
                }
            }
        ],
        "about": [
            {
                "@type": "Thing",
                "name": "Fiber Reinforced Plastic",
                "sameAs": "https://en.wikipedia.org/wiki/Fiber-reinforced_plastic"
            },
            {
                "@type": "Thing",
                "name": "Manhole Cover",
                "sameAs": "https://en.wikipedia.org/wiki/Manhole_cover"
            }
        ],
        "mentions": [
            {
                "@type": "Thing",
                "name": "Manufacturing",
                "sameAs": "https://en.wikipedia.org/wiki/Manufacturing"
            },
            {
                "@type": "Thing",
                "name": "Infrastructure",
                "sameAs": "https://en.wikipedia.org/wiki/Infrastructure"
            },
            {
                "@type": "Thing",
                "name": "Drainage",
                "sameAs": "https://en.wikipedia.org/wiki/Drainage"
            },
            {
                "@type": "Thing",
                "name": "Road Safety",
                "sameAs": "https://en.wikipedia.org/wiki/Road_safety"
            },
            {
                "@type": "Thing",
                "name": "Municipal Engineering",
                "sameAs": "https://en.wikipedia.org/wiki/Municipal_engineering"
            }
        ]
    };

    if (pathname !== '/') {
        webpageSchema.breadcrumb = {
            "@id": `${cleanUrl}#breadcrumb`
        };
    }
    graph.push(webpageSchema);

    // BreadcrumbList Schema (for internal pages)
    if (pathname !== '/') {
        const pathSegments = pathname.split('/').filter(Boolean);
        const breadcrumbElements = [];

        // Step 1: Home
        breadcrumbElements.push({
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `${domain}/`
        });

        // Labels mapping
        const breadcrumbNames = {
            "about": "About Us",
            "products": "Products",
            "sizes": "Size Chart",
            "installation": "Installation",
            "applications": "Applications",
            "reviews": "Reviews",
            "contact": "Contact Us",
            "sitemap": "Sitemap",
            "faq": "FAQ Support",
            "frp-manhole-covers": "FRP Manhole Covers",
            "frp-drain-covers": "FRP Drain Covers",
            "frp-cable-trench-covers": "FRP Cable Trench Covers",
            "heavy-duty-frp-covers": "Heavy Duty FRP Covers",
            "frp-cover-exporter": "FRP Cover Exporter",
            "frp-cover-manufacturer-india": "FRP Cover Manufacturer India",
            "frp-cover-manufacturer-gujarat": "FRP Cover Manufacturer Gujarat",
            "industrial-frp-covers": "Industrial FRP Covers",
            "municipal-frp-covers": "Municipal FRP Covers",
            "frp-vs-cast-iron-covers": "FRP vs Cast Iron Covers",
            "blog": "Blog",
            "top-10-frp-manhole-cover-manufacturers-india": "Top 10 Manufacturers India",
            "best-frp-manhole-covers-industrial-applications": "Industrial Applications",
            "frp-vs-cast-iron-manhole-covers-comparison": "FRP vs Cast Iron Comparison",
            "how-to-choose-right-frp-manhole-cover": "How to Choose FRP Cover",
            "benefits-frp-covers-municipal-projects": "Municipal Benefits",
            "frp-cover-price-guide-india": "FRP Cover Price Guide",
            "heavy-duty-frp-covers-features-applications": "Heavy Duty Features",
            "why-frp-covers-replacing-cast-iron": "Replacing Cast Iron",
            "b125-vs-c250-vs-d400-load-classes": "B125 vs C250 vs D400 Load Classes",
            "frp-manhole-cover-size-selection-guide": "Size Selection Guide",
            "frp-vs-rcc-manhole-covers": "FRP vs RCC Covers"
        };

        let accumulatedPath = "";
        pathSegments.forEach((segment, index) => {
            accumulatedPath += `/${segment}`;
            const label = breadcrumbNames[segment] || segment.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
            breadcrumbElements.push({
                "@type": "ListItem",
                "position": index + 2,
                "name": label,
                "item": `${domain}${accumulatedPath}`
            });
        });

        const breadcrumbSchema = {
            "@type": "BreadcrumbList",
            "@id": `${cleanUrl}#breadcrumb`,
            "itemListElement": breadcrumbElements
        };
        graph.push(breadcrumbSchema);
    }

    // Merge page-specific schemas if passed
    if (schema) {
        let items = [];
        if (schema["@graph"] && Array.isArray(schema["@graph"])) {
            items = schema["@graph"];
        } else if (Array.isArray(schema)) {
            items = schema;
        } else {
            items = [schema];
        }

        items.forEach(item => {
            const itemType = item["@type"];
            // Keep unique custom schemas (like FAQPage, ContactPage, etc.), skip standard/overridden ones
            if (itemType === "FAQPage" || itemType === "ContactPage" || !["WebPage", "BreadcrumbList", "Organization", "LocalBusiness", "WebSite"].includes(itemType)) {
                graph.push(item);
            }
        });
    }

    const finalSchema = {
        "@context": "https://schema.org",
        "@graph": graph
    };

    const ogImage = `${domain}/flortek_logo_2.webp`;

    return (
        <Helmet prioritizeSeoTags>
            {/* Meta tags */}
            <title>{seoTitle}</title>
            <meta name="description" content={seoDescription} />
            {seoKeywords && <meta name="keywords" content={seoKeywords} />}
            <link rel="canonical" href={cleanUrl} />
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

            {/* Local & Geo Targeting for Gujarat & India */}
            <meta name="geo.region" content="IN-GJ" />
            <meta name="geo.placename" content="Rajkot, Gujarat, India" />
            <meta name="geo.position" content="22.150945;70.796882" />
            <meta name="ICBM" content="22.150945, 70.796882" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type || "website"} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={seoTitle} />
            <meta property="og:description" content={seoDescription} />
            <meta property="og:url" content={cleanUrl} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:secure_url" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content={seoTitle} />
            <meta property="og:site_name" content="FLORTEK INDUSTRIES PVT. LTD." />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@flortekfrpcover" />
            <meta name="twitter:creator" content="@flortekfrpcover" />
            <meta name="twitter:title" content={seoTitle} />
            <meta name="twitter:description" content={seoDescription} />
            <meta name="twitter:image" content={ogImage} />

            {/* Structured Schema */}
            <script type="application/ld+json">
                {JSON.stringify(finalSchema)}
            </script>
        </Helmet>
    );
};

export default SEO;
