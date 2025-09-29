import { useState, useEffect } from "react";
import { Pencil, Trash2, X } from "lucide-react";

const NoteCard = ({ note, onUpdate, onDelete, onOpenModal }) => {
    return (
        <div
            onClick={onOpenModal}
            className="group relative cursor-pointer rounded-xl border bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
        >
            <div className="absolute top-0 left-0 h-1 w-full rounded-t-xl bg-indigo-500"></div>

            <h4 className="text-lg font-bold text-gray-800 dark:text-white">{note.title}</h4>
            <p className="mt-2 text-gray-600 line-clamp-4 dark:text-gray-300">{note.content}</p>

            <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
                {new Date(note.createdAt || Date.now()).toLocaleDateString()}
            </p>

            <div className="absolute top-4 right-4 flex space-x-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button
                    onClick={(e) => {
                        e.stopPropagation(); 
                        onUpdate(note);
                    }}
                    className="rounded-full bg-gray-100 p-2 text-blue-600 hover:bg-blue-100 dark:bg-gray-700 dark:text-blue-400 dark:hover:bg-gray-600"
                    aria-label="Edit note"
                >
                    <Pencil size={16} />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(note._id);
                    }}
                    className="rounded-full bg-gray-100 p-2 text-red-600 hover:bg-red-100 dark:bg-gray-700 dark:text-red-400 dark:hover:bg-gray-600"
                    aria-label="Delete note"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    );
};

const NoteViewModal = ({ isOpen, onClose, note, onUpdate, onDelete }) => {
    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose} 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
            <div
                onClick={(e) => e.stopPropagation()} 
                className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800"
            >
                <div className="flex items-start justify-between">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{note.title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" aria-label="Close modal">
                        <X size={24} />
                    </button>
                </div>

                <div className="mt-4 max-h-[60vh] overflow-y-auto pr-2">
                    <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">{note.content}</p>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={() => { onUpdate(note); onClose(); }}
                        className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:hover:bg-blue-900/75"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => { onDelete(note._id); onClose(); }}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};


const Note = ({ note, onUpdate, onDelete }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <NoteCard 
                note={note} 
                onUpdate={onUpdate} 
                onDelete={onDelete} 
                onOpenModal={() => setIsModalOpen(true)} 
            />
            <NoteViewModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                note={note} 
                onUpdate={onUpdate} 
                onDelete={onDelete} 
            />
        </>
    );
};

export default Note;