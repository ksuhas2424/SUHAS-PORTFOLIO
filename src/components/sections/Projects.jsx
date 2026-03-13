import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/portfolio';
import { FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';

const Projects = () => {
    const [hoveredId, setHoveredId] = useState(null);

    return (
        <section id="projects" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <p className="text-indigo-600 dark:text-indigo-400 font-semibold tracking-widest text-sm uppercase mb-3">Portfolio</p>
                    <div className="flex items-end justify-between flex-wrap gap-4">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                            Featured<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Projects</span>
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm leading-relaxed">
                            A curated selection of projects that showcase my skills in design, development, and problem-solving.
                        </p>
                    </div>
                    <div className="mt-6 h-px bg-gradient-to-r from-indigo-500/50 via-violet-500/30 to-transparent" />
                </motion.div>

                {/* Vertical Project Stack */}
                <div className="flex flex-col gap-10">
                    {projects.map((project, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                onMouseEnter={() => setHoveredId(project.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className={`group relative flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 shadow-md hover:shadow-xl transition-shadow duration-500`}
                            >
                                {/* Project Number */}
                                <span className="absolute top-5 left-5 z-20 text-xs font-bold tracking-widest text-white/70 bg-slate-900/40 dark:bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
                                    0{index + 1}
                                </span>

                                {/* Image */}
                                <div className={`relative lg:w-1/2 h-64 lg:h-auto overflow-hidden flex-shrink-0 ${project.isLogo ? 'bg-white dark:bg-white flex items-center justify-center' : ''}`}>
                                    {/* Gradient overlay */}
                                    {!project.isLogo && (
                                        <div className={`absolute inset-0 z-10 transition-opacity duration-500 ${hoveredId === project.id ? 'opacity-20' : 'opacity-40'} bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent`} />
                                    )}

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className={`${project.isLogo ? 'w-2/3 h-2/3 object-contain p-6' : 'w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out'}`}
                                    />

                                    {/* Tech badges — shown on image for mobile */}
                                    <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-1.5 lg:hidden">
                                        {project.tech.map((tech, i) => (
                                            <span key={i} className="px-2.5 py-1 bg-white/15 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col justify-center p-8 lg:p-12 lg:w-1/2 gap-5">
                                    {/* Tech tags — desktop */}
                                    <div className="hidden lg:flex flex-wrap gap-2">
                                        {project.tech.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-full border border-slate-200 dark:border-slate-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div>
                                        <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm lg:text-base">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Links */}
                                    <div className="flex items-center gap-5 pt-2">
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors font-medium text-sm group/link"
                                            >
                                                <FaExternalLinkAlt className="text-xs" />
                                                <span>Live Demo</span>
                                                <FaArrowRight className="text-xs opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Accent line */}
                                <div className={`absolute bottom-0 ${isEven ? 'left-0' : 'right-0'} h-1 w-0 group-hover:w-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500 ease-out`} />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Projects;
