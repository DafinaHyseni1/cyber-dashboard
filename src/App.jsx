import { useState, useEffect } from "react";
import ResourceList from "./ResourceList";

function App() {
  const [resources, setResources] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const categories = ["All", "Web Security", "Networking", "CTFs"];

  useEffect(() => {
    fetch("http://localhost:5000/api/resources")
      .then((res) => res.json())
      .then((data) => setResources(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const filteredResources = resources.filter((res) => {
    const matchesCategory = filter === "All" || res.category === filter;
    const matchesSearch =
      res.title.toLowerCase().includes(search.toLowerCase()) ||
      res.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen p-8 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <h1 className="text-3xl font-bold text-blue-500 mb-4">
        Cybersecurity Learning Dashboard 🚀
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="px-4 py-2 mb-4 rounded bg-gray-800 text-white dark:bg-gray-200 dark:text-black"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <input
        type="text"
        placeholder="Search resources..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-2 mb-4 w-full max-w-md rounded border border-gray-300 dark:border-gray-600"
      />

      <div className="flex gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded transition-colors duration-200 ${
              filter === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ResourceList resources={filteredResources} />
    </div>
  );
}

export default App;
