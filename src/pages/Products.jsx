import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    X,
    SlidersHorizontal,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    FileText,
    Box
} from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import { useModal } from '../context/ModalContext';

const ProductCardSkeleton = () => (
    <div className="bg-white rounded-2xl border border-[#DCE2DC] overflow-hidden h-full flex flex-col animate-pulse">
        <div className="aspect-square bg-[#EEF2EE] relative">
            <div className="absolute top-3 left-3 h-5 w-16 bg-[#DDE4DD] rounded-md" />
        </div>
        <div className="p-4 space-y-3 flex-grow flex flex-col">
            <div className="h-3 w-20 bg-[#E6ECE7] rounded" />
            <div className="h-4 w-4/5 bg-[#DDE4DD] rounded" />
            <div className="space-y-2 pt-2">
                <div className="h-3 w-full bg-[#EEF2EE] rounded" />
                <div className="h-3 w-full bg-[#EEF2EE] rounded" />
                <div className="h-3 w-2/3 bg-[#EEF2EE] rounded" />
            </div>
            <div className="h-10 w-full bg-[#DDE4DD] rounded-xl mt-auto" />
        </div>
    </div>
);

const ProductCard = ({ product, onZoom, onQuote }) => {
    const images = product.images?.length ? product.images : (product.imageUrl ? [product.imageUrl] : []);
    const hasImage = images.length > 0;
    const hasCarousel = images.length > 1;
    const [activeImgIdx, setActiveImgIdx] = useState(0);
    const currentImage = images[activeImgIdx] || images[0];

    const badgeLabel = product.badge || `${product.loadClass.split(' ')[0]} ${product.loadClass.includes('Ton') ? 'Ton' : ''}`.trim();
    const specLoadLabel = product.badge || `${product.loadClass.split(' ')[0]} ${product.loadClass.includes('Ton') ? 'T' : ''}`.trim();
    const primaryInch = product.dimensions.split('/')[0].trim();
    const secondaryMmMatch = product.dimensions.split('/')[1]?.trim();

    const handlePrev = (e) => {
        e.stopPropagation();
        setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setActiveImgIdx((prev) => (prev + 1) % images.length);
    };

    return (
        <div
            className="bg-white rounded-2xl overflow-hidden border border-[#DCE2DC] hover:border-[#1B8036] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col group relative"
        >
            {/* Image container */}
            <div
                onClick={() => hasImage && onZoom(images, activeImgIdx)}
                className={`relative aspect-square overflow-hidden bg-[#F7F9F7] flex items-center justify-center p-4 sm:p-5 group-hover:bg-[#F1F6F2] transition-colors duration-300 border-b border-[#EEF2EE] ${hasImage ? 'cursor-zoom-in' : 'cursor-default'}`}
            >
                {hasImage ? (
                    <>
                        <img
                            src={currentImage}
                            alt={`${product.title} - Flortek Composite FRP Cover${hasCarousel ? ` (View ${activeImgIdx + 1})` : ''}`}
                            title={`${product.title} - Flortek Composite FRP Cover`}
                            loading="lazy"
                            decoding="async"
                            className="w-[88%] h-[88%] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        <span className={`absolute ${hasCarousel ? 'bottom-9' : 'bottom-3'} right-3 bg-[#111812]/80 text-white text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}>
                            Zoom
                        </span>

                        {hasCarousel && (
                            <>
                                {/* Photo Counter Badge */}
                                <span className="absolute top-3 right-3 bg-[#111812]/80 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-xs z-10 pointer-events-none">
                                    {activeImgIdx + 1} / {images.length}
                                </span>

                                {/* Prev / Next Carousel Buttons */}
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    aria-label="Previous product photo"
                                    className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 hover:bg-[#1B8036] text-[#111812] hover:text-white border border-[#DCE2DC] shadow-sm flex items-center justify-center transition-all z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 active:scale-95"
                                >
                                    <ChevronLeft size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    aria-label="Next product photo"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 hover:bg-[#1B8036] text-[#111812] hover:text-white border border-[#DCE2DC] shadow-sm flex items-center justify-center transition-all z-10 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 active:scale-95"
                                >
                                    <ChevronRight size={14} />
                                </button>

                                {/* Carousel Dots */}
                                <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white/90 backdrop-blur-xs px-2 py-1 rounded-full border border-[#DCE2DC] shadow-xs z-10"
                                >
                                    {images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveImgIdx(idx);
                                            }}
                                            aria-label={`View photo ${idx + 1}`}
                                            className={`h-1.5 rounded-full transition-all ${idx === activeImgIdx ? 'w-4 bg-[#1B8036]' : 'w-1.5 bg-black/25 hover:bg-black/50'}`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <div className="w-[86%] h-[86%] rounded-xl border-2 border-dashed border-[#D2DCD3] bg-white/80 flex flex-col items-center justify-center p-3 text-center">
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#1B8036] mb-1">
                            {product.shape}
                        </span>
                        <span className="text-xs sm:text-sm font-black text-[#111812] leading-tight">
                            {primaryInch}
                        </span>
                        {secondaryMmMatch && (
                            <span className="text-[10px] font-semibold text-[#556358] mt-0.5">
                                {secondaryMmMatch}
                            </span>
                        )}
                        <span className="mt-2.5 px-2.5 py-0.5 rounded-full bg-[#EEF3EE] border border-[#D4DDD5] text-[8px] font-black uppercase tracking-widest text-[#3A473C]">
                            Photo Coming Soon
                        </span>
                    </div>
                )}

                {/* Load class badge on top-left */}
                <span className="absolute top-3 left-3 bg-[#1B8036] text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
                    {badgeLabel}
                </span>
            </div>

            {/* Metadata container */}
            <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                    <span className="text-[9px] font-black uppercase tracking-[0.14em] text-[#556358] block mb-1">
                        {product.category}
                    </span>
                    <h3 className="text-[13px] sm:text-sm font-black uppercase text-[#111812] mb-3 line-clamp-2 leading-snug min-h-[2.35rem]">
                        {product.title}
                    </h3>

                    {/* Specs list */}
                    <div className="space-y-1.5 text-[11px] mb-4">
                        <div className="flex justify-between items-center border-b border-[#EEF2EE] pb-1.5 gap-2">
                            <span className="text-[#556358] font-semibold shrink-0">Shape :</span>
                            <span className="font-bold text-[#111812] text-right truncate">{product.shape}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-[#EEF2EE] pb-1.5 gap-2">
                            <span className="text-[#556358] font-semibold shrink-0">Size :</span>
                            <span className="font-bold text-[#111812] text-right truncate" title={product.dimensions}>
                                {primaryInch}
                            </span>
                        </div>
                        <div className="flex justify-between items-center gap-2">
                            <span className="text-[#556358] font-semibold shrink-0">Load Capacity :</span>
                            <span className="font-extrabold text-[#111812] text-right truncate" title={product.loadClass}>
                                {specLoadLabel}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Quote Button */}
                <button
                    type="button"
                    onClick={onQuote}
                    className="w-full h-11 bg-[#1B8036] hover:bg-[#145C27] text-white rounded-xl text-[11px] font-black uppercase tracking-wider transition-all mt-auto flex items-center justify-center gap-2 shadow-xs outline-none active:scale-95 cursor-pointer"
                >
                    <FileText size={14} />
                    Get Quote
                </button>
            </div>
        </div>
    );
};

const Products = () => {
    const [searchParams] = useSearchParams();
    const querySearch = searchParams.get("search") || "";
    const [searchTerm, setSearchTerm] = useState(querySearch);
    const [activeCategory, setActiveCategory] = useState("All Products");
    const [shapeFilter, setShapeFilter] = useState("All");
    const [loadFilter, setLoadFilter] = useState("All");
    const [sizeFilter, setSizeFilter] = useState("All");
    const [photoFilter, setPhotoFilter] = useState("photos-first"); // 'photos-first' | 'with-photos' | 'size-asc' | 'size-desc'
    const [isLoading, setIsLoading] = useState(true);
    const [lightbox, setLightbox] = useState(null); // { images: string[], index: number, title: string }
    const { openModal } = useModal();

    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setIsLoading(false), 400);
        return () => clearTimeout(timer);
    }, []);

    // All structured product designs
    const productsData = [
        {
            id: 1,
            imageUrl: "/images/24 X 36 FRP.PNG",
            images: [
                "/images/24 X 36 FRP.PNG",
                "/images/FRP-24x36-2.5T-FW.png",
                "/images/catalog/FRP-24x36-2.5T-DarkGray.jpg"
            ],
            title: "Rectangular Manhole Cover (24\" x 36\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "24\" x 36\" / 600 x 900 mm"
        },
        {
            id: 2,
            imageUrl: "/images/450 X 600_124B125.PNG",
            title: "FRP B125 Manhole Cover (450 x 900)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "18\" x 36\" / 450 x 900 mm"
        },
        {
            id: 3,
            imageUrl: "/images/750 X 750_C250.PNG",
            title: "FRP C250 Heavy Duty Cover (750 x 750)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "30\" x 30\" / 750 x 750 mm"
        },
        {
            id: 4,
            imageUrl: "/images/750X750_B125_GRAY.png",
            title: "Class B125 Manhole Cover (Gray)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "30\" x 30\" / 750 x 750 mm"
        },
        {
            id: 5,
            imageUrl: "/images/750X750_B125_WHITE.jpg",
            title: "Class B125 Manhole Cover (White)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "30\" x 30\" / 750 x 750 mm"
        },
        {
            id: 6,
            imageUrl: "/images/750X750_C250_GRAY.png",
            title: "Class C250 Heavy Duty Cover (Gray)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "30\" x 30\" / 750 x 750 mm"
        },
        {
            id: 7,
            imageUrl: "/images/750X750_C250_WHITE.png",
            title: "Class C250 Heavy Duty Cover (White)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "30\" x 30\" / 750 x 750 mm"
        },
        {
            id: 8,
            imageUrl: "/images/900 X 900_124_B125.jpeg",
            title: "Class B125 Manhole Cover (900 x 900)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "36\" x 36\" / 900 x 900 mm"
        },
        {
            id: 9,
            imageUrl: "/images/900 X 900_124_C250.PNG",
            title: "Class C250 Heavy Duty Cover (900 x 900)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "36\" x 36\" / 900 x 900 mm"
        },
        {
            id: 10,
            imageUrl: "/images/FRP 400x400 BS En 124_D400.png",
            title: "Class D400 Heavy Duty Cover (400 x 400)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "16\" x 16\" / 400 x 400 mm"
        },
        {
            id: 11,
            imageUrl: "/images/FRP 450x450 BS En 124_D400 GYAY.png",
            title: "Class D400 Heavy Duty Cover (450 x 450)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "18\" x 18\" / 450 x 450 mm"
        },
        {
            id: 12,
            imageUrl: "/images/FRP 600 BS EN_124_B125.png",
            title: "Circular B125 Manhole Cover (600 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "Round 24\" / 600 mm"
        },
        {
            id: 13,
            imageUrl: "/images/FRP 600x600 BS En 124_D400 GRAY.png",
            title: "Class D400 Manhole Cover (Gray)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "24\" x 24\" / 600 x 600 mm"
        },
        {
            id: 14,
            imageUrl: "/images/FRP 600x600 BS En 124_D400.png",
            title: "Class D400 Heavy Duty Cover (600 x 600)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "24\" x 24\" / 600 x 600 mm"
        },
        {
            id: 15,
            imageUrl: "/images/FRP-10x10-2.5T-FW.png",
            title: "Light Duty Square Cover (10\" x 10\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "10\" x 10\" / 250 x 250 mm"
        },
        {
            id: 16,
            imageUrl: "/images/FRP-12x12-2.5T-FW.png",
            title: "Light Duty Square Cover (12\" x 12\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "12\" x 12\" / 300 x 300 mm"
        },
        {
            id: 17,
            imageUrl: "/images/FRP-15x15-2.5T-FW.png",
            title: "Light Duty Square Cover (15\" x 15\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "15\" x 15\" / 380 x 380 mm"
        },
        {
            id: 18,
            imageUrl: "/images/FRP-18x18-2.5T-FW.png",
            title: "Light Duty Square Cover (18\" x 18\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "18\" x 18\" / 450 x 450 mm"
        },
        {
            id: 19,
            imageUrl: "/images/FRP-18x24-2.5T-FW.png",
            title: "Light Duty Rectangle Cover (18\" x 24\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "18\" x 24\" / 450 x 600 mm"
        },
        {
            id: 20,
            imageUrl: "/images/FRP-24x24-2.5T-FW.png",
            title: "Light Duty Square Cover (24\" x 24\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "24\" x 24\" / 600 x 600 mm"
        },
        {
            id: 21,
            imageUrl: "/images/FRP-24x30-2.5T-FW.png",
            images: [
                "/images/FRP-24x30-2.5T-FW.png",
                "/images/catalog/FRP-24x30-5T-Gray.jpg"
            ],
            title: "Light / Medium Rectangle Cover (24\" x 30\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "24\" x 30\" / 600 x 750 mm"
        },
        {
            id: 23,
            imageUrl: "/images/FRP-28x28-2.5T-FW.png",
            title: "Light Duty Square Cover (28\" x 28\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "28\" x 28\" / 700 x 700 mm"
        },
        {
            id: 24,
            imageUrl: "/images/FRP-450x450-B125.png",
            title: "FRP Class B125 Square Cover (450 x 450)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "18\" x 18\" / 450 x 450 mm"
        },
        {
            id: 25,
            imageUrl: "/images/FRP-450x600-BSEN-124-B125.png",
            title: "FRP Class B125 Rectangle Cover (450 x 600)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "18\" x 24\" / 450 x 600 mm"
        },
        {
            id: 26,
            imageUrl: "/images/GULLY  COVER - 18X18-GRAY.png",
            title: "Gulley Drain Cover - Gray (18\" x 18\")",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "Light Duty (Pedestrian)",
            dimensions: "18\" x 18\" / 450 x 450 mm"
        },
        {
            id: 27,
            imageUrl: "/images/GULLY COVER - 12X12-GRAY.png",
            title: "Gulley Drain Cover - Gray (12\" x 12\")",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "Light Duty (Pedestrian)",
            dimensions: "12\" x 12\" / 300 x 300 mm"
        },
        {
            id: 28,
            imageUrl: "/images/GULLY COVER-5T-500x500-GRAY.png",
            title: "FRP Gulley Cover 5T (500 x 500)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "5 Ton (Medium Duty)",
            dimensions: "20\" x 20\" / 500 x 500 mm"
        },
        {
            id: 29,
            imageUrl: "/images/circular/Round 24 5T.jpg.jpeg",
            images: [
                "/images/circular/Round 24 5T.jpg.jpeg",
                "/images/catalog/FRP-Round-24-5T-White.jpg",
                "/images/catalog/FRP-Round-24-2.5T-White.jpg",
                "/images/catalog/FRP-Round-24-2.5T-StudioWhite.jpg",
                "/images/catalog/FRP-Round-24-2.5T-LightGray.jpg",
                "/images/catalog/FRP-Round-24-2.5T-Black.jpg"
            ],
            title: "Light / Medium Round Cover (24\" / 600 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "Round 24\" / 600 mm"
        },
        {
            id: 30,
            imageUrl: "/images/recessed/RECESS COVER _ 450X450_2.5T_GRAY.jpg",
            title: "Recessed Tile/Manhole Cover (450 x 450)",
            category: "Recessed Covers",
            shape: "Square",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "18\" x 18\" / 450 x 450 mm"
        },
        {
            id: 31,
            imageUrl: "/images/watergully/GULLY COVER _300X600_5T_GRAY.png",
            title: "Water Gulley Cover 5T (300 x 600)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "5 Ton (Medium Duty)",
            dimensions: "12\" x 24\" / 300 x 600 mm"
        },
        {
            id: 32,
            imageUrl: "/images/FRP-31x42-2.5T-FW.jpg",
            images: [
                "/images/FRP-31x42-2.5T-FW.jpg",
                "/images/31X42_2.5T_Gray.png",
                "/images/catalog/FRP-31x42-2.5T-DarkGray.jpg"
            ],
            title: "FRP Rectangular Manhole Cover (31\" x 42\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton (Light Duty)",
            dimensions: "31\" x 42\" / 785 x 1065 mm"
        },
        {
            id: 33,
            imageUrl: "/images/FRP-300x300-B125.jpg",
            title: "FRP Class B125 Square Cover (300 x 300)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "12\" x 12\" / 300 x 300 mm"
        },
        // --- Existing unused images in public/images ---
        {
            id: 34,
            imageUrl: "/images/FRP-750x750-D400-FLORTEK.jpg",
            title: "Class D400 Heavy Duty Cover (750 x 750)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "30\" x 30\" / 750 x 750 mm"
        },
        // --- Light & Medium Duty Square Covers ---
        {
            id: 36,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Square Cover (20\" x 20\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "20\" x 20\" / 500 x 500 mm (Clear 380 x 380)"
        },
        {
            id: 37,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Square Cover (21\" x 21\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "21\" x 21\" / 535 x 535 mm (Clear 450 x 450)"
        },
        {
            id: 38,
            imageUrl: "/images/catalog/FRP-26x26-2.5T-Gray.jpg",
            title: "Light / Medium Square Cover (26\" x 26\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "26\" x 26\" / 660 x 660 mm (Clear 560 x 560)"
        },
        {
            id: 39,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Square Cover (30\" x 30\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "30\" x 30\" / 750 x 750 mm (Clear 660 x 660)"
        },
        {
            id: 40,
            imageUrl: "/images/catalog/FRP-32x32-2.5T-Gray.jpg",
            title: "Light / Medium Square Cover (32\" x 32\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "32\" x 32\" / 800 x 800 mm (Clear 700 x 700)"
        },
        {
            id: 41,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Square Cover (36\" x 36\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "36\" x 36\" / 900 x 900 mm (Clear 750 x 750)"
        },
        {
            id: 42,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Square Cover (42\" x 42\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "42\" x 42\" / 1070 x 1070 mm (Clear 900 x 900)"
        },
        {
            id: 43,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Square Cover (46\" x 46\")",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "46\" x 46\" / 1155 x 1155 mm (Clear 1000 x 1000)"
        },
        // --- Light & Medium Duty Rectangle Covers ---
        {
            id: 44,
            imageUrl: "/images/catalog/FRP-9x12-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (9\" x 12\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "9\" x 12\" / 230 x 300 mm (Clear 165 x 235)"
        },
        {
            id: 45,
            imageUrl: "/images/catalog/FRP-12x15-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (12\" x 15\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "12\" x 15\" / 300 x 380 mm (Clear 230 x 300)"
        },
        {
            id: 46,
            imageUrl: "/images/catalog/FRP-12x18-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (12\" x 18\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "12\" x 18\" / 300 x 450 mm (Clear 230 x 390)"
        },
        {
            id: 47,
            imageUrl: "/images/catalog/FRP-12x24-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (12\" x 24\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "12\" x 24\" / 300 x 600 mm (Clear 230 x 510)"
        },
        {
            id: 48,
            imageUrl: "/images/catalog/FRP-21x28-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (21\" x 28\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "21\" x 28\" / 535 x 700 mm (Clear 450 x 600)"
        },
        {
            id: 49,
            imageUrl: "/images/catalog/FRP-18x36-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (18\" x 36\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "18\" x 36\" / 450 x 900 mm (Clear 350 x 800)"
        },
        {
            id: 50,
            imageUrl: "/images/catalog/FRP-30x36-2.5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (30\" x 36\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "30\" x 36\" / 750 x 900 mm (Clear 660 x 750)"
        },
        {
            id: 51,
            imageUrl: "/images/catalog/FRP-24x42-5T-Gray.jpg",
            title: "Light / Medium Rectangle Cover (24\" x 42\")",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "24\" x 42\" / 600 x 1065 mm (Clear 450 x 900)"
        },
        // --- Light & Medium Duty Round Covers ---
        {
            id: 52,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Light / Medium Round Cover (16\" / 400 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "Round 16\" / 400 mm (Clear 300 mm)"
        },
        {
            id: 53,
            imageUrl: "/images/catalog/FRP-Round-18-5T-Gray.jpg",
            images: [
                "/images/catalog/FRP-Round-18-5T-Gray.jpg",
                "/images/catalog/FRP-Round-18-2.5T-White.jpg",
                "/images/catalog/FRP-Round-18-5T-StudioGray.jpg",
                "/images/catalog/FRP-Round-18-5T-Black.jpg"
            ],
            title: "Light / Medium Round Cover (18\" / 450 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "Round 18\" / 450 mm (Clear 350 mm)"
        },
        {
            id: 54,
            imageUrl: "/images/catalog/FRP-Round-20-5T-White.jpg",
            images: [
                "/images/catalog/FRP-Round-20-5T-White.jpg",
                "/images/catalog/FRP-Round-20-2.5T-Gray.jpg",
                "/images/catalog/FRP-Round-20-5T-StudioWhite.jpg",
                "/images/catalog/FRP-Round-20-5T-Cream.jpg",
                "/images/catalog/FRP-Round-20-2.5T-Black.jpg"
            ],
            title: "Light / Medium Round Cover (20\" / 500 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "Round 20\" / 500 mm (Clear 400 mm)"
        },
        {
            id: 55,
            imageUrl: "/images/catalog/FRP-Round-28-5T-White.jpg",
            images: [
                "/images/catalog/FRP-Round-28-5T-White.jpg",
                "/images/catalog/FRP-Round-28-5T-DarkGray.jpg",
                "/images/catalog/FRP-Round-28-5T-StudioWhite.jpg"
            ],
            title: "Light / Medium Round Cover (28\" / 710 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "Round 28\" / 710 mm (Clear 600 mm)"
        },
        // --- Heavy Duty Missing Classes & Sizes (Image Pending) ---
        {
            id: 56,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class C250 Heavy Duty Cover (300 x 300)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "12\" x 12\" / 300 x 300 mm (Outer 430 x 430)"
        },
        {
            id: 57,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class D400 Heavy Duty Cover (300 x 300)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "12\" x 12\" / 300 x 300 mm (Outer 430 x 430)"
        },
        {
            id: 58,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class C250 Heavy Duty Cover (450 x 450)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "18\" x 18\" / 450 x 450 mm (Outer 600 x 600)"
        },
        {
            id: 59,
            imageUrl: "/images/600X600 B125 Gray.png",
            title: "Class B125 Heavy Duty Cover - Gray (600 x 600)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "24\" x 24\" / 600 x 600 mm (Outer 760 x 760)"
        },
        {
            id: 91,
            imageUrl: "/images/600 X 600 B125 White.png",
            title: "Class B125 Heavy Duty Cover - White (600 x 600)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "24\" x 24\" / 600 x 600 mm (Outer 760 x 760)"
        },
        {
            id: 60,
            imageUrl: "/images/600X600 C250 Gray.png",
            title: "Class C250 Heavy Duty Cover (600 x 600)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "25 Ton (Class C250)",
            dimensions: "24\" x 24\" / 600 x 600 mm (Outer 760 x 760)"
        },
        {
            id: 61,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class D400 Heavy Duty Cover (900 x 900)",
            category: "Manhole Covers",
            shape: "Square",
            loadClass: "40 Ton (Class D400)",
            dimensions: "36\" x 36\" / 900 x 900 mm (Outer 1110 x 1110)"
        },
        {
            id: 62,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class C250 Heavy Duty Cover (450 x 600)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "25 Ton (Class C250)",
            dimensions: "18\" x 24\" / 450 x 600 mm (Outer 630 x 780)"
        },
        {
            id: 63,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class D400 Heavy Duty Cover (450 x 600)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "40 Ton (Class D400)",
            dimensions: "18\" x 24\" / 450 x 600 mm (Outer 630 x 780)"
        },
        {
            id: 65,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class C250 Heavy Duty Cover (450 x 900)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "25 Ton (Class C250)",
            dimensions: "18\" x 36\" / 450 x 900 mm (Outer 630 x 1080)"
        },
        {
            id: 66,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class D400 Heavy Duty Cover (450 x 900)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "40 Ton (Class D400)",
            dimensions: "18\" x 36\" / 450 x 900 mm (Outer 630 x 1080)"
        },
        {
            id: 67,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class B125 Heavy Duty Cover (600 x 900)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "24\" x 36\" / 600 x 900 mm (Outer 780 x 1080)"
        },
        {
            id: 68,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class C250 Heavy Duty Cover (600 x 900)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "25 Ton (Class C250)",
            dimensions: "24\" x 36\" / 600 x 900 mm (Outer 780 x 1080)"
        },
        {
            id: 69,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class D400 Heavy Duty Cover (600 x 900)",
            category: "Manhole Covers",
            shape: "Rectangle",
            loadClass: "40 Ton (Class D400)",
            dimensions: "24\" x 36\" / 600 x 900 mm (Outer 780 x 1080)"
        },
        {
            id: 70,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Circular C250 Heavy Duty Cover (600 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "25 Ton (Class C250)",
            dimensions: "Round 24\" / 600 mm (Outer 780 mm)"
        },
        {
            id: 71,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Circular D400 Heavy Duty Cover (600 mm)",
            category: "Manhole Covers",
            shape: "Round",
            loadClass: "40 Ton (Class D400)",
            dimensions: "Round 24\" / 600 mm (Outer 780 mm)"
        },
        // --- Missing Recessed Covers (Image Pending) ---
        {
            id: 72,
            imageUrl: "/images/recessed/RECESS COVER_300X300_2.5T_GRAY.jpg",
            title: "Recessed Tile/Manhole Cover (300 x 300)",
            category: "Recessed Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (35 & 65 mm)",
            badge: "2.5T / 5T",
            dimensions: "12\" x 12\" / 300 x 300 mm (Outer 430 x 430)"
        },
        {
            id: 73,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Recessed Tile/Manhole Cover (600 x 600)",
            category: "Recessed Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (35 & 65 mm)",
            badge: "2.5T / 5T",
            dimensions: "24\" x 24\" / 600 x 600 mm (Outer 760 / 730)"
        },
        {
            id: 74,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Recessed Tile/Manhole Cover (750 x 750)",
            category: "Recessed Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (35 mm Depth)",
            badge: "2.5T / 5T",
            dimensions: "30\" x 30\" / 750 x 750 mm (Outer 915 x 915)"
        },
        // --- Missing Water Gulley Covers (Image Pending) ---
        {
            id: 75,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Pedestrian Gulley Cover (550 x 550)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "Light Duty (Pedestrian)",
            badge: "Pedestrian",
            dimensions: "22\" x 22\" / 550 x 550 mm (Clear 450 x 450)"
        },
        {
            id: 76,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Pedestrian Gulley Cover (380 x 680)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "Light Duty (Pedestrian)",
            badge: "Pedestrian",
            dimensions: "15\" x 27\" / 380 x 680 mm (Clear 250 x 560)"
        },
        {
            id: 77,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Pedestrian Gulley Cover (500 x 660)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "Light Duty (Pedestrian)",
            badge: "Pedestrian",
            dimensions: "20\" x 26\" / 500 x 660 mm (Clear 380 x 535)"
        },
        {
            id: 78,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Water Gulley Cover 2.5T/5T (430 x 430)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "17\" x 17\" / 430 x 430 mm (Clear 300 x 300)"
        },
        {
            id: 79,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Water Gulley Cover 2.5T/5T (575 x 575)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "23\" x 23\" / 575 x 575 mm (Clear 450 x 450)"
        },
        {
            id: 80,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Water Gulley Cover 2.5T/5T (745 x 745)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "30\" x 30\" / 745 x 745 mm (Clear 600 x 600)"
        },
        {
            id: 81,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Water Gulley Cover 2.5T/5T (370 x 770)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "15\" x 30\" / 370 x 770 mm (Clear 240 x 640)"
        },
        {
            id: 82,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Water Gulley Cover 2.5T/5T (580 x 730)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "2.5 Ton / 5 Ton (Light & Medium)",
            badge: "2.5T / 5T",
            dimensions: "23\" x 29\" / 580 x 730 mm (Clear 450 x 600)"
        },
        {
            id: 83,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class B125 Water Gulley Cover (420 x 420)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "17\" x 17\" / 420 x 420 mm (Clear 300 x 300)"
        },
        {
            id: 84,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class B125 Water Gulley Cover (600 x 600)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "24\" x 24\" / 600 x 600 mm (Clear 450 x 450)"
        },
        {
            id: 85,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class B125 Water Gulley Cover (780 x 780)",
            category: "Gulley Covers",
            shape: "Square",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "30\" x 30\" / 780 x 780 mm (Clear 600 x 600)"
        },
        {
            id: 86,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class B125 Water Gulley Cover (370 x 770)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "15\" x 30\" / 370 x 770 mm (Clear 240 x 640)"
        },
        {
            id: 87,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "Class B125 Water Gulley Cover (580 x 730)",
            category: "Gulley Covers",
            shape: "Rectangle",
            loadClass: "12.5 Ton (Class B125)",
            dimensions: "23\" x 29\" / 580 x 730 mm (Clear 450 x 600)"
        },
        // --- FRP/GRP Moulded Gratings (Image Pending) ---
        {
            id: 88,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "FRP/GRP Moulded Grating (25 mm Thick)",
            category: "Moulded Gratings",
            shape: "Panel (38x38 Mesh)",
            loadClass: "25 mm Thickness (Industrial)",
            badge: "25 mm",
            dimensions: "1220 x 3660 mm / Close Rib 83–1223 mm"
        },
        {
            id: 89,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "FRP/GRP Moulded Grating (30 mm Thick)",
            category: "Moulded Gratings",
            shape: "Panel (38x38 Mesh)",
            loadClass: "30 mm Thickness (Industrial)",
            badge: "30 mm",
            dimensions: "1220 x 3660 mm / Close Rib 83–1223 mm"
        },
        {
            id: 90,
            imageUrl: null, // TODO: Upload image and set "/images/..."
            title: "FRP/GRP Moulded Grating (38 mm Thick)",
            category: "Moulded Gratings",
            shape: "Panel (38x38 Mesh)",
            loadClass: "38 mm Thickness (Heavy Industrial)",
            badge: "38 mm",
            dimensions: "1220 x 3660 mm / Close Rib 83–1223 mm"
        }
    ];

    // Normalize text so "600 x 600", "600x600", "24\"", "gully/gulley", "40t/40 ton/d400" all match seamlessly
    const normalizeText = (text = "") =>
        text
            .toLowerCase()
            .replace(/["']/g, "")
            .replace(/\s*x\s*/g, "x")
            .replace(/[-_/(),]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    const buildSearchHaystack = (product) => {
        const raw = `${product.title} ${product.category} ${product.shape} ${product.loadClass} ${product.dimensions} ${product.badge || ""}`;
        const norm = normalizeText(raw);
        const extras = [];
        if (norm.includes("gulley")) extras.push("gully drain grate storm water");
        if (norm.includes("round")) extras.push("circular dia diameter");
        if (norm.includes("rectangle")) extras.push("rect rectangular trench");
        if (norm.includes("recessed")) extras.push("recess tile paver");
        if (norm.includes("grating")) extras.push("gratings mesh panel walkway platform");
        if (norm.includes("2.5 ton") || norm.includes("2.5t")) extras.push("2.5t a15 light duty");
        if (norm.includes("5 ton") || norm.includes("5t")) extras.push("5t 5.0t medium duty");
        if (norm.includes("12.5 ton") || norm.includes("b125")) extras.push("12.5t b125 heavy");
        if (norm.includes("25 ton") || norm.includes("c250")) extras.push("25t c250 heavy");
        if (norm.includes("40 ton") || norm.includes("d400")) extras.push("40t d400 heavy highway");
        if (norm.includes("pedestrian")) extras.push("light duty pedestrian two wheeler");
        return `${norm} ${raw.toLowerCase()} ${extras.join(" ")}`;
    };

    const matchesCategoryGroup = (product, cat) => {
        if (cat === "All Products") return true;
        if (cat === "Heavy Duty") {
            return (
                product.category === "Manhole Covers" &&
                (product.loadClass.includes("B125") ||
                    product.loadClass.includes("C250") ||
                    product.loadClass.includes("D400") ||
                    product.title.toLowerCase().includes("heavy duty"))
            );
        }
        if (cat === "Manhole Covers") {
            return (
                product.category === "Manhole Covers" &&
                (product.loadClass.startsWith("2.5 Ton") || product.loadClass.startsWith("5 Ton"))
            );
        }
        return product.category === cat;
    };

    const matchesShapeFilter = (product, shape) => {
        if (shape === "All") return true;
        if (shape === "Panel") return product.shape.toLowerCase().includes("panel");
        return product.shape.toLowerCase() === shape.toLowerCase();
    };

    const matchesLoadFilter = (product, load) => {
        if (load === "All") return true;
        const lc = product.loadClass.toLowerCase();
        if (load === "Pedestrian") return lc.includes("pedestrian");
        if (load === "2.5T") return lc.includes("2.5 ton");
        if (load === "5T") return lc.includes("5 ton");
        if (load === "B125") return lc.includes("b125");
        if (load === "C250") return lc.includes("c250");
        if (load === "D400") return lc.includes("d400");
        if (load === "Gratings") return product.category === "Moulded Gratings";
        return true;
    };

    const matchesSearchQuery = (product, query) => {
        const cleaned = normalizeText(query);
        if (!cleaned) return true;
        const tokens = cleaned.split(" ").filter(Boolean);
        const haystack = buildSearchHaystack(product);
        return tokens.every((token) => {
            if (/^\d/.test(token)) {
                const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                return new RegExp(`(?:^|[^0-9.])${escaped}`).test(haystack);
            }
            return haystack.includes(token);
        });
    };

    const extractPrimaryMm = (dimensions = "") => {
        const match = dimensions.match(/(\d+)\s*x\s*(\d+)\s*mm/i) || dimensions.match(/\/\s*(\d+)\s*mm/i) || dimensions.match(/(\d+)\s*mm/i);
        return match ? parseInt(match[1], 10) : 9999;
    };

    const sizeOptions = useMemo(() => {
        const set = new Set();
        productsData.forEach((p) => {
            const label = p.dimensions.split('/')[0].trim();
            if (label) set.add(label);
        });
        return Array.from(set).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    }, []);

    const matchesSizeFilter = (product, sizeVal) => {
        if (sizeVal === "All") return true;
        return product.dimensions.split('/')[0].trim() === sizeVal;
    };

    const filteredProducts = useMemo(() => {
        const list = productsData.filter((product) => {
            if (!matchesCategoryGroup(product, activeCategory)) return false;
            if (!matchesShapeFilter(product, shapeFilter)) return false;
            if (!matchesLoadFilter(product, loadFilter)) return false;
            if (!matchesSizeFilter(product, sizeFilter)) return false;
            if (photoFilter === "with-photos" && !product.imageUrl && !product.images?.length) return false;
            return matchesSearchQuery(product, searchTerm);
        });

        const normQuery = normalizeText(searchTerm);
        return [...list].sort((a, b) => {
            // Boost exact title/dimension match when searching
            if (normQuery) {
                const aExact = normalizeText(a.title).includes(normQuery) || normalizeText(a.dimensions).includes(normQuery);
                const bExact = normalizeText(b.title).includes(normQuery) || normalizeText(b.dimensions).includes(normQuery);
                if (aExact !== bExact) return aExact ? -1 : 1;
            }
            if (photoFilter === "photos-first") {
                const aHas = Boolean(a.imageUrl || a.images?.length);
                const bHas = Boolean(b.imageUrl || b.images?.length);
                if (aHas !== bHas) return aHas ? -1 : 1;
            }
            if (photoFilter === "size-asc") {
                return extractPrimaryMm(a.dimensions) - extractPrimaryMm(b.dimensions);
            }
            if (photoFilter === "size-desc") {
                return extractPrimaryMm(b.dimensions) - extractPrimaryMm(a.dimensions);
            }
            return a.id - b.id;
        });
    }, [activeCategory, shapeFilter, loadFilter, sizeFilter, photoFilter, searchTerm]);

    // Count matches across all categories when user searches inside a specific category tab
    const globalSearchCount = useMemo(() => {
        if (!searchTerm.trim() || activeCategory === "All Products") return 0;
        return productsData.filter(
            (product) =>
                matchesShapeFilter(product, shapeFilter) &&
                matchesLoadFilter(product, loadFilter) &&
                matchesSizeFilter(product, sizeFilter) &&
                matchesSearchQuery(product, searchTerm)
        ).length;
    }, [searchTerm, activeCategory, shapeFilter, loadFilter, sizeFilter]);

    const categoryCounts = useMemo(() => {
        const categories = ["All Products", "Manhole Covers", "Heavy Duty", "Recessed Covers", "Gulley Covers", "Moulded Gratings"];
        const counts = {};
        categories.forEach((cat) => {
            counts[cat] = productsData.filter((p) => matchesCategoryGroup(p, cat)).length;
        });
        return counts;
    }, []);

    const hasActiveFilters =
        activeCategory !== "All Products" ||
        shapeFilter !== "All" ||
        loadFilter !== "All" ||
        sizeFilter !== "All" ||
        photoFilter !== "photos-first" ||
        searchTerm.trim() !== "";

    const resetAllFilters = () => {
        setActiveCategory("All Products");
        setShapeFilter("All");
        setLoadFilter("All");
        setSizeFilter("All");
        setPhotoFilter("photos-first");
        setSearchTerm("");
    };

    const productsSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ItemList",
                "name": "FLORTEK FRP Manhole Covers & Drainage Gratings Catalog",
                "description": "Full product catalog of BS EN 124 certified FRP and composite covers manufactured by FLORTEK INDUSTRIES.",
                "numberOfItems": 5,
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "item": {
                            "@type": "Product",
                            "name": "FRP Square Manhole Covers (18x18, 24x24, 600x600mm)",
                            "description": "Heavy-duty FRP square manhole covers tested to BS EN 124 standards for municipal sewer chambers, commercial pavements, and residential developments.",
                            "image": "https://www.flortekfrpcover.com/images/square/FRP-24x24-2.5T-FW.png",
                            "brand": { "@type": "Brand", "name": "FLORTEK" },
                            "manufacturer": { "@type": "Organization", "name": "FLORTEK INDUSTRIES PVT. LTD." },
                            "offers": {
                                "@type": "AggregateOffer",
                                "priceCurrency": "INR",
                                "lowPrice": "1100",
                                "highPrice": "12000",
                                "offerCount": "12",
                                "availability": "https://schema.org/InStock"
                            }
                        }
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "item": {
                            "@type": "Product",
                            "name": "FRP Circular Manhole Covers (18\", 24\", 600mm Diameter)",
                            "description": "Precision-engineered circular composite covers for deep inspection shafts, storm drains, and municipal pipelines. Anti-theft and corrosion resistant.",
                            "image": "https://www.flortekfrpcover.com/images/circular/Round%2024%205T.jpg.jpeg",
                            "brand": { "@type": "Brand", "name": "FLORTEK" },
                            "manufacturer": { "@type": "Organization", "name": "FLORTEK INDUSTRIES PVT. LTD." },
                            "offers": {
                                "@type": "AggregateOffer",
                                "priceCurrency": "INR",
                                "lowPrice": "1250",
                                "highPrice": "14500",
                                "offerCount": "8",
                                "availability": "https://schema.org/InStock"
                            }
                        }
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "item": {
                            "@type": "Product",
                            "name": "Heavy Duty FRP Covers Class D400 (40 Ton) & C250 (25 Ton)",
                            "description": "High-load traffic-rated composite covers built to withstand articulated heavy truck transit on highways, container depots, and bus terminals.",
                            "image": "https://www.flortekfrpcover.com/images/circular/FRP%20600%20BS%20EN_124_B125.png",
                            "brand": { "@type": "Brand", "name": "FLORTEK" },
                            "manufacturer": { "@type": "Organization", "name": "FLORTEK INDUSTRIES PVT. LTD." },
                            "offers": {
                                "@type": "AggregateOffer",
                                "priceCurrency": "INR",
                                "lowPrice": "3500",
                                "highPrice": "22000",
                                "offerCount": "6",
                                "availability": "https://schema.org/InStock"
                            }
                        }
                    },
                    {
                        "@type": "ListItem",
                        "position": 4,
                        "item": {
                            "@type": "Product",
                            "name": "FRP Drainage Gratings & Water Gully Covers",
                            "description": "Storm water drainage grates featuring anti-clogging vertical flow slots, skid-proof ribbed surface, and chemical resistance.",
                            "image": "https://www.flortekfrpcover.com/images/square/FRP-18x18-2.5T-FW.png",
                            "brand": { "@type": "Brand", "name": "FLORTEK" },
                            "manufacturer": { "@type": "Organization", "name": "FLORTEK INDUSTRIES PVT. LTD." },
                            "offers": {
                                "@type": "AggregateOffer",
                                "priceCurrency": "INR",
                                "lowPrice": "950",
                                "highPrice": "8500",
                                "offerCount": "10",
                                "availability": "https://schema.org/InStock"
                            }
                        }
                    },
                    {
                        "@type": "ListItem",
                        "position": 5,
                        "item": {
                            "@type": "Product",
                            "name": "FRP Cable Trench Covers (24x36, 18x24\")",
                            "description": "Electrically insulated, non-sparking trench lids for thermal power stations, electrical substations, and data centers.",
                            "image": "https://www.flortekfrpcover.com/images/rectangular/24%20X%2036%20FRP.PNG",
                            "brand": { "@type": "Brand", "name": "FLORTEK" },
                            "manufacturer": { "@type": "Organization", "name": "FLORTEK INDUSTRIES PVT. LTD." },
                            "offers": {
                                "@type": "AggregateOffer",
                                "priceCurrency": "INR",
                                "lowPrice": "1800",
                                "highPrice": "16500",
                                "offerCount": "7",
                                "availability": "https://schema.org/InStock"
                            }
                        }
                    }
                ]
            },
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": "What standard sizes of FRP manhole covers are available?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "FLORTEK manufactures all standard Indian and international dimensions including 300x300mm (12x12\"), 450x450mm (18x18\"), 600x600mm (24x24\"), 600x900mm (24x36\"), 900x900mm, and round covers in 450mm (18\") and 600mm (24\") clear openings, along with custom engineered sizes."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "What load classes do Flortek FRP manhole covers support?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Our covers adhere to BS EN 124 standards across all classes: Class A15 (1.5 Tons for pedestrian areas), Class B125 (12.5 Tons for car parking), Class C250 (25 Tons for commercial traffic), and Class D400 (40 Tons for highways and industrial zones)."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "Why choose FRP manhole covers instead of cast iron or ductile iron?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "FRP composite manhole covers have zero scrap value which completely eliminates theft. They are 70% lighter than cast iron for easy maintenance, 100% rust and chemical proof, non-conductive, and have a 30+ year lifespan without maintenance."
                        }
                    }
                ]
            }
        ]
    };

    return (
        <div className="bg-[#F7F9F7] min-h-screen font-sans overflow-x-hidden">
            <SEO
                title="FRP Manhole Cover Catalogue & Price List | All Sizes | FLORTEK"
                description="Explore FLORTEK INDUSTRIES' full catalog of FRP, SMC, and GRP manhole covers, recessed drain covers, and water gully gratings. Certified to EN 124 load classes."
                keywords="FRP manhole cover price list, composite manhole cover sizes, 600x600mm manhole cover, 450x450mm chamber cover, GRP manhole cover manufacturers, drainage gratings price, heavy duty gully covers catalog, recessed tile manhole covers, A15 B125 C250 D400 covers"
                schema={productsSchema}
                canonicalUrl="https://www.flortekfrpcover.com/products"
            />

            {/* --- COMPACT INDUSTRIAL HERO BANNER (Matches UI Reference) --- */}
            <div className="relative bg-gradient-to-r from-white via-[#F9FBF9] to-[#EDF2ED] border-b border-[#DCE2DC] overflow-hidden">
                {/* Top Green + Yellow brand accent bar */}
                <div className="h-1.5 w-full flex">
                    <div className="h-full w-3/4 bg-[#1B8036]" />
                    <div className="h-full w-1/4 bg-[#FFC700]" />
                </div>

                {/* Right diagonal accent & original product cover photo */}
                <div className="hidden md:block pointer-events-none select-none absolute right-0 top-0 bottom-0 w-[44%] lg:w-[40%] overflow-hidden">
                    <div className="absolute -left-8 -top-10 -bottom-10 w-10 bg-[#FFC700] skew-x-[-22deg] shadow-sm" />
                    <div className="absolute left-0 -top-10 -bottom-10 w-6 bg-[#1B8036] skew-x-[-22deg]" />
                    <img
                        src="/images/FRP 600x600 BS En 124_D400 GRAY.png"
                        alt=""
                        aria-hidden="true"
                        className="absolute right-0 -bottom-10 w-[85%] max-w-[440px] object-contain rotate-[-12deg] mix-blend-multiply opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="max-w-xl"
                    >
                        <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.22em] text-[#556358] block mb-1.5">
                            Product Catalog
                        </span>
                        <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#111812] uppercase tracking-tight leading-none">
                            Engineered Designs
                        </h1>
                        <p className="text-xs sm:text-sm text-[#3A473C] font-medium mt-2.5 leading-relaxed max-w-lg">
                            Premium FRP manhole covers and engineered composite products for municipal, industrial, and infrastructure applications.
                        </p>
                        <span className="block w-8 h-1 bg-[#1B8036] rounded-full mt-3.5" />
                    </motion.div>

                    {/* Floating Total Designs Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.45, delay: 0.08 }}
                        className="flex items-center gap-3.5 bg-white/95 backdrop-blur-xs px-5 py-3.5 rounded-2xl border border-[#DCE2DC] shadow-md w-fit"
                    >
                        <div className="w-11 h-11 rounded-xl bg-[#EFF8F1] border border-[#1B8036]/20 text-[#1B8036] flex items-center justify-center shrink-0">
                            <Box size={22} strokeWidth={2.2} />
                        </div>
                        <div className="text-left">
                            <p className="text-[9px] font-black uppercase tracking-widest text-[#556358]">Total Designs</p>
                            <p className="text-2xl font-black text-[#111812] leading-none my-0.5">{productsData.length}</p>
                            <p className="text-[9px] font-black uppercase tracking-wider text-[#222C24]">FRP Products</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* --- CATEGORY TABS & ADVANCED FILTER BAR --- */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
                <div className="space-y-4">
                    {/* Mobile Category Dropdown */}
                    <div className="w-full md:hidden">
                        <label htmlFor="mobile-category-select" className="block text-[10px] font-black uppercase tracking-widest text-[#556358] mb-1.5">
                            Select Product Category
                        </label>
                        <div className="relative">
                            <select
                                id="mobile-category-select"
                                value={activeCategory}
                                onChange={(e) => setActiveCategory(e.target.value)}
                                className="w-full py-3 px-4 pr-10 bg-[#1B8036] text-white border border-[#1B8036] rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-sm focus:outline-none appearance-none cursor-pointer"
                            >
                                {["All Products", "Manhole Covers", "Heavy Duty", "Recessed Covers", "Gulley Covers", "Moulded Gratings"].map((cat) => (
                                    <option key={cat} value={cat} className="bg-white text-[#111812] font-bold">
                                        {cat} ({categoryCounts[cat]})
                                    </option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                    <path d="M9.293 12.95l0.707 0.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Category Pill Tabs */}
                    <div className="hidden md:flex flex-wrap items-center gap-2">
                        {["All Products", "Manhole Covers", "Heavy Duty", "Recessed Covers", "Gulley Covers", "Moulded Gratings"].map((cat) => {
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all border flex items-center gap-2 cursor-pointer ${
                                        isActive
                                            ? 'bg-[#1B8036] text-white border-[#1B8036] shadow-sm'
                                            : 'bg-white text-[#111812] border-[#DCE2DC] hover:border-[#1B8036] hover:text-[#1B8036]'
                                    }`}
                                >
                                    <span>{cat}</span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-[#EEF2EE] text-[#3A473C]'}`}>
                                        {categoryCounts[cat]}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Compact White Multi-Filter Card */}
                    <div className="bg-white rounded-2xl p-4 border border-[#DCE2DC] shadow-xs space-y-3.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                            {/* Shape Filter */}
                            <div className="lg:col-span-2">
                                <label htmlFor="filter-shape" className="block text-[9px] font-black uppercase tracking-widest text-[#556358] mb-1">
                                    Shape
                                </label>
                                <select
                                    id="filter-shape"
                                    value={shapeFilter}
                                    onChange={(e) => setShapeFilter(e.target.value)}
                                    className="w-full py-2.5 px-3 bg-[#FAFCFA] border border-[#D4DDD5] rounded-xl text-xs font-bold text-[#111812] focus:bg-white focus:border-[#1B8036] focus:outline-none cursor-pointer"
                                >
                                    <option value="All">All Shapes</option>
                                    <option value="Square">Square</option>
                                    <option value="Rectangle">Rectangle</option>
                                    <option value="Round">Round / Circular</option>
                                    <option value="Panel">Grating Panel</option>
                                </select>
                            </div>

                            {/* Load Capacity Filter */}
                            <div className="lg:col-span-2">
                                <label htmlFor="filter-load" className="block text-[9px] font-black uppercase tracking-widest text-[#556358] mb-1">
                                    Load Capacity / Class
                                </label>
                                <select
                                    id="filter-load"
                                    value={loadFilter}
                                    onChange={(e) => setLoadFilter(e.target.value)}
                                    className="w-full py-2.5 px-3 bg-[#FAFCFA] border border-[#D4DDD5] rounded-xl text-xs font-bold text-[#111812] focus:bg-white focus:border-[#1B8036] focus:outline-none cursor-pointer"
                                >
                                    <option value="All">All Load Capacities</option>
                                    <option value="Pedestrian">Pedestrian / Light Duty</option>
                                    <option value="2.5T">2.5 Ton (Light Duty)</option>
                                    <option value="5T">5.0 Ton (Medium Duty)</option>
                                    <option value="B125">Class B125 (12.5 Ton)</option>
                                    <option value="C250">Class C250 (25 Ton)</option>
                                    <option value="D400">Class D400 (40 Ton)</option>
                                    <option value="Gratings">Gratings (25 / 30 / 38 mm)</option>
                                </select>
                            </div>

                            {/* Size Filter */}
                            <div className="lg:col-span-2">
                                <label htmlFor="filter-size" className="block text-[9px] font-black uppercase tracking-widest text-[#556358] mb-1">
                                    Size
                                </label>
                                <select
                                    id="filter-size"
                                    value={sizeFilter}
                                    onChange={(e) => setSizeFilter(e.target.value)}
                                    className="w-full py-2.5 px-3 bg-[#FAFCFA] border border-[#D4DDD5] rounded-xl text-xs font-bold text-[#111812] focus:bg-white focus:border-[#1B8036] focus:outline-none cursor-pointer"
                                >
                                    <option value="All">All Sizes</option>
                                    {sizeOptions.map((opt) => (
                                        <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Sort & Display Filter */}
                            <div className="lg:col-span-3">
                                <label htmlFor="filter-view" className="block text-[9px] font-black uppercase tracking-widest text-[#556358] mb-1">
                                    Sort &amp; Display
                                </label>
                                <select
                                    id="filter-view"
                                    value={photoFilter}
                                    onChange={(e) => setPhotoFilter(e.target.value)}
                                    className="w-full py-2.5 px-3 bg-[#FAFCFA] border border-[#D4DDD5] rounded-xl text-xs font-bold text-[#111812] focus:bg-white focus:border-[#1B8036] focus:outline-none cursor-pointer"
                                >
                                    <option value="photos-first">Photos First (All Sizes)</option>
                                    <option value="with-photos">With Photos Only</option>
                                    <option value="size-asc">Size: Small to Large (mm)</option>
                                    <option value="size-desc">Size: Large to Small (mm)</option>
                                </select>
                            </div>

                            {/* Live Search Input */}
                            <div className="sm:col-span-2 lg:col-span-3">
                                <label htmlFor="filter-search" className="block text-[9px] font-black uppercase tracking-widest text-[#556358] mb-1">
                                    Search Catalogue
                                </label>
                                <div className="relative">
                                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1B8036]" />
                                    <input
                                        id="filter-search"
                                        type="text"
                                        placeholder="Search size, load, shape (e.g. 600x600, D400...)"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-9 pr-8 py-2.5 bg-[#FAFCFA] border border-[#D4DDD5] rounded-xl focus:bg-white focus:border-[#1B8036] focus:outline-none transition-all text-xs text-[#111812] placeholder:text-[#6B776D] font-semibold"
                                    />
                                    {searchTerm && (
                                        <button
                                            type="button"
                                            onClick={() => setSearchTerm("")}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-[#556358] hover:text-red-500 p-1 rounded-md transition-colors"
                                            aria-label="Clear search query"
                                        >
                                            <X size={13} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Quick Find Chips + Result Count + Clear All */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EEF2EE]">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[9px] font-black uppercase tracking-widest text-[#556358] mr-1 flex items-center gap-1">
                                    <SlidersHorizontal size={11} /> Quick Find:
                                </span>
                                {[
                                    { label: "600 × 600", q: "600x600" },
                                    { label: "450 × 450", q: "450x450" },
                                    { label: "300 × 300", q: "300x300" },
                                    { label: "24 × 36", q: "24x36" },
                                    { label: "18 × 24", q: "18x24" },
                                    { label: "Round", q: "round" },
                                    { label: "D400 (40T)", q: "d400" },
                                    { label: "C250 (25T)", q: "c250" },
                                    { label: "B125 (12.5T)", q: "b125" },
                                    { label: "2.5T", q: "2.5t" }
                                ].map((chip) => {
                                    const isActive = normalizeText(searchTerm) === normalizeText(chip.q);
                                    return (
                                        <button
                                            key={chip.label}
                                            type="button"
                                            onClick={() => setSearchTerm(isActive ? "" : chip.q)}
                                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all border cursor-pointer ${
                                                isActive
                                                    ? 'bg-[#1B8036] text-white border-[#1B8036]'
                                                    : 'bg-[#F8FAF8] text-[#222C24] border-[#DCE2DC] hover:border-[#1B8036] hover:text-[#1B8036]'
                                            }`}
                                        >
                                            {chip.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex items-center gap-3 ml-auto">
                                <span className="text-[11px] font-black uppercase tracking-wider text-[#222C24] whitespace-nowrap">
                                    Showing <span className="text-[#1B8036]">{filteredProducts.length}</span> of {productsData.length}
                                </span>
                                {hasActiveFilters && (
                                    <button
                                        type="button"
                                        onClick={resetAllFilters}
                                        className="px-3 py-1.5 rounded-lg bg-[#111812] text-white text-[10px] font-black uppercase tracking-wider hover:bg-[#1B8036] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                                    >
                                        <RotateCcw size={11} />
                                        Clear All
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- GALLERY GRID --- */}
                <div className="mt-7">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-6 bg-[#1B8036] rounded-full" />
                            <h2 className="text-xl sm:text-2xl font-black text-[#111812] uppercase tracking-tight">{activeCategory}</h2>
                        </div>
                        {searchTerm.trim() && activeCategory !== "All Products" && globalSearchCount > filteredProducts.length && (
                            <button
                                type="button"
                                onClick={() => setActiveCategory("All Products")}
                                className="text-xs font-bold text-[#1B8036] underline hover:text-[#111812] transition-colors cursor-pointer"
                            >
                                Search &ldquo;{searchTerm}&rdquo; across All Categories ({globalSearchCount} matches) &rarr;
                            </button>
                        )}
                    </div>

                    <AnimatePresence mode="popLayout">
                        {isLoading ? (
                            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                                {Array.from({ length: 8 }).map((_, i) => (
                                    <ProductCardSkeleton key={i} />
                                ))}
                            </div>
                        ) : filteredProducts.length > 0 ? (
                            <motion.div
                                layout
                                className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
                            >
                                {filteredProducts.map((product) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        transition={{ duration: 0.25 }}
                                        key={product.id}
                                        className="h-full"
                                    >
                                        <ProductCard
                                            product={product}
                                            onZoom={(imgs, idx) => setLightbox({ images: imgs, index: idx, title: product.title })}
                                            onQuote={() =>
                                                openModal({
                                                    productName: product.title,
                                                    size: product.dimensions,
                                                    loadClass: product.loadClass
                                                })
                                            }
                                        />
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-20 px-6 bg-white rounded-3xl border border-[#DCE2DC] space-y-4 shadow-xs"
                            >
                                <h3 className="text-2xl font-black text-[#111812] tracking-tight uppercase">No Designs Found</h3>
                                <p className="text-[#4B5563] max-w-md mx-auto font-medium text-sm leading-relaxed">
                                    No products match your active filters{searchTerm ? ` for "${searchTerm}"` : ""}.
                                </p>
                                <div className="flex flex-wrap justify-center gap-3 pt-2">
                                    {activeCategory !== "All Products" && globalSearchCount > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => setActiveCategory("All Products")}
                                            className="px-5 py-2.5 rounded-xl bg-[#1B8036] text-white text-xs font-black uppercase tracking-wider hover:bg-[#145C27] transition-colors cursor-pointer"
                                        >
                                            Show {globalSearchCount} Matches in All Products
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={resetAllFilters}
                                        className="px-5 py-2.5 rounded-xl bg-[#111812] text-white text-xs font-black uppercase tracking-wider hover:bg-[#333333] transition-colors cursor-pointer"
                                    >
                                        Clear All Filters
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Quick Sub-Category Navigation Bar Below Product Cards Grid */}
                    <div className="mt-12 p-6 sm:p-8 bg-white rounded-3xl border border-[#DCE2DC] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h4 className="text-base font-black uppercase text-[#111812] tracking-tight mb-1">
                                Explore Other Product Categories
                            </h4>
                            <p className="text-xs text-[#4B5563] font-medium">
                                Switch instantly between heavy-duty highway covers, recessed tile covers, and gulley grates.
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2.5">
                            {[
                                { label: "ALL PRODUCTS", category: "All Products" },
                                { label: "SEE HEAVY DUTY", category: "Heavy Duty" },
                                { label: "SEE RECESSED COVERS", category: "Recessed Covers" },
                                { label: "SEE GULLEY COVERS", category: "Gulley Covers" },
                                { label: "SEE MOULDED GRATINGS", category: "Moulded Gratings" }
                            ].map((item) => (
                                <button
                                    key={item.category}
                                    type="button"
                                    onClick={() => {
                                        setActiveCategory(item.category);
                                        setSearchTerm("");
                                        window.scrollTo({ top: 350, behavior: 'smooth' });
                                    }}
                                    className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border shadow-xs ${activeCategory === item.category
                                        ? 'bg-[#1B8036] text-white border-[#1B8036] shadow-sm'
                                        : 'bg-white text-black border-[#D9D9D9] hover:bg-[#1B8036] hover:text-white hover:border-[#1B8036]'
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Resources & Guides (Internal Linking & Topical Authority) */}
            <div className="bg-[#F5F5F5] border-t border-[#D9D9D9] py-16 px-6 md:px-8 mt-20">
                <div className="max-w-[1400px] mx-auto text-center md:text-left">
                    <h3 className="text-xs font-black uppercase tracking-widest text-[#333333]/60 mb-8 block">Technical Knowledge Guides</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="font-bold text-black text-sm mb-2 uppercase tracking-tight">FRP vs Cast Iron</h4>
                            <p className="text-xs text-[#333333] leading-relaxed mb-4">Learn why polymer composite covers are rapidly replacing cast iron across major municipal sewerage networks.</p>
                            <Link to="/blog/frp-vs-cast-iron-manhole-covers-comparison" className="text-xs font-bold text-black underline hover:text-[#333333]">Read Article &rarr;</Link>
                        </div>
                        <div>
                            <h4 className="font-bold text-black text-sm mb-2 uppercase tracking-tight">FRP Cover Selection Guide</h4>
                            <p className="text-xs text-[#333333] leading-relaxed mb-4">Understand load grades under standard BS EN 124 specifications and how to size covers correctly for your site.</p>
                            <Link to="/blog/how-to-choose-right-frp-manhole-cover" className="text-xs font-bold text-black underline hover:text-[#333333]">Read Article &rarr;</Link>
                        </div>
                        <div>
                            <h4 className="font-bold text-black text-sm mb-2 uppercase tracking-tight">Installation Walkthrough</h4>
                            <p className="text-xs text-[#333333] leading-relaxed mb-4">Step-by-step instructions on frame centering and concrete bedding to ensure maximum lifetime durability.</p>
                            <Link to="/installation" className="text-xs font-bold text-black underline hover:text-[#333333]">View Guide &rarr;</Link>
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {lightbox && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightbox(null)}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 cursor-zoom-out"
                    >
                        <button 
                            onClick={() => setLightbox(null)}
                            className="absolute top-6 right-6 text-white hover:text-[#D9D9D9] transition-colors p-3 bg-[#333333]/60 rounded-full border border-white/10 z-20"
                            aria-label="Close preview"
                        >
                            <X size={20} />
                        </button>

                        {lightbox.images.length > 1 && (
                            <>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLightbox((prev) => ({ ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }));
                                    }}
                                    className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white hover:bg-[#1B8036] transition-colors p-3 bg-[#333333]/70 rounded-full border border-white/15 z-20"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLightbox((prev) => ({ ...prev, index: (prev.index + 1) % prev.images.length }));
                                    }}
                                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white hover:bg-[#1B8036] transition-colors p-3 bg-[#333333]/70 rounded-full border border-white/15 z-20"
                                    aria-label="Next image"
                                >
                                    <ChevronRight size={24} />
                                </button>
                            </>
                        )}
                        
                        <motion.img
                            key={lightbox.images[lightbox.index]}
                            initial={{ scale: 0.94, opacity: 0.6 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.2 }}
                            src={lightbox.images[lightbox.index]}
                            alt={`${lightbox.title} - Preview ${lightbox.index + 1}`}
                            className="max-w-full max-h-[80vh] object-contain rounded-2xl select-none shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="mt-4 flex flex-col items-center gap-2 text-center"
                        >
                            <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider">
                                {lightbox.title}
                            </p>
                            {lightbox.images.length > 1 && (
                                <div className="flex items-center gap-2">
                                    <span className="text-white/75 text-[11px] font-bold mr-1">
                                        {lightbox.index + 1} / {lightbox.images.length}
                                    </span>
                                    {lightbox.images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setLightbox((prev) => ({ ...prev, index: idx }))}
                                            className={`h-2 rounded-full transition-all ${idx === lightbox.index ? 'w-6 bg-[#1B8036]' : 'w-2 bg-white/35 hover:bg-white/60'}`}
                                            aria-label={`Select photo ${idx + 1}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Products;
