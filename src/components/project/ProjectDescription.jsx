export default function ProjectDescription({ project }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      <p><b>Name:</b> {project.name}</p>
      <p><b>Status:</b> {project.status}</p>
      <p><b>Priority:</b> {project.priority}</p>
      <p><b>Budget:</b> {project.budget || "-"}</p>
      <p><b>Start Date:</b> {project.start_date || "-"}</p>
      <p><b>End Date:</b> {project.end_date || "-"}</p>

      <div className="md:col-span-2">
        <b>Description:</b>
        <p className="text-gray-600 mt-1">
          {project.description || "-"}
        </p>
      </div>
    </div>
  );
}