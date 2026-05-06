import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useState, useEffect } from "react";

const NoteDetail = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editNote, setEditNote] = useState({
    title: "",
    content: "",
    category: "",
  });

  useEffect(() => {
    const fetchSingleNote = async () => {
      try {
        const response = await api.get(`/note/${id}`);
        setNote(response.data);
        setEditNote({
          title: response.data.title,
          content: response.data.content,
          category: response.data.category,
        });
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSingleNote();
  }, [id]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditNote((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put("note/update", { id, ...editNote });
      setNote({ ...editNote });
      alert("Note updated Successfully");
      setIsEditing((prev) => !prev);
    } catch (error) {
      alert("Note updated failed");
      console.log(error);
    }
  };
  const handleDelete = async (e) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await api.delete(`note/delete/${id}`);
      alert("Note deleted Successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Note unable to delete");
    }
  };
  const categoryStyles = {
    work: "bg-red-100 text-red-700",
    casual: "bg-green-100 text-green-700",
    study: "bg-yellow-100 text-yellow-700",
  };
  if (loading) {
    return (
      <p className="text-white text-center mt-10">Loading note content...</p>
    );
  }
  if (!note) {
    return (
      <div className="text-center mt-10">
        <p className="text-white text-xl">Note not found.</p>
        <button
          onClick={() => navigate("/")}
          className="text-white bg-gray-400 px-3 rounded-md mb-4 hover:bg-gray-700"
        >
          Return to Home
        </button>
      </div>
    );
  }
  return (
    <>
      {isEditing ? (
        <div className="max-w-3xl mx-auto w-full bg-slate-50 p-6 sm:p-8 rounded-[28px] shadow-xl border border-slate-200 mt-10">
          <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-2">
              <label className="font-semibold text-lg sm:text-xl">Title</label>
              <input
                required
                className="w-full border border-slate-300 bg-white px-4 py-3 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                value={editNote.title}
                name="title"
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <label className="font-semibold text-lg sm:text-xl">
                Content
              </label>
              <textarea
                required
                className="w-full border border-slate-300 bg-white px-4 py-3 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300 h-44 resize-none"
                value={editNote.content}
                name="content"
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="grid gap-2">
              <label className="font-semibold text-lg sm:text-xl">
                Category
              </label>
              <select
                className="w-full border border-slate-300 bg-white px-4 py-3 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-300"
                value={editNote.category}
                onChange={(e) =>
                  setEditNote({ ...editNote, category: e.target.value })
                }
              >
                <option value="work">Work</option>
                <option value="casual">Casual</option>
                <option value="study">Study</option>
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button className="w-full bg-sky-600 text-white py-3 rounded-2xl shadow-lg hover:bg-sky-700 transition duration-150">
                Save Changes
              </button>
              <button
                className="w-full bg-red-500 text-white py-3 rounded-2xl shadow-lg hover:bg-red-700 transition duration-150"
                onClick={handleDelete}
              >
                Delete Note
              </button>
            </div>
          </form>
          <button
            className="mt-4 w-full sm:w-auto px-4 py-3 rounded-2xl text-sm bg-slate-200 text-slate-700 hover:bg-slate-300 transition duration-150"
            onClick={() => setIsEditing((prev) => !prev)}
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto w-full bg-white p-6 sm:p-8 rounded-[28px] shadow-xl border border-slate-200 mt-10">
          <button
            onClick={() => navigate(-1)}
            className="text-white bg-gray-500 px-4 py-3 rounded-2xl mb-6 hover:bg-gray-600 transition duration-150"
          >
            ← Back to Vault
          </button>
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-6">
            <div className="space-y-3 md:max-w-xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 break-words">
                {note.title}
              </h1>
              <span
                className={`${categoryStyles[note.category]} inline-flex items-center px-3 py-1 rounded-full text-sm shadow-sm shadow-gray-200`}
              >
                {note.category}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 gap-3">
              <button
                className="w-full sm:w-auto px-4 py-3 rounded-2xl text-sm bg-blue-100 text-slate-800 shadow-md hover:bg-blue-200 transition duration-150"
                onClick={() => setIsEditing((prev) => !prev)}
              >
                Edit Note
              </button>
              <button
                className="w-full sm:w-auto px-4 py-3 rounded-2xl text-sm bg-red-500 text-white shadow-md hover:bg-red-600 transition duration-150"
                onClick={handleDelete}
              >
                Delete Note
              </button>
            </div>
          </div>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
            {note.content}
          </div>
        </div>
      )}
    </>
  );
};

export default NoteDetail;
