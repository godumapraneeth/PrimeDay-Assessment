import { useState, useEffect } from "react";
import { X } from "lucide-react";

const NoteEditor = ({ isOpen, onClose, onSave, noteToEdit }) => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (noteToEdit) {
            setTitle(noteToEdit.title);
            setContent(noteToEdit.content);
        } else {
            setTitle("");
            setContent("");
        }
    }, [noteToEdit, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ title, content });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {noteToEdit ? "Edit Note" : "Add New Note"}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Note Title"
                        className="w-full rounded-lg border bg-gray-50 p-3 focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        required
                    />
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Take a note..."
                        className="w-full rounded-lg border bg-gray-50 p-3 focus:ring-2 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        rows="6"
                        required
                    />
                    <button type="submit" className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700">
                        {noteToEdit ? "Save Changes" : "Add Note"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default NoteEditor;