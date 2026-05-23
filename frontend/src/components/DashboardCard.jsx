function DashboardCard({ title, value }) {
    // Determine accent color depending on title
    let accentGradient = "from-cyan-500 to-cyan-400";
    let textAccent = "text-cyan-400";
    let bgAccent = "bg-cyan-500/10";
    let cardIcon = (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    );

    if (title.toLowerCase().includes("task") || title.toLowerCase().includes("complete")) {
        accentGradient = "from-emerald-500 to-emerald-400";
        textAccent = "text-emerald-400";
        bgAccent = "bg-emerald-500/10";
        cardIcon = (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        );
    } else if (title.toLowerCase().includes("product") || title.toLowerCase().includes("rate")) {
        accentGradient = "from-indigo-500 to-violet-500";
        textAccent = "text-indigo-400";
        bgAccent = "bg-indigo-500/10";
        cardIcon = (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        );
    }

    return (
        <div className="relative overflow-hidden bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl border border-slate-800/80 hover:border-slate-700/80 transition-all duration-300 shadow-lg hover:shadow-2xl">
            {/* Ambient Background Glow */}
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full filter blur-3xl opacity-15 bg-gradient-to-tr ${accentGradient} pointer-events-none`} />

            <div className="flex justify-between items-start relative z-10">
                <div>
                    <h2 className="text-sm font-semibold text-slate-400 tracking-wide uppercase">
                        {title}
                    </h2>
                    <h1 className="text-3xl font-extrabold text-white mt-3 tracking-tight">
                        {value}
                    </h1>
                </div>

                <div className={`p-3 rounded-xl ${bgAccent} ${textAccent} border border-slate-800 shadow-inner`}>
                    {cardIcon}
                </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center text-xs text-slate-500 relative z-10">
                <span className={`font-semibold ${textAccent} mr-1`}>+12.5%</span>
                since last week
            </div>
        </div>
    );
}

export default DashboardCard;