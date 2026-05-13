import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export function Footer() {
    return (
        <footer className="flex rounded-t-3xl md:flex-row flex-col-reverse text-white bg-green-700 gap-8 md:gap-0 md:justify-between border-t border-gray-500 max-w-7xl px-12 mx-auto py-12">
            <div className="flex flex-col gap-8">
                <div className="flex items-center gap-6">
                    <FaGithub className="hover:text-white/60 cursor-pointer" />
                    <FaTwitter className="hover:text-white/60 cursor-pointer" />
                    <FaLinkedin className="hover:text-white/60 cursor-pointer" />
                </div>
                <div className="flex flex-wrap gap-8 text-sm">
                    <a href="#" className="hover:text-white/60">Home</a>
                    <a href="#" className="hover:text-white/60">Features</a>
                    <a href="#" className="hover:text-white/60">Contact</a>
                </div>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-5 bg-green-900 rounded-full font-semibold flex items-center justify-center text-green-500 text-xs">
                            ✓
                        </div>
                        <p>
                            Created By Shikhar Joshi
                        </p>
                    </div>
                </div>
            </div>
            <h1 className="font-medium text-3xl text-white tracking-wider">ResumePilot.</h1>
        </footer>
    )
}