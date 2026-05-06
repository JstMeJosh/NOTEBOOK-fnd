import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const CreateNote = () => {
  const navigate = useNavigate();
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    category: "casual",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewNote((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    // Logic: Simple validation
    if (!newNote.title.trim()) {
      return alert("Please provide a title for your note.");
    }

    try {
      await api.post("/note/create", newNote);
      alert("Note added to the Vault!");
      navigate("/"); // Logic: Return home to see the updated list
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save note.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full p-6 sm:p-8 mt-10 bg-white rounded-[28px] shadow-xl border border-slate-200">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 text-gray-800 border-b pb-2 text-center">
        New Entry
      </h2>

      <form onSubmit={handleSave} className="grid gap-5">
        <div className="grid gap-2">
          <label className="block text-sm font-medium text-gray-600">
            Title
          </label>
          <input
            name="title"
            value={newNote.title}
            onChange={handleChange}
            placeholder="What's on your mind?"
            className="w-full border border-slate-300 bg-white px-4 py-3 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
            required
          />
        </div>

        <div className="grid gap-2">
          <label className="block text-sm font-medium text-gray-600">
            Category
          </label>
          <select
            name="category"
            value={newNote.category}
            onChange={handleChange}
            className="w-full border border-slate-300 bg-white px-4 py-3 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
          >
            <option value="work">Work</option>
            <option value="casual">Casual</option>
            <option value="study">Study</option>
          </select>
        </div>

        <div className="grid gap-2">
          <label className="block text-sm font-medium text-gray-600">
            Content
          </label>
          <textarea
            name="content"
            value={newNote.content}
            onChange={handleChange}
            placeholder="Start writing..."
            className="w-full border border-slate-300 bg-white px-4 py-3 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300 h-44 resize-none"
          ></textarea>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="submit"
            className="w-full bg-sky-600 text-white py-3 rounded-2xl shadow-lg hover:bg-sky-700 transition duration-150"
          >
            Save to Vault
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full px-4 py-3 rounded-2xl text-sm bg-slate-200 text-slate-700 hover:bg-slate-300 transition duration-150"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNote;
