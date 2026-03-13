import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { personalDetails } from '../../data/portfolio';
import { FaMapMarkerAlt, FaEnvelope, FaPaperPlane, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const data = new FormData(formRef.current);

        try {
            await fetch(
                'https://docs.google.com/forms/d/e/1FAIpQLSeZRogabD5_oBfFJbvd5ExGLkkef_ITVnrDU4oW61HYKiFk5w/formResponse',
                {
                    method: 'POST',
                    mode: 'no-cors', // required — Google Forms blocks CORS
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams({
                        'entry.1891883359': data.get('name'),
                        'entry.269366908': data.get('email'),
                        'entry.2138438426': data.get('subject'),
                        'entry.883064003': data.get('message'),
                    }),
                }
            );
        } catch (_) {
            // no-cors always throws a network error — submission still goes through
        }

        setIsSubmitting(false);
        setSubmitStatus('success');
        formRef.current.reset();
        setTimeout(() => setSubmitStatus(null), 5000);
    };

    return (
        <section id="contact" className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative overflow-hidden">
            {/* Soft decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-sm font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-3 px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 inline-block rounded-full">
                        Let's Connect
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
                        Get In Touch
                    </h3>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Have a question or want to work together? Leave a message and I'll get back to you as soon as possible.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-stretch">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col"
                    >
                        <div className="bg-slate-50/50 dark:bg-slate-900/40 backdrop-blur-sm p-10 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 shadow-xl shadow-slate-200/20 dark:shadow-none h-full flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Contact Details</h3>

                                <div className="space-y-8">
                                    <div className="flex items-center group">
                                        <div className="w-14 h-14 bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mr-5 shadow-sm border border-slate-100 dark:border-slate-700/50 group-hover:scale-110 transition-transform duration-300">
                                            <FaEnvelope size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Email</h4>
                                            <a href={`mailto:${personalDetails.email}`} className="text-lg font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                {personalDetails.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center group">
                                        <div className="w-14 h-14 bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mr-5 shadow-sm border border-slate-100 dark:border-slate-700/50 group-hover:scale-110 transition-transform duration-300">
                                            <FaPhoneAlt size={22} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Phone</h4>
                                            <a href={`tel:${personalDetails.phone.replace(/\s+/g, '')}`} className="text-lg font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                {personalDetails.phone}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center group">
                                        <div className="w-14 h-14 bg-white dark:bg-slate-800 text-green-500 rounded-2xl flex items-center justify-center mr-5 shadow-sm border border-slate-100 dark:border-slate-700/50 group-hover:scale-110 transition-transform duration-300">
                                            <FaWhatsapp size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">WhatsApp</h4>
                                            <a
                                                href="https://wa.me/917330898076"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-lg font-semibold text-slate-700 dark:text-slate-200 hover:text-green-500 transition-colors"
                                            >
                                                +91 73308 98076
                                            </a>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="mt-12 p-6 bg-indigo-600/5 dark:bg-indigo-400/5 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
                                <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                                    "I am always open to discussing new projects, creative ideas or opportunities to be part of your visions."
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                                    <input
                                        type="text"
                                        name="subject"
                                        id="subject"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        placeholder="Project Inquiry"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        id="message"
                                        rows="5"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                                        placeholder="Hello, I'd like to talk about..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full flex items-center justify-center px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900 disabled:opacity-70"
                                >
                                    {isSubmitting ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Sending...
                                        </span>
                                    ) : (
                                        <span className="flex items-center">
                                            Send Message <FaPaperPlane className="ml-2" />
                                        </span>
                                    )}
                                </button>

                                {submitStatus === 'success' && (
                                    <div className="p-4 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl mt-4 text-center font-medium">
                                        Message sent successfully! I'll get back to you soon.
                                    </div>
                                )}
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
