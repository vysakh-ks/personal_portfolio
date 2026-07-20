import Button from './button'

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-[#0B1120]/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-8 h-20 flex justify-center items-center">

                <ul className="hidden md:flex gap-10">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

            </div>
        </nav>
    )
}