import React from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="glass py-12 border-t border-[var(--glass-border)]">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-2xl font-bold gradient-text mb-4">RCR.</h2>
                <p className="text-[var(--text-secondary)] mb-8 max-w-md mx-auto">
                    Crafting modern digital experiences with code and creativity. Let's build something amazing together.
                </p>

                <div className="flex justify-center gap-6 mb-8">
                    <a href="https://github.com/chakri140507" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-[var(--accent-primary)] transition-colors">
                        <FiGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/chakradhar-reddy-ramala-7389a4282/" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-[var(--accent-primary)] transition-colors">
                        <FiLinkedin />
                    </a>
                </div>

                <p className="text-sm text-[var(--text-secondary)]">
                    © {new Date().getFullYear()} Ramala Chakradhar Reddy. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
