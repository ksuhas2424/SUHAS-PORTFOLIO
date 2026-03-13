import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/portfolio';
import * as SiIcons from 'react-icons/si';
import * as AiIcons from 'react-icons/ai';
import * as FaIcons from 'react-icons/fa';

const Skills = () => {
    const getIcon = (iconName) => {
        if (SiIcons[iconName]) {
            const Icon = SiIcons[iconName];
            return <Icon />;
        }
        if (AiIcons[iconName]) {
            const Icon = AiIcons[iconName];
            return <Icon />;
        }
        if (FaIcons[iconName]) {
            const Icon = FaIcons[iconName];
            return <Icon />;
        }
        return <SiIcons.SiReact />;
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { type: 'spring', stiffness: 200, damping: 20 }
        }
    };

    return (
        <section id="skills" className="py-24 bg-[#f8fbff] dark:bg-[#020617] relative overflow-hidden transition-colors duration-300">
            {/* Soft Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40 dark:opacity-20">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-100 dark:bg-blue-900 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-50 dark:bg-indigo-900 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 transition-colors">
                        Technical Proficiency
                    </h2>
                    <p className="max-w-3xl mx-auto text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed transition-colors">
                        A comprehensive overview of my technical stack and specialized domains in digital development.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-5 sm:grid-cols-7 lg:grid-cols-8 gap-3 md:gap-4"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -4, shadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
                            className="flex flex-col items-center justify-center p-3 md:p-4 bg-white dark:bg-[#0f172a] border border-slate-100 dark:border-slate-800 rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] dark:shadow-none hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-all cursor-default group"
                        >
                            <div className="text-3xl md:text-4xl mb-2 transition-transform group-hover:scale-110 drop-shadow-sm">
                                <div className="dark:hidden" style={{ color: skill.color }}>
                                    {getIcon(skill.icon)}
                                </div>
                                <div className="hidden dark:block" style={{ color: skill.darkColor || skill.color }}>
                                    {getIcon(skill.icon)}
                                </div>
                            </div>
                            <span className="text-[8px] sm:text-[9px] font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors tracking-wider text-center leading-tight">
                                {skill.name}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;

