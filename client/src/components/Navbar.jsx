const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-10 py-5 bg-white border-b border-gray-400/30 max-w-7xl mx-auto">
            <h1 className="font-medium text-3xl tracking-wider">ResumePilot<span className="text-green-700">.</span></h1>
            <ul className="flex items-center gap-12">
                {["Home", "Features", "Contact"].map((navItem, index) => (
                    <li key={index} className="hover:text-green-600 text-zinc-700 cursor-pointer transition-all duration-300">{navItem}</li>
                ))}
            </ul>
            <div className="flex items-center gap-6">
                <button className="bg-green-500 cursor-pointer hover:bg-green-600 text-white rounded-full py-1 px-4">Get Started</button>
                <button className="border cursor-pointer border-green-500 text-green-500 rounded-full py-1 px-4">Login</button>
            </div>
        </nav>
    )
}

export default Navbar