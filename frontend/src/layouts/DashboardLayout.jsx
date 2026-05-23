import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-slate-950 font-sans">
            {/* Sidebar (fixed width, full height) */}
            <Sidebar />

            {/* Main content area */}
            <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
                <Navbar />
                
                <main className="flex-1 p-6 md:p-8 bg-slate-900/10 overflow-y-auto">
                    <div className="max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default DashboardLayout;