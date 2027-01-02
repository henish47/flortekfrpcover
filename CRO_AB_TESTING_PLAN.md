# FLORTEK — A/B Testing Strategy (Phase 7 CRO)

> No winning variants are declared until sufficient real traffic & conversions are measured. No misleading scarcity/urgency tests permitted.

| Experiment | Hypothesis | Control vs Variant | Primary Metric | Guardrail |
|---|---|---|---|---|
| 1. Mobile Sticky Bar | Sticky `Call | WhatsApp | Get Quote` lifts mobile enquiry rate | Floating circles vs Sticky bar (implemented) | Mobile `generate_lead` + `whatsapp_click` | CLS / bounce rate |
| 2. Homepage Primary CTA | Clearer intent label increases product discovery | "Explore Products" vs "Find Your Cover Size" | `/products` & `/sizes` CTR | Bounce rate |
| 3. Short vs Extended Form | Fewer required fields lifts completion | 4 fields + note vs adding optional Qty/City | Form completion rate | Lead qualification rate |
| 4. Multi-Product Quote List | RFQ list helps contractors bundling multiple sizes | Single-product modal vs multi-item list | Combined bulk quote submissions | Page JS/INP |
| 5. Catalogue Download Placement | Placing Size Chart PDF near `/sizes` hero boosts downloads | Footer/modal only vs inline CTA | `file_download` rate | Scroll depth |
