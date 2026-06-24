import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import SearchBar from "./components/SearchBar";
import NoteCard from "./components/NoteCard";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    const savedTheme = JSON.parse(localStorage.getItem("theme")) || false;

    setNotes(savedNotes);
    setDarkMode(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(darkMode));
  }, [darkMode]);

  const addOrUpdateNote = (noteData) => {
    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, ...noteData } : note
        )
      );
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        ...noteData,
        pinned: false,
        createdAt: new Date().toLocaleString(),
      };

      setNotes([newNote, ...notes]);
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  const editNote = (id) => {
    setEditId(id);
  };

  const noteToEdit = notes.find((note) => note.id === editId);

  const filteredNotes = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.content.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="container">
        <SearchBar search={search} setSearch={setSearch} />

        <NoteForm
          addOrUpdateNote={addOrUpdateNote}
          noteToEdit={noteToEdit}
          editId={editId}
        />

        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              deleteNote={deleteNote}
              editNote={editNote}
              togglePin={togglePin}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;