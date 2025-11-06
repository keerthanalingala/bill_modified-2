
import React, { useState } from 'react';

import { FacebookIcon } from './icons/FacebookIcon';

import { ThreadsIcon } from './icons/ThreadsIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { GithubIcon } from "./icons/GithubIcon";

const Footer: React.FC = () => {
    const [isPrivacyModalOpen, setPrivacyModalOpen] = useState(false);

    return (
        <footer className="relative bg-gradient-to-b from-white via-blue-100 to-blue-200 pt-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-2">
                        <img
                            src="/images/logo.png"
                            alt="WhatsintheBill.AI Logo"
                            className="w-14 h-14 object-contain rounded-full"
                        />
                        <div className="flex flex-col">
                            <span className="font-bold text-sm text-brand-blue tracking-wider">
                                WHATINTHEBILL.AI
                            </span>
                            <span className="text-xs text-gray-500 tracking-widest">
                                BILL SUMMARIES
                            </span>
                        </div>
                    </div>

                    <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-gray-700 font-medium">
                        <a href="#" className="hover:text-brand-blue">Current Bills</a>
                        <a href="#" className="hover:text-brand-blue">About Us</a>
                        <a href="#" className="hover:text-brand-blue">Our Teams</a>
                        <div className="relative">
                            <button
                                onClick={() => setPrivacyModalOpen(!isPrivacyModalOpen)}
                                className="hover:text-brand-blue"
                                aria-expanded={isPrivacyModalOpen}
                            >
                                Privacy Policy
                            </button>
                            {isPrivacyModalOpen && (
                                <div
                                    className="absolute bottom-full right-8 mb-4 w-[55rem] bg-brand-blue text-white rounded-lg p-4 shadow-xl z-20"
                                    role="tooltip"
                                >
                                    <p className="text-sm leading-relaxed text-center">
                                        Worried about your data and privacy? No need. We pledge that no information you send us is retained in any way. Any data you submit to us to be summarized is deleted when you close your web browser. So, be sure to do that.
                                    </p>
                                    <div className="absolute right-12 bottom-[-6px] w-3.5 h-3.5 bg-brand-blue rotate-45"></div>
                                </div>
                            )}
                        </div>
                    </nav>
                </div>
            </div>
            <div className="mt-8 bg-brand-blue py-6">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-center">
                    <p className="text-blue-200 text-sm mb-4 sm:mb-0">
                        © Copyright 2025 Whatsinthebill.ai. All Rights Reserved. Product of Hart AI & Computing Consulting
                    </p>
                    <div className="flex space-x-4">
                        <a href="https://www.facebook.com/people/Whatsinthebillai/61581540750564/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-200 transition-colors" aria-label="Facebook">
                            <FacebookIcon className="w-6 h-6" />
                        </a>

                        <a href="https://x.com/whatsinthebillx" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-200 transition-colors" aria-label="Threads">
                            <ThreadsIcon className="w-6 h-6" />
                        </a>
                        <a href="https://www.linkedin.com/company/hart-ai-computing-consulting" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-200 transition-colors" aria-label="LinkedIn">
                            <LinkedInIcon className="w-6 h-6" />
                        </a>
                        <a href="https://github.com/Hart-AI-and-Computing-Consulting-LLC/whatsinthebill.ai_public" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-200 transition-colors" aria-label="Github">
                            <GithubIcon className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
