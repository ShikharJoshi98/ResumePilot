import Navbar from "../components/Navbar"
import { LuZap } from "react-icons/lu";
import { features, stats } from "../constants/Home";
import { BsArrowRight } from "react-icons/bs";
import { Footer } from "../components/Footer";

function Home() {
    return (
        <div className="bg-green-50">
            <Navbar />
            <section className="relative overflow-hidden bg-linear-to-b from-white to-green-50 px-2 py-18">
                <div className="flex text-green-700 items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-2 mx-auto w-fit backdrop-blur-sm">
                    <LuZap />
                    <p className="text-xs sm:text-sm font-medium tracking-wide">
                        AI-powered resume technology
                    </p>
                </div>
                <h1 className="mt-8 max-w-5xl hidden sm:block text-5xl px-2 text-center mx-auto font-semibold tracking-tight text-zinc-900 md:text-[56px]"> Land your dream job with
                    <span className="block mt-2 bg-linear-to-r from-green-600 to-emerald-400 bg-clip-text text-transparent"> AI-powered
                        <span className="text-zinc-900 ml-4">resumes.</span>
                    </span>
                </h1>
                <h1 className="mt-8 max-w-5xl block sm:hidden mx-auto text-center font-semibold tracking-tight text-zinc-900 text-4xl">
                    <span className="block">
                        Land your dream job
                    </span>
                    <span className="block">
                        with{" "}
                        <span className="bg-linear-to-r from-green-600 to-emerald-400 bg-clip-text text-transparent">
                            AI-powered
                        </span>
                    </span>
                    <span className="block text-zinc-900">
                        resumes.
                    </span>
                </h1>
                <p className="mt-7 max-w-2xl text-center mx-auto text-zinc-600">
                    Build professional resumes in minutes using intelligent AI tools
                    designed to optimize ATS performance, improve readability, and help
                    you stand out.
                </p>
                <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <button className="group relative overflow-hidden rounded-full bg-green-600 px-8 py-3 font-medium text-white transition-all duration-300 cursor-pointer hover:bg-green-700">
                        <span className="relative z-10">
                            Create Your Resume
                        </span>
                        <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    </button>

                    <button className="rounded-full border border-zinc-300 bg-white px-8 py-3 text-base font-medium text-zinc-700 transition-all cursor-pointer duration-300 hover:border-green-500 hover:text-green-600">
                        Join for free
                    </button>
                </div>
            </section >

            <section className="relative mx-auto max-w-md sm:max-w-7xl overflow-hidden px-6 py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 rounded-4xl border border-green-400 bg-white/70 p-8 shadow-xl shadow-green-100/40 backdrop-blur-xl lg:grid-cols-4 md:p-12">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-3xl border border-transparent bg-white/60 p-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-lg hover:shadow-green-100/50"
                        >
                            <h2 className="relative bg-linear-to-r from-green-700 to-emerald-500 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
                                {stat.value}
                            </h2>
                            <p className="relative mt-5 text-sm font-medium tracking-wide text-zinc-600 md:text-base">
                                {stat.label}
                            </p>
                            <div className="relative mx-auto mt-5 h-1 w-10 rounded-full bg-linear-to-r from-green-500 to-emerald-400 opacity-70 transition-all duration-500 group-hover:w-16" />
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-18 mx-auto max-w-7xl">
                <div className="px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                    <div className="max-w-5xl lg:max-w-lg">
                        <p className="text-green-700 tracking-[0.2em] text-xs font-medium">
                            BUILT FOR JOB SEEKERS. POWERED BY AI.
                        </p>
                        <h2 className="mt-5 text-3xl text-zinc-800 sm:text-4xl md:text-[42px] font-bold leading-tight">
                            Everything you need
                            <br />
                            to build the perfect resume
                        </h2>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            Create professional, ATS-friendly resumes in minutes with intelligent AI tools designed to help you stand out and get hired faster.
                        </p>
                        <button className="mt-8 flex text-lg items-center gap-2 text-green-600 hover:text-green-500 transition cursor-pointer">
                            Explore all features
                            <BsArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className="group relative overflow-hidden rounded-3xl border border-green-100 bg-white/80 p-7 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-green-300 hover:shadow-xl hover:shadow-green-100/50"
                                >
                                    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.15),transparent_65%)]" />
                                    <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-green-500 to-emerald-400 transition-transform duration-500 group-hover:scale-x-100" />
                                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-green-200 bg-linear-to-br from-green-50 to-emerald-100 transition duration-500 group-hover:scale-110 group-hover:border-green-300">
                                        <Icon className="h-7 w-7 text-green-700" />
                                    </div>
                                    <div className="relative mt-6">
                                        <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
                                            {feature.title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-zinc-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
            <section className="max-w-7xl mx-auto px-6 py-18">
                <div className="relative w-full mx-auto rounded-3xl border border-green-500/60 bg-linear-to-r from-greem-500/15 to-green-100 backdrop-blur-xl p-12 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">
                    <div className="max-w-xl text-center lg:text-left">
                        <h2 className="text-lg sm:text-3xl font-semibold text-zinc-700 leading-tight">
                            Build a Professional Resume That Helps You <span className="text-green-700">Stand Out and Get Hired.</span>
                        </h2>
                        <p className="mt-5 text-neutral-600">
                            Join thousands of professionals creating winning resumes with ResumePilot
                        </p>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-4">
                        <p className="text-zinc-600 text-sm">
                            No credit card required
                        </p>
                        <button className="px-8 py-3 rounded-xl bg-green-600 text-white border border-white/30 font-semibold hover:bg-green-700 transition-all duration-300 cursor-pointer">
                            Start for free
                        </button>
                    </div>
                </div>
            </section>
            <Footer />
        </div >
    )
}

export default Home