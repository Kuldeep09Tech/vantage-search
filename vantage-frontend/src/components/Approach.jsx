import React, { useState, useEffect } from 'react';
import { ClipboardList, Users, UserCheck } from 'lucide-react';

const Approach = () => {
    const [steps, setSteps] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/approach')
            .then(res => res.json())
            .then(data => {
                setSteps(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Approach fetch error:", err);
                setLoading(false);
            });
    }, []);

    // Helper function remains same - maps icons based on array index
    const getIcon = (index) => {
        if (index === 0) return <ClipboardList className="text-butter-red" size={24} />;
        if (index === 1) return <Users className="text-butter-red" size={24} />;
        return <UserCheck className="text-butter-red" size={24} />;
    };

    if (loading) return null;

    return (
        <section id="approach" className="bg-[#111111] py-24 lg:py-32 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Approach</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        A rigorous, data-backed methodology to find the perfect match.
                    </p>
                    <div className="w-24 h-1.5 bg-butter-red mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
                    {steps.map((step, index) => (
                        <div key={step.id} className="relative">
                            {/* Uses stepNumber from DB for the badge */}
                            <div className="absolute -top-6 left-8 w-12 h-12 bg-butter-red rounded-lg flex items-center justify-center text-butter-dark font-bold text-xl shadow-lg z-10 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                                {step.stepNumber}
                            </div>

                            <div className="bg-[#1A1A1A] p-8 pt-12 rounded-2xl border border-[#333333] hover:border-butter-red/50 transition-colors duration-300 h-full">
                                <div className="flex items-center gap-3 mb-4 mt-2">
                                    {getIcon(index)}
                                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                                </div>
                                <p className="text-gray-400 leading-relaxed text-sm lg:text-base">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Approach;