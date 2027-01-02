import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader, MessageSquare, CheckCircle } from 'lucide-react';
import Button from './Button';

const SEOInquiryForm = ({ subject = "SEO Landing Page Inquiry" }) => {
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        city: '',
        requirement: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const name = formData.name.trim();
        const phone = formData.phone.trim();
        const email = formData.email.trim();
        const city = formData.city.trim();
        const requirement = formData.requirement.trim();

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
            alert("Please enter your requirement details.");
            return;
        }

        if (e.target.elements?.botcheck?.checked) return;

        setStatus('submitting');

        const formDataObj = new FormData();
        formDataObj.append("access_key", "448d2ed5-cd76-47be-b441-3b9e6279a06c");
        formDataObj.append("subject", "New Quote Request | FLORTEK INDUSTRIES PVT. LTD.");
        formDataObj.append("from_name", "FLORTEK Industries PVT LTD");
        
        formDataObj.append("Lead Source", subject);
        formDataObj.append("name", name);
        formDataObj.append("phone", phone);
        formDataObj.append("email", email);
        formDataObj.append("city", city);
        formDataObj.append("requirement", requirement);
        formDataObj.append("message", requirement);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formDataObj
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setStatus('success');
                setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    city: '',
                    requirement: ''
                });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
            console.error("Form submit error:", error);
        }
    };

    const handleWhatsApp = () => {
        const text = encodeURIComponent(`Hello Flortek, I am visiting your website and need a quote for FRP Covers. Please assist.`);
        window.open(`https://wa.me/918000888620?text=${text}`, '_blank');
    };

    return (
        <div className="bg-[#F5F5F5] border border-[#D9D9D9] rounded-[2rem] p-6 md:p-8 shadow-xl relative overflow-hidden font-sans text-black" id="seo-quote-form">
            <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFC700] text-[#0B1B3D] text-[9px] font-black uppercase tracking-wider mb-2">
                    Quick Inquiry
                </span>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-black leading-tight">
                    Need FRP Covers?
                </h3>
                <p className="text-xs md:text-sm text-black mt-1 font-bold">
                    Get Factory Direct Pricing from FLORTEK INDUSTRIES PVT. LTD.
                </p>
            </div>

            <AnimatePresence mode="wait">
                {status === 'success' ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="text-center py-12"
                    >
                        <div className="w-16 h-16 bg-[#1B8036] text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#1B8036]/30">
                            <CheckCircle size={32} />
                        </div>
                        <h4 className="text-2xl font-black uppercase tracking-tight text-black mb-2">Quote Request Submitted Successfully!</h4>
                        <p className="text-sm text-black max-w-xs mx-auto leading-relaxed mb-1 font-medium">
                            Thank you for contacting FLORTEK INDUSTRIES PVT. LTD.
                        </p>
                        <p className="text-sm text-black max-w-xs mx-auto leading-relaxed font-medium">
                            We'll contact you shortly.
                        </p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-black mb-1">Your Name *</label>
                            <input
                                required
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none bg-white text-black text-sm font-medium transition-all"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-wider text-black mb-1">Mobile Number *</label>
                                <input
                                    required
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none bg-white text-black text-sm font-medium transition-all"
                                    placeholder="Enter 10-digit mobile number"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-wider text-black mb-1">Email Address *</label>
                                <input
                                    required
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none bg-white text-black text-sm font-medium transition-all"
                                    placeholder="you@company.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-black mb-1">City / Location *</label>
                            <input
                                required
                                name="city"
                                type="text"
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none bg-white text-black text-sm font-medium transition-all"
                                placeholder="E.g. Rajkot, Dubai, Houston"
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-wider text-black mb-1">Requirement Details *</label>
                            <textarea
                                required
                                name="requirement"
                                rows="3"
                                value={formData.requirement}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 rounded-xl border border-[#D9D9D9] focus:border-[#1B8036] focus:ring-1 focus:ring-[#1B8036] outline-none bg-white text-black text-xs font-medium resize-none transition-all"
                                placeholder="Specify sizes, quantities, loading classes (E.g. A15, B125, C250, D400)..."
                            ></textarea>
                        </div>

                        {status === 'error' && (
                            <p className="text-xs text-red-500 text-center font-bold">
                                Error sending inquiry. Please try again or contact us directly.
                            </p>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <Button
                                type="submit"
                                disabled={status === 'submitting'}
                                variant="primary"
                                className="w-full justify-center py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-[#1B8036] hover:bg-[#145C27] text-white transition-colors border border-[#1B8036]"
                            >
                                {status === 'submitting' ? (
                                    <>
                                        <Loader size={14} className="animate-spin mr-2" /> Submitting...
                                    </>
                                ) : (
                                    <>
                                        Get Free Quote <Send size={14} className="ml-2" />
                                    </>
                                )}
                            </Button>
                            <button
                                type="button"
                                onClick={handleWhatsApp}
                                className="w-full py-3.5 border border-[#1B8036] text-[#1B8036] hover:bg-[#1B8036]/10 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 bg-white"
                            >
                                <MessageSquare size={14} /> WhatsApp Inquiry
                            </button>
                        </div>
                    </form>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SEOInquiryForm;
