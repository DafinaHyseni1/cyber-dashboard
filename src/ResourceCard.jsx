export default function ResourceCard({ resource }) {
  return (
    <div className="p-4 rounded-lg shadow-lg bg-white dark:bg-gray-800 transition-colors duration-300">
      <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
        {resource.title}
      </h2>
      <p className="mb-2 text-gray-600 dark:text-gray-300">
        {resource.description}
      </p>
      <p className="mb-2 text-sm font-medium text-gray-500 dark:text-gray-400">
        {resource.category}
      </p>
      <a
        href={resource.link}
        target="_blank"
        className="text-blue-500 hover:underline"
      >
        Visit
      </a>
    </div>
  );
}

