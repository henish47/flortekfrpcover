import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, Loader, Package, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import { trackEvent } from '../../utils/analytics';

const InquiryModal = ({ isOpen, onClose, prefill = null }) => {
    const [status, setStatus] = useState('idle'); // idle, submitting, success
    const [requirementText, setRequirementText] = useState('');

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose]);

    useEffect(() => {
        if (isOpen) {
            if (prefill?.productName) {
                const lines = [
                    `Product: ${prefill.productName}`,
                    prefill.size ? `Size: ${prefill.size}` : '',
                    prefill.loadClass ? `Load Capacity: ${prefill.loadClass}` : '',
                    'Quantity: ',
                    'Delivery Location: '
                ].filter(Boolean);
                setRequirementText(lines.join('\n'));
            } else {
                setRequirementText('');
            }
        }
    }, [isOpen, prefill]);

    const whatsappMessage = encodeURIComponent(
        prefill?.productName
            ? `Hello FLORTEK, I am interested in the following product:\nProduct: ${prefill.productName}${prefill.size ? `\nSize: ${prefill.size}` : ''}${prefill.loadClass ? `\nLoad Capacity: ${prefill.loadClass}` : ''}\nQuantity:\nDelivery Location:\n\nPlease share the quotation and further details.`
            : 'Hello FLORTEK, I visited your website and I am interested in your FRP products. Please provide more details.'
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.target;
        const name = form.elements.name.value.trim();
        const phone = form.elements.phone.value.trim();
        const email = form.elements.email.value.trim();
        const requirement = requirementText.trim();

        if (status === 'submitting') return;

        // Validation checks
        if (!name) {
            alert("Please enter your name.");
            return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
        if (!phone || !/^\+?[0-9\s\-()]{7,20}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }
        if (!requirement) {
            alert("Please enter your requirement.");
            return;
        }

        setStatus('submitting');

        const formData = new FormData(form);
        if (formData.get("botcheck")) {
            return;
        }
        formData.set("requirement", requirement);
        formData.append("access_key", "448d2ed5-cd76-47be-b441-3b9e6279a06c");
        formData.append(
            "subject",
            prefill?.productName
                ? `Quote Request: ${prefill.productName} | FLORTEK INDUSTRIES PVT. LTD.`
                : "New Quote Request | FLORTEK INDUSTRIES PVT. LTD."
        );
        formData.append("from_name", "FLORTEK Industries PVT LTD");
        formData.append("message", requirement);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (response.ok && data.success) {
                trackEvent('generate_lead', {
                    source: 'inquiry_modal',
                    product_name: prefill?.productName,
                    product_size: prefill?.size,
                    load_class: prefill?.loadClass,
                    enquiry_type: prefill?.productName ? 'product_quote' : 'general_quote',
                });
                setStatus('success');
                form.reset();
                setRequirementText('');
                setTimeout(() => {
                    onClose();
                    setStatus('idle');
                }, 5000);
            } else {
                trackEvent('quote_form_error', { source: 'inquiry_modal' });
                setStatus('idle');
                alert(data.message || "Something went wrong. Please try again or call us directly.");
            }
        } catch (error) {
            trackEvent('quote_form_error', { source: 'inquiry_modal' });
            setStatus('idle');
            console.error("Submission error:", error);
            alert("Connection error. Please try again later.");
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="px-6 py-4 border-b border-[#0B1B3D]/10 flex justify-between items-center bg-[#FFC700]">
                            <h3 className="text-xl font-black text-[#0B1B3D]">Get a Quote</h3>
                            <button onClick={onClose} className="p-2 hover:bg-[#E6B200] rounded-full transition-colors text-[#0B1B3D]" aria-label="Close quote modal">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            {status === 'success' ? (
                                <div className="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
                                    <div className="w-16 h-16 bg-[#1B8036] text-white rounded-full flex items-center justify-center mb-4 shadow-lg shadow-[#1B8036]/30">
                                        <CheckCircle size={32} />
                                    </div>
                                    <h4 className="text-xl font-black text-[#0B1B3D] mb-2">Quote Request Submitted Successfully!</h4>
                                    <p className="text-black mb-1 font-medium">Thank you for contacting FLORTEK INDUSTRIES PVT. LTD.</p>
                                    <p className="text-black text-sm">We'll contact you shortly.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                                    {prefill?.productName && (
                                        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#EFF8F1] border border-[#1B8036]/25">
                                            <Package size={16} className="text-[#1B8036] shrink-0 mt-0.5" />
                                            <div className="text-xs min-w-0">
                                                <p className="font-black text-[#111812] truncate">{prefill.productName}</p>
                                                <p className="text-[#3A473C] font-semibold mt-0.5">
                                                    {[prefill.size, prefill.loadClass].filter(Boolean).join(' • ')}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-black mb-1">Name</label>
                                            <input required name="name" type="text" className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none transition-all text-black font-medium" placeholder="John Doe" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-black mb-1">Phone</label>
                                            <input required name="phone" type="tel" className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none transition-all text-black font-medium" placeholder="+91..." />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-black mb-1">Email</label>
                                            <input required name="email" type="email" className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none transition-all text-black font-medium" placeholder="john@company.com" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-black mb-1">Country</label>
                                            <select required name="country" className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none transition-all bg-white text-black font-medium h-[44px]">
                                                <option value="India">India</option>
                                                <option value="United Arab Emirates">United Arab Emirates (UAE)</option>
                                                <option value="United States">United States (USA)</option>
                                                <option value="Saudi Arabia">Saudi Arabia (KSA)</option>
                                                <option value="Oman">Oman</option>
                                                <option value="Qatar">Qatar</option>
                                                <option value="Kuwait">Kuwait</option>
                                                <option value="Bahrain">Bahrain</option>
                                                <option value="Germany">Germany</option>
                                                <option value="United Kingdom">United Kingdom (UK)</option>
                                                <option value="Canada">Canada</option>
                                                <option value="Australia">Australia</option>
                                                <option value="Other">Other Country</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-black mb-1">Requirement</label>
                                        <textarea
                                            required
                                            name="requirement"
                                            rows="4"
                                            value={requirementText}
                                            onChange={(e) => setRequirementText(e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none transition-all text-black font-medium text-sm"
                                            placeholder="Describe your requirement..."
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                                        <Button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            variant="primary"
                                            className="w-full justify-center font-black uppercase tracking-wider text-xs py-3.5"
                                        >
                                            {status === 'submitting' ? (
                                                <>
                                                    <Loader size={16} className="animate-spin mr-2" /> Submitting...
                                                </>
                                            ) : (
                                                <>
                                                    Send Request <Send size={16} className="ml-2" />
                                                </>
                                            )}
                                        </Button>
                                        <a
                                            href={`https://wa.me/918000888620?text=${whatsappMessage}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black uppercase tracking-wider text-xs py-3.5 transition-colors shadow-sm"
                                        >
                                            <MessageCircle size={16} />
                                            WhatsApp Quote
                                        </a>
                                    </div>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default InquiryModal;
