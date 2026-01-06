import React, { useState, useEffect } from 'react';
import { Building2, TrendingUp, Award, Briefcase, Globe, Cpu } from 'lucide-react';

const RecentMandates = () => {
    const [mandates, setMandates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/mandates')
            .then(res => res.json())
            .then(data => {
                setMandates(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Mandates fetch error:", err);
                setLoading(false);
            });
    }, []);

    const getIcon = (index) => {
        const icons = [
            <Building2 size={28} />,
            <TrendingUp size={28} />,
            <Award size={28} />,
            <Briefcase size={28} />,
            <Globe size={28} />,
            <Cpu size={28} />
        ];
        return icons[index % icons.length];
    };

    if (loading) return null;

    return (
        <section className="bg-white py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-butter-dark">
                        Recent Mandates
                    </h2>
                    <div className="w-24 h-1.5 bg-butter-red mx-auto mt-6 rounded-full opacity-80"></div>
                </div>

                {/* HORIZONTAL SCROLL CONTAINER */}
                <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory scrollbar-hide md:scrollbar-default">
                    {mandates.map((item, index) => (
                        <div
                            key={item.id}
                            className="min-w-[300px] md:min-w-[340px] bg-white p-8 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-lg transition-all duration-300 snap-center flex flex-col"
                        >
                            {/* Icon Box */}
                            <div className="w-14 h-14 bg-[#666666] rounded-xl flex items-center justify-center text-white mb-6">
                                {getIcon(index)}
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-2">
                                {item.company}
                            </h3>

                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                                {item.stats}
                            </p>

                            <div className="w-full h-px bg-gray-100 mb-6"></div>

                            <p className="text-gray-600 font-medium text-lg mt-auto">
                                {item.roles}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecentMandates;