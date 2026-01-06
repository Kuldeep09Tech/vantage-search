import React, { useState, useEffect } from 'react';

const Stats = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/stats')
            .then(res => res.json())
            .then(data => {
                setStats(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Stats fetch error:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="py-20 text-center">Loading stats...</div>;

    return (
        <section className="bg-gray-50 py-20 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-butter-dark mb-4">
                        The Talent Gap is Real
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Companies struggle to find the right fit, leading to costly delays and mis-hires.
                    </p>
                    <div className="w-24 h-1.5 bg-butter-red mx-auto mt-6 rounded-full opacity-60"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {stats.map((stat) => (
                        <div
                            key={stat.id}
                            className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center md:text-left"
                        >
                            <div className="text-5xl md:text-6xl font-bold text-butter-red mb-4 opacity-90">
                                {stat.value}
                            </div>
                            <p className="text-lg text-gray-600 font-medium leading-relaxed">
                                {stat.text}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Stats;