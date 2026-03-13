import React from 'react';
import { personalDetails } from '../data/portfolio';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                <div className="flex space-x-6 mb-6">
                    <a href={personalDetails.social.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <span className="sr-only">GitHub</span>
                        <FaGithub size={24} />
                    </a>
                    <a href={personalDetails.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <span className="sr-only">LinkedIn</span>
                        <FaLinkedin size={24} />
                    </a>
                    <a href={`mailto:${personalDetails.email}`} className="text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <span className="sr-only">Email</span>
                        <FaEnvelope size={24} />
                    </a>
                </div>
                <p className="text-center text-slate-500 dark:text-slate-400 text-sm">
                    &copy; {new Date().getFullYear()} {personalDetails.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
