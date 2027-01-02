// Centralized business identity & NAP configuration (Updated per owner confirmations).
// Exact owner-provided legal spelling preserved pending official incorporation certificate check.

export const businessInfo = {
    brandName: "FLORTEK",
    displayLegalName: "FLORK INDUTRIES PRIVATE LIMITED", // Exact owner-provided spelling; verify against incorporation certificate
    legalStatus: "Private Limited",
    directors: ["Naresh Patel", "Nikunj Patel"],
    established: 2017,
    website: "https://www.flortekfrpcover.com",
    secondaryWebsite: "https://flortekindustries.com", // Owned by FLORTEK; consolidation pending separate approval
    gstNo: null, // Flagged: previous value 24AAHFF1407D1Z3 (4th char 'F') conflicts with Private Limited status — pending verification
    email: "flortekindustries@gmail.com",
    phones: {
        primary: {
            display: "+91 80008 88620",
            e164: "+91-8000888620",
            href: "tel:+918000888620",
            whatsapp: "https://wa.me/918000888620"
        },
        secondary: {
            display: "+91 97240 35200",
            e164: "+91-9724035200",
            href: "tel:+919724035200",
            whatsapp: "https://wa.me/919724035200"
        }
    },
    address: {
        line1: "Radhe Industrial Zone, Survey No.99/1-2",
        line2: "Plot No.4/37, Veraval Shapar",
        city: "Rajkot",
        state: "Gujarat",
        postalCode: "360024",
        country: "India",
        full: "Radhe Industrial Zone, Survey No.99/1-2, Plot No.4/37, Veraval Shapar, Rajkot - 360024, Gujarat, India"
    },
    geo: {
        latitude: 22.1509449,
        longitude: 70.7968815,
        mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=22.1509449,70.7968815"
    },
    // Owner confirmed daily timings only; operating days & weekly holiday remain pending confirmation.
    openingHours: {
        display: "09:00 AM – 06:00 PM IST",
        opens: "09:00",
        closes: "18:00"
    },
    social: {
        youtube: "https://www.youtube.com/@flortekindustries7143",
        instagram: "https://www.instagram.com/flortekfrpcover/"
    },
    pendingOwnerConfirmation: [
        "Verify exact legal spelling 'FLORK INDUTRIES PRIVATE LIMITED' against official incorporation certificate",
        "Verify GST number (previous 24AAHFF1407D1Z3 conflicts with Private Limited status) & CIN",
        "Confirm business operating days and weekly holiday",
        "Confirm secondary domain consolidation strategy (flortekindustries.com → flortekfrpcover.com)",
        "Verify exact Google Business Profile pin, visitor eligibility, and service area settings"
    ]
};

export default businessInfo;
