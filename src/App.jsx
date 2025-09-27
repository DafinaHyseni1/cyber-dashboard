import { useState, useEffect } from "react";
import ResourceList from "./ResourceList";
import DarkModeToggle from "./DarkModeToggle";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";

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
        Cybersecurity Learning Dashboard
      </h1>

      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <SearchBar search={search} setSearch={setSearch} />
      <CategoryFilter
        categories={categories}
        filter={filter}
        setFilter={setFilter}
      />

      <ResourceList resources={filteredResources} />
    </div>
  );
}

export default App;
