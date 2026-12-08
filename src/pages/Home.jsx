import profileImage from '../assets/profile.png';
function Home(){
    return (
        <div>
            <section id="home" className="grid md:grid-cols-2 min-h-screen">
                <div className="bg-[#f5f5f5] flex flex-col">
                    <div className="flex-1 flex items-center">
                        <div className="ml-24">
                            <h1 className="text-6xl font-bold text-gray-400 leading-tight">
                            Hello
                            <br />
                            I'm John
                            <br />
                            Doe
                            </h1>

                            <div className="flex gap-6 mt-8 text-xs tracking-[4px] uppercase">
                                <span>TW.</span>
                                <span>IN.</span>
                                <span>FB.</span>
                            </div>

                            <button className="mt-10 bg-pink-100 px-10 py-5 tracking-[5px] text-sm uppercase hover:bg-pink-200 transition">
                            Download CV
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <img src={profileImage} alt="Profile" className="w-full h-screen object-cover"/>
                </div>
            </section>
        </div>
    )
}

export default Home