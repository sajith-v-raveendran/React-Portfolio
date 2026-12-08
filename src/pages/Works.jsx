function Works(){
    return (
        <div>
            <section id="work" className="bg-[#f5f5f5] py-24 px-8">
                <div className="max-w-6xl mx-auto">
                    
                    <h2 className="text-6xl font-bold text-gray-400 mb-20">
                    Work
                    </h2>

                    <div className="space-y-16">
                    {[
                        {
                        company: "Champs Trophy",
                        date: "DECEMBER • 2016",
                        desc: "Workplace platform mobile app designed to provide long lasting feature.",
                        skills: ["HTML", "CSS", "Javascript"],
                        },
                        {
                        company: "Enovy Mobile",
                        date: "DECEMBER • 2016",
                        desc: "Workplace platform mobile app designed to provide long lasting feature.",
                        skills: ["Web Design", "Frontend"],
                        },
                        {
                        company: "Sephora",
                        date: "DECEMBER • 2016",
                        desc: "Workplace platform mobile app designed to provide long lasting feature.",
                        skills: ["Design Thinking", "User Research"],
                        },
                        {
                        company: "Vitaage",
                        date: "DECEMBER • 2016",
                        desc: "Workplace platform mobile app designed to provide long lasting feature.",
                        skills: ["HTML", "Frontend"],
                        },
                    ].map((job, index) => (
                        <div
                        key={index}
                        className="grid md:grid-cols-2 gap-12 items-start"
                        >
                        <div>
                            <h3 className="text-4xl font-semibold text-gray-600">
                            {job.company}
                            </h3>

                            <p className="mt-2 text-gray-400 uppercase text-sm tracking-wide">
                            {job.date}
                            </p>
                        </div>

                        <div>
                            <p className="text-gray-500 text-lg mb-4">
                            {job.desc}
                            </p>

                            <div className="flex flex-wrap gap-3">
                            {job.skills.map((skill) => (
                                <span
                                key={skill}
                                className="px-4 py-2 bg-gray-200 rounded-full text-xs text-gray-600"
                                >
                                {skill}
                                </span>
                            ))}
                            </div>
                        </div>
                        </div>
                    ))}
                    </div>

                </div>
            </section>
        </div>
    )
}
export default Works