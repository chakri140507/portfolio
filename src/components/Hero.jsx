import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center text-center">
            <div className="z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-2xl font-medium mb-4">Hello, I'm</h2>
                    <h1 className="text-6xl font-bold mb-6">
                        <span className="gradient-text">Ramala Chakradhar Reddy</span>
                    </h1>
                    <h3 className="text-4xl font-bold mb-8 h-20">
                        I'm a {' '}
                        <span style={{ color: 'var(--accent-primary)' }}>
                            <Typewriter
                                words={['Frontend Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Tech Explorer']}
                                loop={true}
                                cursor
                                cursorStyle='|'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </span>
                    </h3>
                    <p className="max-w-2xl mx-auto text-[var(--text-secondary)] text-lg mb-10">
                        2nd Year Computer Science student at KL University. Passionate about building impactful digital solutions and crafting seamless user experiences.
                    </p>
                    <div className="flex gap-6 justify-center">
                        <a href="#projects" className="btn-primary">View My Work</a>
                        <a href="#contact" className="px-8 py-3 rounded-lg glass font-semibold hover:scale-105 transition-all">Contact Me</a>
                    </div>
                </motion.div>
            </div>

            {/* Background Decoration */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--accent-primary)] opacity-20 blur-[100px] rounded-full animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--accent-secondary)] opacity-10 blur-[120px] rounded-full animate-pulse"></div>
        </section>
    );
};

export default Hero;
