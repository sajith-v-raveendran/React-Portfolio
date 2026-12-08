import about from '../assets/about.png';
function About(){
    return (
        <div>
            <section id="about" className="container mx-auto px-8 py-16">
                <h2 className="text-6xl font-bold text-gray-400 mb-20">
                    About
                </h2>

                <p className="text-gray-500 leading-8">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet
                laboriosam distinctio deserunt. Molestiae natus quaerat deleniti
                doloribus temporibus, modi ullam architecto nemo.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-12">
                    <img src={about} alt="About" className="w-full shadow-md" />

                    <div className="bg-pink-100 p-8 shadow-md">
                        <h3 className="text-xl font-bold text-gray-700">
                        Let's Work Together
                        </h3>

                        <p className="mt-4 text-gray-500">
                        john@example.com
                        </p>

                        <p className="text-gray-500">
                        +91 98765 43210
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About