import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';

const Education = () => {
    return (
        <section id="education">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-12 text-center">
                    My <span className="gradient-text">Education</span>
                </h2>

                <div className="max-w-3xl mx-auto">
                    <motion.div
                        className="glass p-10 rounded-3xl relative overflow-hidden"
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 text-[var(--accent-primary)]">
                            <FiBookOpen />
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Bachelor of Technology in Computer Science</h3>
                            <h4 className="text-[var(--accent-primary)] text-xl font-medium mb-6">KL University, Vijayawada</h4>
                            <p className="text-lg text-[var(--text-secondary)] mb-8">
                                Currently in my **2nd Year**, maintaining a strong focus on core CS concepts, software engineering principles, and emerging technologies.
                            </p>

                            <div className="flex gap-10">
                                <div>
                                    <h5 className="font-bold text-2xl">2024 - 2028</h5>
                                    <p className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">Expected Completion</p>
                                </div>
                                <div className="w-[2px] bg-[var(--glass-border)]"></div>
                                <div>
                                    <h5 className="font-bold text-2xl">Vijayawada, India</h5>
                                    <p className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">Location</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default Education;
