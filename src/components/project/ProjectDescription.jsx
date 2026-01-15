
export default function ProjectDescription({ project }) {
  return (
    <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 mb-6 sm:mb-8 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
      <p className="text-sm sm:text-base"><b>Name:</b> {project.name}</p>
      <p className="text-sm sm:text-base"><b>Status:</b> {project.status}</p>
      <p className="text-sm sm:text-base"><b>Priority:</b> {project.priority}</p>
      <p className="text-sm sm:text-base"><b>Budget:</b> {project.budget || "-"}</p>
      <p className="text-sm sm:text-base"><b>Start Date:</b> {project.start_date || "-"}</p>
      <p className="text-sm sm:text-base"><b>End Date:</b> {project.end_date || "-"}</p>

      <div className="md:col-span-2">
        <b className="text-sm sm:text-base">Description:</b>
        <p className="text-gray-600 text-sm sm:text-base mt-1 sm:mt-2">
          {project.description || "-"}
        </p>
      </div>
    </div>
  );
}