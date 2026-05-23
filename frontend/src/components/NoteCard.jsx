function NoteCard({ title, onDelete }) {
    return (
        <div className="group relative bg-slate-900/50 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 p-5 rounded-2xl flex justify-between items-center transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-cyan-950/5">
            {/* Background glowing gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 pr-4 flex-1">
                <h3 className="text-base font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors duration-200 leading-snug break-all">
                    {title}
                </h3>
                <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase mt-2 block">
                    Created recently
                </span>
            </div>

            {/* Delete button */}
            {onDelete && (
                <button
                    onClick={onDelete}
                    title="Delete Note"
                    className="relative z-10 p-2.5 rounded-xl text-slate-500 hover:text-rose-400 bg-slate-950/20 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all duration-300 cursor-pointer"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                </button>
            )}
        </div>
    );
}

export default NoteCard;