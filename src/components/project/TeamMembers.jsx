export default function TeamMembers({ teamMembers, projectId, navigate }) {
  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-semibold">Team Members</h3>
        <button
          onClick={() => navigate(`/admin/projects/${projectId}/users`)}
          className="text-sm text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Manage Users
        </button>
      </div>

      {teamMembers.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-sm text-center border border-dashed border-gray-300">
          <p className="text-gray-500 mb-2">No team members assigned yet</p>
          <button
            onClick={() => navigate(`/admin/projects/${projectId}/users`)}
            className="text-indigo-600 hover:text-indigo-800 text-sm"
          >
            Add team members →
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
            {teamMembers.map(member => (
              <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                <div>
                  <p className="font-semibold text-gray-800">{member.name}</p>
                  <p className="text-sm text-gray-500 mt-1">{member.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      member.role === 'ADMIN' 
                        ? 'bg-purple-100 text-purple-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {member.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex justify-between items-center">
            <span className="text-sm text-gray-600">
              {teamMembers.length} member{teamMembers.length !== 1 ? 's' : ''} in this project
            </span>
            <button
              onClick={() => navigate(`/admin/projects/${projectId}/users`)}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View all & manage →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}