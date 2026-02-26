import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-12 text-center">
                    About <span className="gradient-text">Me</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                    <motion.div
                        className="lg:col-span-2 glass p-8 rounded-2xl"
                        whileInView={{ x: [-30, 0], opacity: [0, 1] }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-white text-sm">01</span>
                                    Professional Summary
                                </h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed">
                                    Dedicated **2nd Year Computer Science student** at KL University with a focus on **Frontend development**. Passionate about architecting intuitive digital solutions and solving complex engineering challenges.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-white text-sm">02</span>
                                    Technical Expertise
                                </h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed">
                                    Specializing in **React.js, JavaScript (ES6+), and Modern CSS**. Advanced proficiency in **Data Structures & Algorithms** using Java and Python, ensuring performant and scalable code.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-white text-sm">03</span>
                                    Leadership & UI/UX

                                </h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed">
                                    Proven track record in competitive programming and hackathons, including the **Smart India Hackathon**. Experienced team leader with a keen eye for **UI/UX design** (Figma), bridging the gap between aesthetics and functionality.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-6">
                        <div className="glass p-5 rounded-xl text-center hover:bg-[var(--accent-primary)] transition-all duration-300 group">
                            <h3 className="text-2xl font-bold gradient-text group-hover:text-white">SIH</h3>
                            <p className="text-xs text-[var(--text-secondary)] group-hover:text-white/80">Hackathon Participant</p>
                        </div>
                        <div className="glass p-5 rounded-xl text-center hover:bg-[var(--accent-primary)] transition-all duration-300 group">
                            <h3 className="text-2xl font-bold gradient-text group-hover:text-white">LEAD</h3>
                            <p className="text-xs text-[var(--text-secondary)] group-hover:text-white/80">Team Leadership</p>
                        </div>
                        <div className="glass p-5 rounded-xl text-center hover:bg-[var(--accent-primary)] transition-all duration-300 group">
                            <h3 className="text-2xl font-bold gradient-text group-hover:text-white">UI/UX</h3>
                            <p className="text-xs text-[var(--text-secondary)] group-hover:text-white/80">Design Enthusiast</p>
                        </div>
                        <div className="glass p-5 rounded-xl text-center hover:bg-[var(--accent-primary)] transition-all duration-300 group">
                            <h3 className="text-2xl font-bold gradient-text group-hover:text-white">REACT</h3>
                            <p className="text-xs text-[var(--text-secondary)] group-hover:text-white/80">Frontend Specialist</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
