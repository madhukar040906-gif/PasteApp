import { useEffect, useState } from "react";

function NoteForm({ addOrUpdateNote, noteToEdit, editId }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Study");

  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setCategory(noteToEdit.category);
    }
  }, [noteToEdit]);

  const handleSubmit = () => {
    if (!title || !content) return;

    addOrUpdateNote({
      title,
      content,
      category,
    });

    setTitle("");
    setContent("");
    setCategory("Study");
  };

  return (
    <div className="form">
      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Study</option>
        <option>Personal</option>
        <option>Work</option>
      </select>

      <button onClick={handleSubmit}>
        {editId ? "Update Note" : "Save Note"}
      </button>
    </div>
  );
}

export default NoteForm;