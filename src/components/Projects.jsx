import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { SiHtml5, SiCss3, SiJavascript, SiReact } from 'react-icons/si';

const Projects = () => {
    const projects = [
        {
            title: "Weather Checking Website",
            description: "A real-time weather checking application providing accurate forecasts and environmental data.",
            tech: [
                { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
                { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
                { name: "JS", icon: <SiJavascript className="text-yellow-400" /> }
            ],
            live: "https://chakri140507.github.io/weather-checking-website/",
            github: "https://github.com/chakri140507/weather-checking-website",
            video: "https://dms.licdn.com/playlist/vid/v2/D4D05AQHfrmQ1ZV_laA/mp4-720p-30fp-crf28/B4DZgS6VVMGsBw-/0/1752663952978?e=1772280000&v=beta&t=pHJEdDqmVsHQTK4UebcWaCEto5tWdzyd-j-P7inpqmE"
        },
        {
            title: "Tic Tac Toe Game",
            description: "A classic interactive Tic Tac Toe game with a sleek, responsive design and smooth animations.",
            tech: [
                { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
                { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
                { name: "JS", icon: <SiJavascript className="text-yellow-400" /> }
            ],
            live: "https://chakri140507.github.io/stopwatch-weather-report-responsive-page/",
            github: "https://github.com/chakri140507/stopwatch-weather-report-responsive-page",
            image: "https://via.placeholder.com/400x200/1e293b/f8fafc?text=Tic+Tac+Toe"
        },
        {
            title: "Stopwatch App",
            description: "A high-precision stopwatch application with lap timing functionality and a clean user interface.",
            tech: [
                { name: "JS", icon: <SiJavascript className="text-yellow-400" /> },
                { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
                { name: "CSS", icon: <SiCss3 className="text-blue-500" /> }
            ],
            live: "https://chakri140507.github.io/stopwatch/",
            github: "https://github.com/chakri140507/stopwatch",
            image: "https://via.placeholder.com/400x200/1e293b/f8fafc?text=Stopwatch+App"
        },
        {
            title: "Netflix Clone Frontend",
            description: "A visually stunning Netflix landing page clone focusing on accurate styling and responsiveness.",
            tech: [
                { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
                { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
                { name: "JS", icon: <SiJavascript className="text-yellow-400" /> }
            ],
            github: "https://github.com/chakri140507/netflix-clone",
            video: "https://dms.licdn.com/playlist/vid/v2/D4D05AQH57RI7C6LchQ/mp4-720p-30fp-crf28/B4DZeS95cxH4Bg-/0/1750517401647?e=1772280000&v=beta&t=6pyX40G93habc6pES9Xmfttj1eMksCrceYlXWdg-2R0"
        }
    ];

    return (
        <section id="projects" className="py-12">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl font-bold mb-8 text-center">
                    My <span className="gradient-text">Projects</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-6xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            className="glass rounded-xl overflow-hidden group flex flex-col"
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                        >
                            <div className="relative overflow-hidden aspect-[16/9]">
                                {project.video ? (
                                    <video
                                        src={project.video}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    {project.live && (
                                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-white text-black rounded-full hover:scale-110 transition-transform">
                                            <FiExternalLink size={18} />
                                        </a>
                                    )}
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-white text-black rounded-full hover:scale-110 transition-transform">
                                        <FiGithub size={18} />
                                    </a>
                                </div>
                            </div>
                            <div className="p-4 flex-1 flex flex-col">
                                <h3 className="text-lg font-bold mb-1">{project.title}</h3>
                                <p className="text-[var(--text-secondary)] text-xs mb-3 line-clamp-1">
                                    {project.description}
                                </p>
                                <div className="mt-auto flex gap-2">
                                    {project.tech.map((t, idx) => (
                                        <div key={idx} className="text-lg p-1 glass rounded-md" title={t.name}>
                                            {t.icon}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
