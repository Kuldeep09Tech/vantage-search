import React, { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

const Founders = () => {
    const [founders, setFounders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/founders')
            .then(res => res.json())
            .then(data => {
                setFounders(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Founders fetch error:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return null;

    return (
        <section className="bg-gray-50 py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-butter-dark">
                        Meet The Founders
                    </h2>
                    <div className="w-24 h-1.5 bg-butter-red mx-auto mt-6 rounded-full opacity-80"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {founders.map((founder) => (
                        <div
                            key={founder.id}
                            className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="flex items-center gap-5 mb-6">
                                <div className="relative">
                                    <div className="w-20 h-20 rounded-full p-[3px] border-2 border-butter-red">
                                        <img
                                            src={founder.image}
                                            alt={founder.name}
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-butter-dark">
                                        {founder.name}
                                    </h3>
                                    <p className="text-butter-red font-medium text-lg">
                                        {founder.title}
                                    </p>
                                </div>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-6 text-base">
                                {founder.description}
                            </p>

                            <a
                                href={founder.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-butter-red font-semibold hover:opacity-80 transition-opacity"
                            >
                                View on LinkedIn
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Founders;