
import { useState, useEffect } from "react";

const COLORS = ["bg-yellow-200", "bg-green-200", "bg-blue-200", "bg-pink-200"];

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ title: "", content: "", color: COLORS[0] });
  const [error, setError] = useState("");
  const [editingNote, setEditingNote] = useState(null);

 
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

 
  useEffect(() => {
    if (editingNote) setForm(editingNote);
  }, [editingNote]);

  const validate = () => {
    if (!form.content.trim()) return "Content is required";
    if (form.title.length > 100) return "Title too long";
    if (notes.some(n => n.id !== form.id && n.title === form.title && n.content === form.content))
      return "Duplicate note";
    return "";
  };

  const addOrUpdateNote = () => {
    const err = validate();
    if (err) return setError(err);

    if (editingNote) {
      setNotes(notes.map(n =>
        n.id === editingNote.id
          ? { ...form, id: n.id, pinned: n.pinned, archived: n.archived, created: n.created }
          : n
      ));
      setEditingNote(null);
    } else {
      // Add new
      const newNote = {
        id: Date.now(),
        ...form,
        pinned: false,
        archived: false,
        created: new Date().toISOString()
      };
      setNotes([newNote, ...notes]);
    }

    setForm({ title: "", content: "", color: COLORS[0] });
    setError("");
  };

  const deleteNote = id => {
    if (confirm("Delete this note?")) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const togglePin = id => {
    setNotes(notes.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n));
  };

  const toggleArchive = id => {
    setNotes(notes.map(n => n.id === id ? { ...n, archived: !n.archived } : n));
  };

  
  const filteredActive = notes.filter(n =>
    !n.archived &&
    (n.title.toLowerCase().includes(search.toLowerCase()) ||
     n.content.toLowerCase().includes(search.toLowerCase()))
  );

  const sortedActive = filteredActive.sort((a, b) => b.pinned - a.pinned);

  const archivedNotes = notes.filter(n => n.archived);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Notes App</h1>

  
      
      {/* Note Form */}
      <div className="p-4 border rounded mb-4">
        <input
          className="w-full p-2 border rounded mb-2"
          placeholder="Title (optional)"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="w-full p-2 border rounded mb-2"
          placeholder="Content"
          value={form.content}
          onChange={e => setForm({ ...form, content: e.target.value })}
        />

        {/* Color Picker */}
        <div className="flex gap-2 mb-2">
          {COLORS.map(c => (
            <div
              key={c}
              className={`w-6 h-6 rounded cursor-pointer ${c} ${form.color === c ? "ring-2 ring-black" : ""}`}
              onClick={() => setForm({ ...form, color: c })}
            />
          ))}
        </div>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <button
          onClick={addOrUpdateNote}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {editingNote ? "Update Note" : "Add Note"}
        </button>
      </div>
       <input
        className="w-full p-2 border rounded mb-4"
        placeholder="Search active notes..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Active Notes */}
      <h2 className="text-xl font-bold mb-2">Active Notes</h2>
      {sortedActive.length === 0 ? (
        <p className="text-gray-500 mb-4">No active notes found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {sortedActive.map(note => (
            <div key={note.id} className={`p-4 rounded shadow ${note.color}`}>
              <h2 className="font-bold">{note.title}</h2>
              <p className="text-sm mb-2">{note.content}</p>
              <div className="flex justify-between text-sm">
                <button onClick={() => togglePin(note.id)}>📌</button>
                <button onClick={() => toggleArchive(note.id)}>📦</button>
                <button onClick={() => deleteNote(note.id)}>🗑️</button>
                <button onClick={() => setEditingNote(note)}>✏️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Archived Notes */}
      <h2 className="text-xl font-bold mb-2">Archived Notes</h2>
      {archivedNotes.length === 0 ? (
        <p className="text-gray-500">No archived notes</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {archivedNotes.map(note => (
            <div key={note.id} className={`p-4 rounded shadow ${note.color}`}>
              <h2 className="font-bold">{note.title}</h2>
              <p className="text-sm mb-2">{note.content}</p>
              <div className="flex justify-between text-sm">
                <button onClick={() => toggleArchive(note.id)}>Unarchive 📦</button>
                <button onClick={() => setEditingNote(note)}>✏️</button>
                <button onClick={() => deleteNote(note.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


