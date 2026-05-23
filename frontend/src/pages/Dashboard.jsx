import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCard from "../components/DashboardCard";
import NoteCard from "../components/NoteCard";

function Dashboard() {
    const navigate = useNavigate();
    const [notes, setNotes] = useState([]);
    const [newNote, setNewNote] = useState("");
    const [loading, setLoading] = useState(true);

    const userEmail = localStorage.getItem("email") || "User";
    const userName = localStorage.getItem("name") || userEmail.split("@")[0];

    // Protect Dashboard
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
        } else {
            fetchNotes();
        }
    }, [navigate]);

    // Fetch Notes
    const fetchNotes = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const res = await axios.get(
                "http://localhost:5000/notes",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );
            setNotes(res.data);
        } catch (error) {
            console.error("Error fetching notes:", error);
        } finally {
            setLoading(false);
        }
    };

    // Add Note
    const addNote = async (e) => {
        if (e) e.preventDefault();
        if (!newNote.trim()) return;

        try {
            const token = localStorage.getItem("token");
            await axios.post(
                "http://localhost:5000/notes",
                {
                    title: newNote
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );
            setNewNote("");
            fetchNotes();
        } catch (error) {
            console.error("Error adding note:", error);
        }
    };

    // Delete Note
    const deleteNote = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await axios.delete(
                `http://localhost:5000/notes/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );
            fetchNotes();
        } catch (error) {
            console.error("Error deleting note:", error);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8 select-none">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                    <div>
                        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                            Welcome Back, <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent capitalize">{userName}</span> 👋
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">
                            Here is a summary of your workspace and notes.
                        </p>
                    </div>

                    <span className="self-start md:self-auto px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-400 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Live Connection
                    </span>
                </div>

                {/* Dashboard Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <DashboardCard
                        title="Total Notes"
                        value={notes.length}
                    />
                    <DashboardCard
                        title="Tasks Completed"
                        value="8"
                    />
                    <DashboardCard
                        title="Productivity"
                        value="92%"
                    />
                </div>

                {/* Create Note Input Card */}
                <div className="bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl border border-slate-800/80">
                    <h2 className="text-base font-bold text-slate-200 mb-4">
                        Quick Add Note
                    </h2>
                    <form onSubmit={addNote} className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Type a new note title..."
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            className="flex-1 px-4 py-3 bg-slate-950/40 border border-slate-800 focus:border-cyan-500/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm outline-none transition-all duration-300 focus:ring-4 focus:ring-cyan-500/10"
                        />
                        <button
                            type="submit"
                            disabled={!newNote.trim()}
                            className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-cyan-400 hover:from-cyan-400 hover:to-cyan-300 text-slate-950 font-bold rounded-xl text-sm transition-all duration-300 cursor-pointer shadow-lg shadow-cyan-500/10 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shrink-0"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Add Note</span>
                        </button>
                    </form>
                </div>

                {/* Notes Section */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-slate-200">
                        Recent Notes
                    </h2>

                    {loading ? (
                        <div className="py-12 flex justify-center items-center">
                            <div className="w-8 h-8 rounded-full border-3 border-slate-800 border-t-cyan-500 animate-spin" />
                        </div>
                    ) : notes.length === 0 ? (
                        <div className="text-center py-16 px-4 bg-slate-900/20 rounded-2xl border border-dashed border-slate-800/80 flex flex-col items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-slate-800/40 text-slate-600 flex items-center justify-center mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-slate-300 font-semibold text-sm">No notes found</h3>
                            <p className="text-slate-500 text-xs mt-1 max-w-xs">
                                Create your first note by typing a title in the quick add form above.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {notes.map((note) => (
                                <NoteCard
                                    key={note.id}
                                    title={note.title}
                                    onDelete={() => deleteNote(note.id)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}

export default Dashboard;