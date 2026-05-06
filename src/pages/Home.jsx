import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
const Home = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const clearFilters = () => {
    setTitle("");
    setCategory("");
  };

  useEffect(() => {
    const fetchNote = async () => {
      setLoading((prev) => !prev);
      try {
        const response = await api.get(
          `/note/search?title=${title}&category=${category}`,
        );
        setNotes(response.data);
        setError("");
      } catch (error) {
        setError("Unable to fetch notes");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    const timeoutId = setTimeout(fetchNote, 400);
    return () => clearTimeout(timeoutId);
  }, [title, category]);

  return (
    <div className="p-4 sm:p-6">
      <header className="mb-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              My Digital Vault
            </h1>
            <p className="text-blue-100 opacity-80 text-sm sm:text-base">
              Total Notes: {notes.length}
            </p>
          </div>
          <Link
            to="/note/create"
            className="px-4 py-2 sm:px-6 sm:py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 shadow-lg transition-transform active:scale-95 text-center"
          >
            + Create New Note
          </Link>
        </div>
      </header>
      {error && (
        <p className="text-red-500 text-center font-bold mb-4 shadow-md">
          Error: {error}
        </p>
      )}
      <SearchBar
        title={title}
        setTitle={setTitle}
        category={category}
        setCategory={setCategory}
      />
      {loading ? (
        <div className="flex flex-col items-center justify-center space-y-4 animate-pulse mt-20">
          <div className="h-24 w-full border-2 border-white border-transparent rounded-md animate-pulse"></div>
          <p className="text-white font-medium">Syncing with database...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notes.length === 0 && (title || category) && (
            <div className="text-center py-20 bg-white/10 rounded-xl backdrop-blur-sm">
              <span className="text-5xl">🔎</span>
              <h3 className="text-white text-xl font-bold mt-4">
                No matches found
              </h3>
              <p className="text-blue-100 opacity-70">
                Try adjusting your keywords or category.
              </p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-2 sm:px-6 sm:py-2 bg-white text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-colors text-sm sm:text-base"
              >
                Reset Filters
              </button>
            </div>
          )}

          {notes.length === 0 && !title && !category && (
            <div className="text-center py-20 border-2 border-dashed border-white/30 rounded-xl">
              <span className="text-5xl">📝</span>
              <h3 className="text-white text-xl font-bold mt-4">
                Your vault is empty
              </h3>
              <p className="text-blue-100 opacity-70 mb-4">
                Start your journey by creating your first note.
              </p>
              <Link
                to="note/create"
                className="mt-6 px-6 py-2 sm:px-8 sm:py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 shadow-lg transition-transform active:scale-95 text-sm sm:text-base"
              >
                + Create New Note
              </Link>
            </div>
          )}

          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
