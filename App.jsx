import React, { useState } from "react";
import "./index.css";
import contactImage from "./assets/image.png";

const App = () => {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // ✅ History of notes
  const [notes, setNotes] = useState([]);

  // ✅ Submit handler (Add note)
  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !subject || !message) {
      alert("Please fill all fields");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      subject,
      message,
    };

    setNotes([...notes, newNote]);

    // clear form
    setTitle("");
    setSubject("");
    setMessage("");
  };

  // ✅ Delete note
  const deleteNote = (id) => {
    const filtered = notes.filter((note) => note.id !== id);
    setNotes(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Form Section */}
      <div className="flex justify-center items-center mb-10">
        <form
          onSubmit={submitHandler}
          className="flex justify-between items-start gap-10 bg-white border-2 border-black p-6 rounded-lg shadow-md"
        >
          <div className="flex w-1/2 flex-col items-start gap-4">
            <input
              type="text"
              placeholder="Enter your name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />

            <input
              type="text"
              placeholder="Enter your subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />

            <textarea
              placeholder="Enter your message"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />

            <button
              type="submit"
              className="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600"
            >
              Add Note
            </button>
          </div>

          <img
            src={contactImage}
            alt="Contact"
            className="h-60 rounded-md object-cover"
          />
        </form>
      </div>

      {/* Notes History */}
    {/* Notes History */}
<div className="max-w-6xl mx-auto mt-10">
  <h2 className="text-2xl font-bold mb-6 text-center">Notes History</h2>

  {notes.length === 0 ? (
    <p className="text-center">No notes added yet</p>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      
      {notes.map((note) => (
        <div
          key={note.id}
          className="relative bg-yellow-200 p-4 rounded-lg shadow-lg hover:scale-105 transition transform"
        >
          {/* Pin circle */}
          <div className="absolute  left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full shadow-md"></div>

          <h3 className="font-bold text-lg">{note.title}</h3>
          <p className="text-sm text-gray-700">{note.subject}</p>
          <p className="mt-2 text-gray-800">{note.message}</p>

          <button
            onClick={() => deleteNote(note.id)}
            className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      ))}

    </div>
  )}
</div>
    </div>
  );
};

export default App;