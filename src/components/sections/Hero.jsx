import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../../data/portfolio';

const Hero = () => {
    const [imgSrc, setImgSrc] = useState('/profile.jpeg');
    const fallbackImg = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80";

    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-white dark:bg-slate-950">
            {/* Background decoration */}
            <div className="absolute top-1/4 left-[-10%] w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-[-10%] w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block text-sm font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-4 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 rounded-full"
                        >
                            Professional Portfolio
                        </motion.span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight leading-[1.1]">
                            Hi, I am <br />
                            <span className="text-indigo-600 dark:text-indigo-400">{personalDetails.name}</span>
                        </h1>
                        <h3 className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-200 mb-6">
                            {personalDetails.role}
                        </h3>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            {personalDetails.tagline}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#projects"
                                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-500/20"
                            >
                                View My Projects
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#contact"
                                className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 rounded-2xl font-bold transition-all shadow-sm"
                            >
                                Contact Me
                            </motion.a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="hidden lg:flex justify-center"
                    >
                        <div className="w-[400px] h-[400px] relative">
                            {/* Decorative rings */}
                            <div className="absolute inset-0 border-2 border-dashed border-indigo-200 dark:border-indigo-900/50 rounded-full animate-[spin_20s_linear_infinite]" />
                            <div className="absolute -inset-4 border-2 border-indigo-100 dark:border-indigo-900/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

                            <div className="absolute inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-3xl opacity-20 dark:opacity-40 animate-pulse" />

                            <div className="relative z-10 w-full h-full rounded-full border-8 border-white dark:border-slate-900 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] dark:shadow-indigo-500/10 overflow-hidden group">
                                <img
                                    src={imgSrc}
                                    onError={() => setImgSrc(fallbackImg)}
                                    alt={personalDetails.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-indigo-900/0 group-hover:bg-indigo-900/10 transition-colors duration-500" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

