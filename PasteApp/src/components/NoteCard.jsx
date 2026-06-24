function NoteCard({ note, deleteNote, editNote, togglePin }) {
  return (
    <div className="note-card">
      <h3>
        {note.pinned && "📌"} {note.title}
      </h3>

      <small>{note.category}</small>

      <p>{note.content}</p>

      <span>{note.createdAt}</span>

      <div className="actions">
        <button onClick={() => editNote(note.id)}>✏ Edit</button>

        <button onClick={() => togglePin(note.id)}>
          {note.pinned ? "Unpin" : "Pin"}
        </button>

        <button onClick={() => deleteNote(note.id)}>
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;