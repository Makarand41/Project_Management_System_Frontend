import { useNavigate } from "react-router-dom";

export default function RecentProjects({ projects = [] }) {
  const navigate = useNavigate();

  return (
    <section className="mt-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Recent Projects</h2>
        <button
          onClick={() => navigate("/admin/projects")}
          className="text-indigo-600 text-sm hover:underline"
        >
          View all →
        </button>
      </div>

      {/* Empty state */}
      {projects.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
          No recent projects found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
            <div
              key={p.id}
              onClick={() => navigate(`/admin/projects/${p.id}`)}
              className="bg-white rounded-xl shadow-sm p-5 cursor-pointer
                         hover:shadow-md transition"
            >
              {/* Title */}
              <h3 className="font-semibold text-lg mb-2">
                {p.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                {p.description || "No description"}
              </p>

              {/* Meta */}
              <div className="flex items-center text-xs text-gray-400 gap-4">
                <span>👤 {p.owner_name}</span>
                {p.updated_at && (
                  <span>
                    🕒 {new Date(p.updated_at).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
