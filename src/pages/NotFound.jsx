import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, ArrowRight, Package, Ruler, Phone } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[75vh] bg-white pt-28 pb-20 px-4 flex items-center justify-center">
      <Helmet>
        <title>Page Not Found (404) | FLORTEK</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta
          name="description"
          content="The page you requested could not be found on flortekfrpcover.com. Browse FLORTEK FRP manhole covers, sizes, FAQs, or contact our team."
        />
      </Helmet>

      <div className="max-w-2xl w-full text-center bg-[#F9FAF9] border border-gray-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFC700] text-[#0B1B3D] text-xs font-black uppercase tracking-widest mb-4">
          Error 404
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-black tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-8">
          The URL you opened does not exist or may have moved. Use the links below to explore FLORTEK&apos;s FRP composite manhole covers, size chart, or contact team.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
          <Link
            to="/products"
            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-[#1B8036] transition-colors"
          >
            <span className="flex items-center gap-3 font-bold text-black">
              <Package className="text-[#1B8036]" size={20} />
              Product Gallery (88 Designs)
            </span>
            <ArrowRight size={16} className="text-[#1B8036]" />
          </Link>
          <Link
            to="/sizes"
            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-[#1B8036] transition-colors"
          >
            <span className="flex items-center gap-3 font-bold text-black">
              <Ruler className="text-[#1B8036]" size={20} />
              Sizes &amp; Specifications
            </span>
            <ArrowRight size={16} className="text-[#1B8036]" />
          </Link>
          <Link
            to="/faq"
            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-[#1B8036] transition-colors"
          >
            <span className="font-bold text-black">FAQ &amp; Buying Guide</span>
            <ArrowRight size={16} className="text-[#1B8036]" />
          </Link>
          <Link
            to="/contact"
            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-[#1B8036] transition-colors"
          >
            <span className="flex items-center gap-3 font-bold text-black">
              <Phone className="text-[#1B8036]" size={20} />
              Contact &amp; Quote
            </span>
            <ArrowRight size={16} className="text-[#1B8036]" />
          </Link>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B8036] text-white font-bold hover:bg-[#145C27] transition-colors"
        >
          <Home size={18} />
          Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
