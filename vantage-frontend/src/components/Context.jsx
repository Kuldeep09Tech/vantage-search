import React, { useState } from 'react';

const Contact = () => {
    // 1. State for form fields
    const [formData, setFormData] = useState({
        fullName: '',
        workEmail: '',
        phone: '',
        companyName: '',
        message: ''
    });

    const [status, setStatus] = useState(''); // To show success/error message

    // 2. Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 3. Handle Form Submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent page reload
        setStatus('Sending...');

        try {
            const response = await fetch('http://localhost:8080/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('Success! Your message has been sent.');
                setFormData({ fullName: '', workEmail: '', phone: '', companyName: '', message: '' }); // Clear form
            } else {
                setStatus('Failed to send. Please try again.');
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setStatus('Connection error. Is the backend running?');
        }
    };

    return (
        <section id="contact" className="bg-[#111111] py-20 lg:py-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Partner With Us</h2>
                    <p className="text-gray-400 text-lg">Tell us about your hiring needs, and we'll get to work.</p>
                    <div className="w-24 h-1.5 bg-butter-red mx-auto mt-8 rounded-full"></div>
                </div>

                <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Status Message */}
                        {status && (
                            <div className={`p-4 rounded-lg text-center font-bold ${status.includes('Success') ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                {status}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2">Full Name</label>
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                type="text"
                                placeholder="John Doe"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-butter-red focus:border-transparent transition-all"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">Work Email</label>
                                <input
                                    name="workEmail"
                                    value={formData.workEmail}
                                    onChange={handleChange}
                                    required
                                    type="email"
                                    placeholder="john@company.com"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-butter-red focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">Phone</label>
                                <input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    type="tel"
                                    placeholder="+1 (555) 123-4567"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-butter-red focus:border-transparent transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2">Company Name</label>
                            <input
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                type="text"
                                placeholder="Acme Inc."
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-butter-red focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-2">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="4"
                                placeholder="We are looking for a VP of Sales..."
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-butter-red focus:border-transparent resize-none transition-all"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-butter-red text-butter-dark font-bold text-lg py-4 rounded-lg hover:bg-[#ff8f8f] hover:shadow-lg transition-all mt-4"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;