import proj_1 from '../assets/proj-1.png';
import proj_2 from '../assets/proj-2.png';
import proj_3 from '../assets/proj-3.png';
function Projects() {
    return (
        <div>
            <section id="projects" className="container mx-auto px-8 py-16">

                <h2 className="text-6xl font-bold text-gray-400 mb-20">
                    Projects
                </h2>

                <div className="space-y-20">

                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <img src={proj_1} alt="Project 1" className="w-full shadow-md" />
                        <div>
                            <h3 className="text-3xl font-semibold text-gray-700 mb-4">
                                Project 1
                            </h3>
                            <p className="text-gray-500 leading-relaxed">
                                A modern digital experience focused on creating immersive
                                interfaces and user-friendly designs.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <h3 className="text-3xl font-semibold text-gray-700 mb-4">
                                Project 2
                            </h3>
                            <p className="text-gray-500 leading-relaxed">
                                Creative product visualization with modern artwork and
                                interactive user experiences.
                            </p>
                        </div>
                        <img src={proj_2} alt="Project 2" className="w-full shadow-md" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <img src={proj_3} alt="Project 3" className="w-full shadow-md"/>
                        <div>
                            <h3 className="text-3xl font-semibold text-gray-700 mb-4">
                                Project 3
                            </h3>
                            <p className="text-gray-500 leading-relaxed">
                                A branding and design project combining creativity and
                                functionality for better engagement.
                            </p>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    )
}

export default Projects