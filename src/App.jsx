import { useState, useEffect } from "react";
import Home from "./pages/Home";
import NoteDetail from "./pages/NoteDetail";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CreateNote from "./pages/CreateNote";
function App() {
  const themes = [
    {
      name: "💙 Sky Vibes",
      bg: "bg-gradient-to-b from-blue-900 via-blue-600 to-blue-300 min-h-screen p-6",
      button:
        "bg-gradient-to-b from-blue-600 via-blue-400 to-blue-200 text-white p-2 rounded-sm hover:opacity-90 transition-opacity",
    },
    {
      name: "💖 Blush Dreams",
      bg: "bg-gradient-to-r from-purple-800 via-purple-500 to-pink-400 min-h-screen p-6",
      button:
        "bg-gradient-to-r from-purple-600 via-purple-400 to-pink-300 text-white p-2 rounded-sm hover:opacity-90 transition-opacity",
    },
    {
      name: "🌙 Stone Calm",
      bg: "bg-gradient-to-b from-gray-900 via-gray-600 to-gray-200 min-h-screen p-6",
      button:
        "bg-gradient-to-b from-gray-600 via-gray-400 to-gray-200 text-white p-2 rounded-sm hover:opacity-90 transition-opacity",
    },
  ];

  const [currentThemeIndex, setCurrentThemeIndex] = useState(() => {
    const saved = localStorage.getItem("themeIndex");
    return saved !== null ? parseInt(saved) : 0;
  });

  const currentTheme = themes[currentThemeIndex];

  useEffect(() => {
    localStorage.setItem("themeIndex", currentThemeIndex);
  }, [currentThemeIndex]);

  const handleThemeChange = () => {
    setCurrentThemeIndex((currentThemeIndex + 1) % themes.length);
  };

  return (
    <BrowserRouter>
      <div className={`${currentTheme.bg} p-4 sm:p-6`}>
        <button className={`${currentTheme.button} text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2`} onClick={handleThemeChange}>
          {currentTheme.name}
        </button>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/note/:id" element={<NoteDetail />} />
          <Route path="/note/create" element={<CreateNote />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
