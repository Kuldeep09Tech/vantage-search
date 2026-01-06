import React, { useState, useEffect } from 'react';
import logo from '../assets/link_only.png';

const Footer = () => {
    const [footerData, setFooterData] = useState(null);

    useEffect(() => {
        fetch('http://localhost:8080/api/footer')
            .then(res => res.json())
            .then(data => setFooterData(data))
            .catch(err => console.error("Footer fetch error:", err));
    }, []);

    return (
        <footer className="bg-black py-12 border-t border-[#222]">
            <div className="max-w-7xl auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">

                {/* Logo */}
                <img
                    src={logo}
                    alt={footerData?.logoAltText || "Logo"}
                    className="h-10 w-auto opacity-80 mb-6 grayscale hover:grayscale-0 transition-all"
                />

                {/* Dynamic Copyright */}
                <p className="text-gray-500 text-sm">
                    {footerData ? footerData.copyrightText : "© 2026 Vantage Search. All rights reserved."}
                </p>

            </div>
        </footer>
    );
};

export default Footer;