import React from 'react';
import { Phone, Mail, FileText } from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { businessInfo } from '../../data/businessInfo';
import { trackEvent } from '../../utils/analytics';

const WHATSAPP_URL = `${businessInfo.phones.primary.whatsapp}?text=${encodeURIComponent(
    'Hello FLORTEK, I visited your website and I am interested in your FRP products. Please provide more details.'
)}`;

const FloatingAction = () => {
    const { openModal } = useModal();

    return (
        <>
            {/* Desktop / Tablet floating quick-action buttons */}
            <div className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-2.5">
                <div className="flex flex-col gap-3">
                    <a
                        href={`mailto:${businessInfo.email}`}
                        onClick={() => trackEvent('email_click', { source: 'floating_desktop' })}
                        className="bg-[#0B1B3D] text-white p-3.5 rounded-full border border-[#0B1B3D] shadow-md hover:bg-[#1B8036] hover:-translate-y-1 transition-all flex items-center justify-center group relative"
                        aria-label="Send Email"
                    >
                        <Mail size={20} className="relative z-10" />
                        <span className="absolute right-full mr-3 bg-white text-black text-xs font-bold py-1 px-2 rounded border border-[#D9D9D9] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden lg:block">
                            Mail via Email
                        </span>
                    </a>

                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('whatsapp_click', { source: 'floating_desktop' })}
                        className="bg-[#25D366] text-white p-3.5 rounded-full border border-[#25D366] shadow-md hover:bg-[#20ba5a] hover:border-[#20ba5a] hover:-translate-y-1 transition-all flex items-center justify-center group relative"
                        aria-label="Chat on WhatsApp"
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="relative z-10" aria-hidden="true">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.755.002-2.607-1.002-5.06-2.825-6.886-1.821-1.821-4.244-2.81-6.853-2.81-5.439 0-9.865 4.37-9.87 9.761-.001 1.77.462 3.498 1.402 5.041l-.997 3.64 3.754-.981zm11.386-5.45c-.273-.135-1.617-.788-1.87-.878-.252-.09-.436-.135-.62.135-.183.27-.708.879-.868 1.059-.16.179-.32.203-.593.067-.27-.137-1.143-.418-2.177-1.328-.805-.714-1.348-1.597-1.506-1.867-.159-.271-.018-.417.118-.552.122-.121.272-.315.409-.472.136-.157.182-.262.272-.437.09-.176.046-.329-.023-.465-.069-.136-.62-1.477-.849-2.023-.223-.532-.47-.461-.644-.47l-.547-.008c-.19 0-.498.07-.759.352-.26.281-1 .974-1 2.375s1.018 2.751 1.16 2.942c.143.19 2.001 3.01 4.848 4.224.678.29 1.207.463 1.62.593.68.214 1.3.184 1.79.111.545-.081 1.617-.653 1.843-1.282.227-.63.227-1.171.159-1.283-.07-.11-.253-.176-.526-.312z"/>
                        </svg>
                        <span className="absolute right-full mr-3 bg-white text-black text-xs font-bold py-1 px-2 rounded border border-[#D9D9D9] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden lg:block">
                            Chat with us
                        </span>
                    </a>

                    <a
                        href={businessInfo.phones.primary.href}
                        onClick={() => trackEvent('phone_click', { source: 'floating_desktop' })}
                        className="bg-[#FFC700] text-[#0B1B3D] p-3.5 rounded-full border border-[#FFC700] shadow-md hover:bg-[#E6B200] hover:-translate-y-1 transition-all flex items-center justify-center group relative font-bold"
                        aria-label="Call Now"
                    >
                        <Phone size={20} className="relative z-10" />
                        <span className="absolute right-full mr-3 bg-white text-black text-xs font-bold py-1 px-2 rounded border border-[#D9D9D9] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden lg:block">
                            Call Now
                        </span>
                    </a>
                </div>
            </div>

            {/* Mobile sticky conversion bar (Call | WhatsApp | Get Quote) */}
            <nav
                aria-label="Quick Enquiry Actions"
                className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] grid grid-cols-3 divide-x divide-gray-200"
                style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
            >
                <a
                    href={businessInfo.phones.primary.href}
                    onClick={() => trackEvent('phone_click', { source: 'mobile_sticky_bar' })}
                    className="flex flex-col items-center justify-center py-2.5 min-h-[52px] text-[#0B1B3D] font-bold text-[11px] hover:bg-gray-50 active:bg-gray-100"
                    aria-label="Call FLORTEK"
                >
                    <Phone size={18} className="text-[#1B8036] mb-0.5" aria-hidden="true" />
                    Call
                </a>
                <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'mobile_sticky_bar' })}
                    className="flex flex-col items-center justify-center py-2.5 min-h-[52px] text-white bg-[#25D366] font-bold text-[11px] hover:bg-[#20ba5a] active:bg-[#1ca950]"
                    aria-label="WhatsApp FLORTEK"
                >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="mb-0.5" aria-hidden="true">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.755.002-2.607-1.002-5.06-2.825-6.886-1.821-1.821-4.244-2.81-6.853-2.81-5.439 0-9.865 4.37-9.87 9.761-.001 1.77.462 3.498 1.402 5.041l-.997 3.64 3.754-.981zm11.386-5.45c-.273-.135-1.617-.788-1.87-.878-.252-.09-.436-.135-.62.135-.183.27-.708.879-.868 1.059-.16.179-.32.203-.593.067-.27-.137-1.143-.418-2.177-1.328-.805-.714-1.348-1.597-1.506-1.867-.159-.271-.018-.417.118-.552.122-.121.272-.315.409-.472.136-.157.182-.262.272-.437.09-.176.046-.329-.023-.465-.069-.136-.62-1.477-.849-2.023-.223-.532-.47-.461-.644-.47l-.547-.008c-.19 0-.498.07-.759.352-.26.281-1 .974-1 2.375s1.018 2.751 1.16 2.942c.143.19 2.001 3.01 4.848 4.224.678.29 1.207.463 1.62.593.68.214 1.3.184 1.79.111.545-.081 1.617-.653 1.843-1.282.227-.63.227-1.171.159-1.283-.07-.11-.253-.176-.526-.312z"/>
                    </svg>
                    WhatsApp
                </a>
                <button
                    type="button"
                    onClick={() => {
                        trackEvent('quote_click', { source: 'mobile_sticky_bar' });
                        openModal();
                    }}
                    className="flex flex-col items-center justify-center py-2.5 min-h-[52px] text-[#0B1B3D] bg-[#FFC700] font-black text-[11px] hover:bg-[#E6B200] active:bg-[#d9a800]"
                    aria-label="Get a Quote"
                >
                    <FileText size={18} className="mb-0.5" aria-hidden="true" />
                    Get Quote
                </button>
            </nav>
        </>
    );
};

export default FloatingAction;
