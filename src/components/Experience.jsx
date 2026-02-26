import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiBriefcase } from 'react-icons/fi';

const Experience = () => {
    const experiences = [
        {
            title: "Smart India Hackathon Participant",
            company: "KL University",
            period: "2026",
            description: "Participated in the prestigious Smart India Hackathon, working on innovative solutions for real-world problems.",
            icon: <FiAward />
        },
        {
            title: "Hackathon Team Leader",
            company: "Various Events",
            period: "2026 - Present",
            description: "Led multiple teams in local and national hackathons, coordinating technical implementation and presentation.",
            icon: <FiUsers />
        },
        {
            title: "Frontend Developer Intern",
            company: "Placeholder Company",
            period: "Upcoming",
            description: "Preparing for professional experience and looking for opportunities to apply skills in a corporate environment.",
            icon: <FiBriefcase />
        }
    ];

    return (
        <section id="experience">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-12 text-center">
                    My <span className="gradient-text">Experience</span>
                </h2>

                <div className="flex flex-col gap-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className="glass p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center"
                            initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-4xl p-4 rounded-xl bg-[var(--accent-primary)] text-white">
                                {exp.icon}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-2xl font-bold">{exp.title}</h3>
                                    <span className="px-4 py-1 glass rounded-full text-sm font-medium border border-[var(--accent-primary)]">
                                        {exp.period}
                                    </span>
                                </div>
                                <h4 className="text-[var(--accent-primary)] font-medium mb-4">{exp.company}</h4>
                                <p className="text-[var(--text-secondary)]">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
