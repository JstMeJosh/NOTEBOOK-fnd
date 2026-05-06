const SearchBar = ({ title, setCategory, category, setTitle }) => {
  return (
    <div className="flex gap-4 mb-6 justify-center sticky top-2 z-10">
    
      <input
        placeholder="Search titles..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 rounded-md border border-white focus:border-white outline-none text-white shadow-sm shadow-red-100 backdrop-blur-sm"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 rounded-md border border-white bg-transparent focus:border-gray-400 outline-none text-white shadow-sm shadow-red-100 rounded-m cursor-pointer"
      >
        <option className="bg-white text-gray-700" value="">All Categories</option>
        <option className="bg-red-100 text-red-700" value="work">Work</option>
        <option className="bg-green-100 text-green-700" value="casual">Casual</option>
        <option className="bg-yellow-100 text-yellow-700" value="study">Study</option>
      </select>
    </div>
  );
};

export default SearchBar;
