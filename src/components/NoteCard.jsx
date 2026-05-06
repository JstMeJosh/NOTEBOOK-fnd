import { Link } from "react-router-dom";
function NoteCard({ note }) {
  const categoryStyles = {
    work: "bg-red-100 text-red-700",
    casual: "bg-green-100 text-green-700",
    study: "bg-yellow-100 text-yellow-700",
  };
  return (
    <Link to={`/note/${note._id}`} className="block group">
        <div className="bg-white rounded-lg shadow-lg shadow-gray-400 p-4 mb-4 max-w-md mx-auto flex justify-between items-center hover:shadow-xl transition-shadow">
          <p className="font-semibold text-gray-800">{note.title}</p>
          <span
            className={`text-sm rounded-sm px-2 py-1 ${
              categoryStyles[note.category] || "bg-gray-100 text-gray-700"
            }`}
          >
            {note.category}
          </span>
        </div>
    </Link>
  );
}

export default NoteCard;
