function Navbar(){
    return (
        <div className="sticky top-0 z-50">
            <nav className="sticky top-0 z-50 bg-gray-100/90 backdrop-blur-md">
                <div className="flex justify-center gap-16 py-8">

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
        </div>
    )
}

export default Navbar