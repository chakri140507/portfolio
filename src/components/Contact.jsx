import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Frontend validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('Please fill in all fields.');
            return;
        }
        setStatus('Message sent successfully! (Demo)');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 3000);
    };

    return (
        <section id="contact">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-12 text-center">
                    Get In <span className="gradient-text">Touch</span>
                </h2>

                <div className="flex flex-col md:flex-row gap-12">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-6">Let's Talk!</h3>
                        <p className="text-[var(--text-secondary)] text-lg mb-10">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out to me!
                        </p>

                        <div className="flex flex-col gap-6">
                            <a href="mailto:ramalachakradharreddy@gmail.com" className="flex items-center gap-4 group">
                                <div className="p-4 glass rounded-xl group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-all">
                                    <FiMail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-[var(--text-secondary)]">Email Me</p>
                                    <p className="font-medium group-hover:text-[var(--accent-primary)] transition-colors">chakri140507@gmail.com</p>
                                </div>
                            </a>

                            <div className="flex gap-4 mt-4">
                                <a href="https://github.com/chakri140507" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-xl hover:bg-[var(--accent-primary)] hover:text-white transition-all">
                                    <FiGithub size={24} />
                                </a>
                                <a href="https://www.linkedin.com/in/chakradhar-reddy-ramala-7389a4282/" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-xl hover:bg-[var(--accent-primary)] hover:text-white transition-all">
                                    <FiLinkedin size={24} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1">
                        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium">Name</label>
                                <input
                                    type="text"
                                    className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-lg p-3 focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Your Name"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium">Email</label>
                                <input
                                    type="email"
                                    className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-lg p-3 focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium">Message</label>
                                <textarea
                                    rows="4"
                                    className="bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-lg p-3 focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="How can I help you?"
                                />
                            </div>
                            <button type="submit" className="btn-primary flex items-center justify-center gap-2">
                                <span>Send Message</span>
                                <FiSend />
                            </button>
                            {status && <p className="text-center text-sm font-medium animate-bounce">{status}</p>}
                        </form>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
