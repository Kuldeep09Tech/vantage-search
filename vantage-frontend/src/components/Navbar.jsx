import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/link_logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [navLinks, setNavLinks] = useState([]);
    const [loading, setLoading] = useState(true);

    // 1. Fetch Navbar data from Spring Boot
    useEffect(() => {
        fetch('http://localhost:8080/api/navbar')
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch navbar");
                return res.json();
            })
            .then((data) => {
                setNavLinks(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Navbar Error:", err);
                setLoading(false);
            });
    }, []);

    // Helper function to apply styles based on whether the item is a button or a link
    const getLinkStyle = (isButton, isMobile = false) => {
        if (isMobile) {
            return isButton
                ? "w-full block text-center bg-butter-red text-butter-dark font-semibold text-lg px-6 py-4 rounded-md shadow-sm"
                : "text-xl font-medium text-butter-dark";
        }
        return isButton
            ? "bg-butter-red text-butter-dark font-semibold px-6 py-3 rounded-md shadow-sm hover:bg-butter-hover transition-colors"
            : "text-butter-dark font-medium hover:text-butter-red transition-colors";
    };

    return (
        <nav className="w-full bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* LOGO */}
                    <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                        <img
                            src={logo}
                            alt="Vantage Search"
                            className="h-12 md:h-16 w-auto object-contain"
                        />
                    </div>

                    {/* DESKTOP MENU - from DB */}
                    <div className="hidden md:flex items-center space-x-8">
                        {!loading && navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={link.url}
                                className={getLinkStyle(link.button)} // link.button comes from your 'isButton' 
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* MOBILE HAMBURGER */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-butter-dark focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* MOBILE MENU - Dynamic from DB */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full h-screen left-0 top-20 px-6 py-8">
                    <div className="flex flex-col space-y-6">
                        {!loading && navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={link.url}
                                className={getLinkStyle(link.button, true)}
                                onClick={() => setIsOpen(false)} // Closes menu when a link is clicked
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;