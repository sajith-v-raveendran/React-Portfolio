function Navbar(){
    return (
        <header className="sticky top-0 z-50 bg-gray-100/90 backdrop-blur-md">
            <nav className="max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-center gap-4 sm:gap-8 md:gap-16 py-4 md:py-8">

                    <a href="#home" className="uppercase text-xs tracking-[6px] hover:text-pink-400 transition-colors" >
                        Home
                    </a>

                    <a href="#work" className="uppercase text-xs tracking-[6px] hover:text-pink-400 transition-colors" >
                        Work
                    </a>

                    <a href="#projects" className="uppercase text-xs tracking-[6px] hover:text-pink-400 transition-colors" >
                        Project
                    </a>

                    <a href="#about" className="uppercase text-xs tracking-[6px] hover:text-pink-400 transition-colors">
                        About
                    </a>
                </div>
            </nav>
        </header>
    )
}

export default Navbar