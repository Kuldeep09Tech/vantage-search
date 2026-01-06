import React, { useState, useEffect } from 'react';

const WhyButter = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/why-butter')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error loading WhyButter data:", err);
                setLoading(false);
            });
    }, []);

    if (loading) return null;

    return (
        <section id="why-butter" className="bg-white py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-butter-dark">Why Butter Search?</h2>
                    <div className="w-24 h-1.5 bg-butter-red mx-auto mt-6 rounded-full opacity-80"></div>
                </div>

                <div className="space-y-12">
                    {data.map((item) => (
                        <div key={item.id} className="flex flex-col lg:flex-row bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 overflow-hidden transition-all duration-300 ease-in-out hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] hover:-translate-y-2 cursor-pointer">
                            <div className="w-full lg:w-[40%] h-64 lg:h-auto relative">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </div>
                            <div className="w-full lg:w-[60%] p-8 lg:p-16 flex flex-col justify-center">
                                <h3 className="text-2xl md:text-3xl font-bold text-butter-dark mb-4">{item.title}</h3>
                                <p className="text-lg text-gray-500 leading-relaxed">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyButter;