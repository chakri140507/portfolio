import React from 'react';
import { motion } from 'framer-motion';
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiGit, SiGithub, SiFigma, SiCanva } from 'react-icons/si';
import { FaJava, FaPython } from 'react-icons/fa';

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend",
            skills: [
                { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
                { name: "CSS3", icon: <SiCss3 className="text-blue-500" /> },
                { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
                { name: "React", icon: <SiReact className="text-cyan-400" /> },
            ]
        },
        {
            title: "Programming",
            skills: [
                { name: "Java", icon: <FaJava className="text-red-600" /> },
                { name: "Python", icon: <FaPython className="text-blue-400" /> },
            ]
        },
        {
            title: "Tools & Design",
            skills: [
                { name: "Git", icon: <SiGit className="text-orange-600" /> },
                { name: "GitHub", icon: <SiGithub className="text-gray-400" /> },
                { name: "Figma", icon: <SiFigma className="text-purple-500" /> },
                { name: "Canva", icon: <SiCanva className="text-cyan-600" /> },
            ]
        }
    ];

    return (
        <section id="skills">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-12 text-center">
                    My <span className="gradient-text">Skills</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            className="glass p-8 rounded-2xl"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-2xl font-bold mb-6 text-center underline decoration-[var(--accent-primary)] decoration-4 underline-offset-8">
                                {category.title}
                            </h3>
                            <div className="grid grid-cols-2 gap-6">
                                {category.skills.map((skill) => (
                                    <div key={skill.name} className="flex flex-col items-center gap-2 group">
                                        <div className="text-4xl p-4 rounded-xl glass group-hover:scale-110 group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-all duration-300">
                                            {skill.icon}
                                        </div>
                                        <span className="text-sm font-medium">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
