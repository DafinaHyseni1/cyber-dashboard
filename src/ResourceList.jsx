import ResourceCard from "./ResourceCard";

function ResourceList({ resources }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {resources.map((res) => (
        <ResourceCard key={res.id} resource={res} />
      ))}
    </div>
  );
}

export default ResourceList;
