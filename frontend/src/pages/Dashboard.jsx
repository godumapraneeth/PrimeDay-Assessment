import { useEffect, useState, useMemo } from "react";
import API from "../utils/axios";
import toast from "react-hot-toast";
import Note from "../pages/Note"; 
import NoteEditor from "../components/NoteEditor";
import Profile from "./Profile";
import { Plus, Search, ChevronsUpDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [profile, setProfile] = useState(null);
    const [notes, setNotes] = useState([]); 
    const [loading, setLoading] = useState(true);
    const navigate=useNavigate();
    
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("latest");

    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingNote, setEditingNote] = useState(null); 

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, notesRes] = await Promise.all([
                    API.get("/user/profile"),
                    API.get("/notes"),
                ]);
                setProfile(userRes.data);
                setNotes(notesRes.data);
            } catch (err) {
                toast.error("Failed to load dashboard data.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredAndSortedNotes = useMemo(() => {
        return notes
            .filter(note =>
                note.title.toLowerCase().includes(search.toLowerCase()) ||
                note.content.toLowerCase().includes(search.toLowerCase())
            )
            .sort((a, b) => {
                const da = new Date(a.createdAt);
                const db = new Date(b.createdAt);
                return sort === "latest" ? db - da : da - db;
            });
    }, [notes, search, sort]);


    const handleSaveNote = async (formData) => {
        try {
            if (editingNote) { 
                const { data } = await API.put(`/notes/${editingNote._id}`, formData);
                setNotes(notes.map(n => n._id === editingNote._id ? data : n));
                toast.success("Note updated!");
            } else { 
                const { data } = await API.post("/notes", formData);
                setNotes([data, ...notes]);
                toast.success("Note added!");
            }
        } catch (err) {
            toast.error(`Failed to ${editingNote ? 'update' : 'add'} note.`);
        } finally {
            setEditingNote(null);
            setIsEditorOpen(false);
        }
    };

    const handleDeleteNote = async (id) => {
        const originalNotes = [...notes];
        setNotes(notes.filter(n => n._id !== id));
        try {
            await API.delete(`/notes/${id}`);
            toast.success("Note deleted!");
        } catch (err) {
            setNotes(originalNotes);
            toast.error("Failed to delete note.");
        }
    };
    
    const openEditorForUpdate = (note) => {
        setEditingNote(note);
        setIsEditorOpen(true);
    };

    const openEditorForAdd = () => {
        setEditingNote(null);
        setIsEditorOpen(true);
    };

    if (loading) {
        return <div className="text-center mt-20 text-gray-500">Loading your workspace...</div>;
    }

    return (
        <>
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
                <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg sticky top-0 z-10 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back, {profile?.name}!</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={()=>navigate("/profile")}
                                className="px-4 py-2 bg-gray-200 rounded-lg text-gray-800 hover:bg-gray-300"
                            >
                                Edit Profile
                            </button>
                        </div>
                        <button
                            onClick={openEditorForAdd}
                            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
                        >
                            <Plus size={18} /> Add Note
                        </button>
                    </div>
                </header>

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <div className="relative flex-grow">
                            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search notes..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full pl-10 p-3 rounded-lg border text-white bg-white dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                        <div className="relative">
                            <ChevronsUpDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            <select
                                value={sort}
                                onChange={e => setSort(e.target.value)}
                                className="w-full md:w-auto p-3 pr-10 rounded-lg border bg-white text-white appearance-none dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="latest">Latest First</option>
                                <option value="oldest">Oldest First</option>
                            </select>
                        </div>
                    </div>

                    {filteredAndSortedNotes.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredAndSortedNotes.map(note => (
                                <Note
                                    key={note._id}
                                    note={note}
                                    onUpdate={() => openEditorForUpdate(note)}
                                    onDelete={handleDeleteNote}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 px-6 bg-white dark:bg-gray-800 rounded-xl">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">No Notes Found</h3>
                            <p className="mt-2 text-gray-500 dark:text-gray-400">
                                {search ? "Try a different search term." : "Click 'Add Note' to get started!"}
                            </p>
                        </div>
                    )}
                </main>
            </div>
            
            <NoteEditor
                isOpen={isEditorOpen}
                onClose={() => setIsEditorOpen(false)}
                onSave={handleSaveNote}
                noteToEdit={editingNote}
            />
        </>
    );
};

export default Dashboard;