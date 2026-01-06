import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import heroImage from '../assets/hero.png';

const Hero = () => {
    // 1. State for Data, Loading, and Errors
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 2. Fetch data from Spring Boot on component mount
    useEffect(() => {
        fetch('http://localhost:8080/api/hero')
            .then((res) => {
                if (!res.ok) throw new Error(`Server Error: ${res.status}`);
                return res.json();
            })
            .then((data) => {
                setContent(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch hero data:", err);
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // 3. Handle Loading State
    if (loading) {
        return (
            <div className="h-[70vh] flex items-center justify-center bg-white">
                <div className="text-gray-400 animate-pulse font-medium">Loading Vantage Experience...</div>
            </div>
        );
    }

    // 4. Handle Error State (Shows if Backend is down or CORS error occurs)
    if (error) {
        return (
            <div className="h-[70vh] flex items-center justify-center bg-white">
                <div className="text-red-500 border border-red-100 bg-red-50 px-6 py-4 rounded-lg">
                    <strong>Connection Error:</strong> {error} <br />
                    <span className="text-sm">Please ensure Spring Boot is running on port 8080.</span>
                </div>
            </div>
        );
    }

    // 5. Final Render (Using data from 'content' state)
    return (
        <section className="bg-white pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* LEFT COLUMN: Text */}
                    <div className="text-left">
                        <div className="inline-block bg-[#FFF9E5] text-[#8B6E28] px-4 py-2 rounded-full text-sm font-bold mb-8 border border-[#FBEFCA]">
                            {content.badge}
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-butter-dark leading-[1.1] tracking-tight mb-8">
                            {content.headline.line1} <br />
                            <span className="relative inline-block">
                                <span className="relative z-10">{content.headline.highlight}</span>
                                <span className="absolute bottom-2 left-0 w-full h-4 bg-red-100 -z-0"></span>
                            </span>{' '}
                            {content.headline.line2}
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-500 leading-relaxed mb-10 max-w-lg">
                            {content.description}
                        </p>

                        {/* BUTTONS SECTION */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            {/* 1. Primary Button */}
                            <a
                                href="#contact"
                                className="group bg-butter-red text-butter-dark font-bold px-8 py-4 rounded-md shadow-[0_10px_20px_-5px_rgba(240,125,125,0.4)] hover:bg-butter-hover hover:shadow-lg transition-all inline-flex items-center justify-center sm:justify-start gap-2 text-lg w-full sm:w-auto"
                            >
                                {content.buttons.primary}
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </a>

                            {/* 2. Secondary Button */}
                            <a
                                href="#approach"
                                className="bg-white border border-gray-200 text-butter-dark font-semibold px-8 py-4 rounded-md hover:border-butter-red hover:text-butter-red transition-colors inline-flex items-center justify-center text-lg w-full sm:w-auto shadow-sm"
                            >
                                {content.buttons.secondary}
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Image */}
                    <div className="relative mt-8 lg:mt-0">
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src={heroImage}
                                alt="Hero"
                                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-butter-red/10 to-transparent pointer-events-none"></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;