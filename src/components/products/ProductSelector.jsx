import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, AlertTriangle, ArrowRight, MessageSquare } from 'lucide-react';
import {
    lightDutySquare,
    lightDutyRect,
    lightDutyRound,
    heavyDutyBCSquare,
    heavyDutyBCRect,
    heavyDutyBCRound,
    heavyDutyDSquare,
    heavyDutyDRect,
    heavyDutyDRound,
    recessedCovers
} from '../../data/dimensions';
import { useModal } from '../../context/ModalContext';

const APPLICATIONS = [
    { value: 'all', label: 'All Applications' },
    { value: 'pedestrian', label: 'Pedestrian / Garden / Residential (2.5T)' },
    { value: 'driveway', label: 'Driveway / Light Car Access (5.0T)' },
    { value: 'parking', label: 'Car Park / Footway (B125)' },
    { value: 'kerbside', label: 'Kerbside / Light Commercial (C250)' },
    { value: 'roadway', label: 'Heavy Road / Truck Bay (D400)' },
    { value: 'tile_infill', label: 'Tile / Paver Infill Finish (Recessed)' }
];

const ProductSelector = () => {
    const { openModal } = useModal();
    const [application, setApplication] = useState('all');
    const [shape, setShape] = useState('All');
    const [sizeSearch, setSizeSearch] = useState('');

    // Build normalized verified catalogue list strictly from src/data/dimensions.js
    const allOptions = useMemo(() => {
        const list = [];
        lightDutySquare.forEach((r) => list.push({
            id: `ld-sq-${r.outerInch}`,
            category: 'Light & Medium Duty',
            shape: 'Square',
            load: '2.5T / 5.0T',
            apps: ['pedestrian', 'driveway'],
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        lightDutyRect.forEach((r) => list.push({
            id: `ld-rc-${r.outerInch}`,
            category: 'Light & Medium Duty',
            shape: 'Rectangle',
            load: '2.5T / 5.0T',
            apps: ['pedestrian', 'driveway'],
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        lightDutyRound.forEach((r) => list.push({
            id: `ld-rd-${r.outerInch}`,
            category: 'Light & Medium Duty',
            shape: 'Round',
            load: '2.5T / 5.0T',
            apps: ['pedestrian', 'driveway'],
            outer: `${r.outerInch}" Dia (${r.outerMm} mm)`,
            inner: `${r.innerInch}" Dia (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        heavyDutyBCSquare.forEach((r) => list.push({
            id: `hd-bc-sq-${r.outerInch}`,
            category: 'Heavy Duty',
            shape: 'Square',
            load: r.priceB125 && r.priceC250 ? 'B125 / C250' : (r.priceB125 ? 'B125' : 'C250'),
            apps: [r.priceB125 ? 'parking' : null, r.priceC250 ? 'kerbside' : null].filter(Boolean),
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        heavyDutyBCRect.forEach((r) => list.push({
            id: `hd-bc-rc-${r.outerInch}`,
            category: 'Heavy Duty',
            shape: 'Rectangle',
            load: 'B125 / C250',
            apps: ['parking', 'kerbside'],
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        heavyDutyBCRound.forEach((r) => list.push({
            id: `hd-bc-rd-${r.outerInch}`,
            category: 'Heavy Duty',
            shape: 'Round',
            load: 'B125 / C250',
            apps: ['parking', 'kerbside'],
            outer: `${r.outerInch}" Dia (${r.outerMm} mm)`,
            inner: `${r.innerInch}" Dia (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        heavyDutyDSquare.forEach((r) => list.push({
            id: `hd-d-sq-${r.outerInch}`,
            category: 'Heavy Duty',
            shape: 'Square',
            load: 'D400',
            apps: ['roadway'],
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        heavyDutyDRect.forEach((r) => list.push({
            id: `hd-d-rc-${r.outerInch}`,
            category: 'Heavy Duty',
            shape: 'Rectangle',
            load: 'D400',
            apps: ['roadway'],
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        heavyDutyDRound.forEach((r) => list.push({
            id: `hd-d-rd-${r.outerInch}`,
            category: 'Heavy Duty',
            shape: 'Round',
            load: 'D400',
            apps: ['roadway'],
            outer: `${r.outerInch}" Dia (${r.outerMm} mm)`,
            inner: `${r.innerInch}" Dia (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        recessedCovers.forEach((r) => list.push({
            id: `rec-${r.depth}-${r.outerInch}`,
            category: `Recessed (${r.depth})`,
            shape: 'Square',
            load: '2.5T / 5.0T',
            apps: ['tile_infill', 'pedestrian'],
            outer: `${r.outerInch}" (${r.outerMm} mm)`,
            inner: `${r.innerInch}" (${r.innerMm} mm)`,
            weight: `${r.weight} kg`
        }));
        return list;
    }, []);

    const matches = useMemo(() => {
        const s = sizeSearch.trim().toLowerCase().replace(/×/g, 'x');
        return allOptions.filter((item) => {
            if (application !== 'all' && !item.apps.includes(application)) return false;
            if (shape !== 'All' && item.shape !== shape) return false;
            if (s) {
                const hay = `${item.outer} ${item.inner} ${item.category} ${item.load}`.toLowerCase();
                if (!hay.includes(s)) return false;
            }
            return true;
        });
    }, [allOptions, application, shape, sizeSearch]);

    const previewMatches = matches.slice(0, 6);

    return (
        <section
            id="smart-product-selector"
            aria-labelledby="selector-heading"
            className="mt-10 bg-white border border-[#E2E8E2] rounded-2xl p-6 sm:p-8 shadow-xs"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#1B8036] bg-[#EFF8F1] border border-[#1B8036]/20 px-2.5 py-1 rounded-full mb-2">
                        <Filter size={11} /> Smart Selection Helper
                    </span>
                    <h2 id="selector-heading" className="text-2xl font-black text-[#111812] tracking-tight">
                        Quick FRP Cover Selector
                    </h2>
                    <p className="text-sm text-[#4A5568] mt-1">
                        Filter verified catalogue dimensions by application, shape, and opening size.
                    </p>
                </div>
                <div className="text-xs font-bold text-[#4A5568]">
                    {matches.length} matching size{matches.length === 1 ? '' : 's'}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                <div>
                    <label htmlFor="sel-app" className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                        Application / Load Range
                    </label>
                    <select
                        id="sel-app"
                        value={application}
                        onChange={(e) => setApplication(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9D9D9] bg-[#F9FBF9] text-sm font-medium text-[#111812] focus:outline-none focus:ring-2 focus:ring-[#1B8036]"
                    >
                        {APPLICATIONS.map((a) => (
                            <option key={a.value} value={a.value}>{a.label}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="sel-shape" className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                        Shape
                    </label>
                    <select
                        id="sel-shape"
                        value={shape}
                        onChange={(e) => setShape(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9D9D9] bg-[#F9FBF9] text-sm font-medium text-[#111812] focus:outline-none focus:ring-2 focus:ring-[#1B8036]"
                    >
                        {['All', 'Square', 'Rectangle', 'Round'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="sel-size" className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                        Opening or Outer Size
                    </label>
                    <input
                        id="sel-size"
                        type="search"
                        value={sizeSearch}
                        onChange={(e) => setSizeSearch(e.target.value)}
                        placeholder="e.g. 600, 24 x 24, 450..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9D9D9] bg-[#F9FBF9] text-sm font-medium text-[#111812] focus:outline-none focus:ring-2 focus:ring-[#1B8036]"
                    />
                </div>
            </div>

            {previewMatches.length > 0 ? (
                <div className="overflow-x-auto border border-[#E2E8E2] rounded-xl">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-[#1B8036] text-white text-xs uppercase tracking-wider">
                            <tr>
                                <th className="p-3">Category</th>
                                <th className="p-3">Shape</th>
                                <th className="p-3">Load Rating</th>
                                <th className="p-3">Outer Frame</th>
                                <th className="p-3">Clear Opening</th>
                                <th className="p-3">Weight</th>
                                <th className="p-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {previewMatches.map((m) => (
                                <tr key={m.id} className="hover:bg-[#F9FBF9]">
                                    <td className="p-3 font-bold text-[#111812] whitespace-nowrap">{m.category}</td>
                                    <td className="p-3 whitespace-nowrap">{m.shape}</td>
                                    <td className="p-3 font-semibold text-[#1B8036] whitespace-nowrap">{m.load}</td>
                                    <td className="p-3 whitespace-nowrap">{m.outer}</td>
                                    <td className="p-3 whitespace-nowrap">{m.inner}</td>
                                    <td className="p-3 whitespace-nowrap">{m.weight}</td>
                                    <td className="p-3 text-right whitespace-nowrap">
                                        <button
                                            type="button"
                                            onClick={() => openModal({
                                                product: `${m.category} - ${m.shape} (${m.outer})`,
                                                size: m.outer,
                                                loadCapacity: m.load
                                            })}
                                            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-[#1B8036] hover:bg-[#146028] px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            <MessageSquare size={12} /> Quote
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="p-6 text-center bg-[#F9FBF9] rounded-xl border border-[#E2E8E2] text-sm font-medium text-[#4A5568]">
                    No catalogue sizes match these filters. Try clearing your size search or{' '}
                    <Link to="/contact" className="text-[#1B8036] font-bold underline">request a custom enquiry</Link>.
                </div>
            )}

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E2E8E2]">
                <p className="flex items-start gap-2 text-xs text-[#4A5568] max-w-2xl">
                    <AlertTriangle size={15} className="text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                        Load ranges shown are nominal catalogue categories for initial reference only — <strong>not</strong> an automated engineering safety certification. For uncertain axle loads or municipal tenders, consult your project engineer or FLORTEK&apos;s technical team and verify batch-specific test reports.
                    </span>
                </p>
                <div className="flex items-center gap-2 shrink-0">
                    {matches.length > 6 && (
                        <span className="text-xs font-semibold text-[#4A5568]">Showing top 6 of {matches.length}</span>
                    )}
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B8036] hover:underline whitespace-nowrap"
                    >
                        View Full Gallery <ArrowRight size={13} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProductSelector;
