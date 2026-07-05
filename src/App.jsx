import { useState, useEffect } from "react";
import "./index.css";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  // Stores the index of the note being edited
  const [editIndex, setEditIndex] = useState(null);

  // Load notes from localStorage
  const [task, setTask] = useState(() => {
    const savedNotes = localStorage.getItem("notes");

    if (savedNotes) {
      return JSON.parse(savedNotes);
    }

    return [];
  });

  // Save notes to localStorage whenever task changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(task));
  }, [task]);

  // Add or Update Note
  const submitHandler = (e) => {
    e.preventDefault();

    if (title.trim() === "" || details.trim() === "") {
      alert("Please fill in both fields.");
      return;
    }

    const copyTask = [...task];

    if (editIndex !== null) {
      // Update existing note
      copyTask[editIndex] = {
        title,
        details,
      };

      setEditIndex(null);
    } else {
      // Add new note
      copyTask.push({
        title,
        details,
      });
    }

    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  // Delete Note
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);

    // If the deleted note was being edited, reset everything
    if (editIndex === idx) {
      setEditIndex(null);
      setTitle("");
      setDetails("");
    }
  };

  // Edit Note
  const editNote = (idx) => {
    setTitle(task[idx].title);
    setDetails(task[idx].details);
    setEditIndex(idx);
  };

  return (
    <div className="container">
      <form className="left" onSubmit={submitHandler}>
        <h1>{editIndex === null ? "Add Notes" : "Edit Note"}</h1>

        <input
          type="text"
          placeholder="Enter Note Heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write Details Here..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>

        <button type="submit">
          {editIndex === null ? "Add Note" : "Update Note"}
        </button>
      </form>

      <div className="right">
        <h1>Recent Notes</h1>

        <div className="notes-container">
          {task.length === 0 ? (
            <p className="empty">No Notes Yet.</p>
          ) : (
            task.map((note, idx) => (
              <div className="note" key={idx}>
                <div>
                  <h3>{note.title}</h3>
                  <p>{note.details}</p>
                </div>

                <div className="btn-container">
                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => editNote(idx)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteNote(idx)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;