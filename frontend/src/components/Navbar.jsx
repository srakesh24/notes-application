import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const userEmail = localStorage.getItem("email") || "User";
    const userName = localStorage.getItem("name") || userEmail.split("@")[0];

    const handleLogout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <nav className="bg-slate-900/60 backdrop-blur-md border-b border-slate-800/80 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
            {/* Left side: breadcrumb/title */}
            <div className="flex items-center space-x-2">
                <span className="text-slate-400 text-sm font-medium">Pages</span>
                <span className="text-slate-600 text-sm">/</span>
                <span className="text-slate-100 text-sm font-semibold capitalize">Dashboard</span>
            </div>

            {/* Right side: user profile & logout */}
            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-cyan-500/20">
                        {userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="hidden sm:block text-left">
                        <p className="text-xs text-slate-400 font-medium">Logged in as</p>
                        <p className="text-sm text-slate-200 font-semibold leading-tight">{userName}</p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-white border border-rose-500/20 hover:border-rose-500/50 bg-rose-500/5 hover:bg-rose-500/20 transition-all duration-300 cursor-pointer shadow-lg shadow-rose-950/20"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4.5 w-4.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                    </svg>
                    <span>Sign Out</span>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;