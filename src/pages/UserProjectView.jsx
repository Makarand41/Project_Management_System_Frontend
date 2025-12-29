
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../services/api";
// import { toast } from "react-toastify";
// import UserSidebar from "../components/UserSidebar";

// export default function UserProjectView() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [project, setProject] = useState(null);
//   const [members, setMembers] = useState([]);
//   const [attachments, setAttachments] = useState([]);
//   const [comments, setComments] = useState([]);

//   const [file, setFile] = useState(null);
//   const [link, setLink] = useState("");
//   const [newComment, setNewComment] = useState("");

//   /* 🔄 Load data */
//   useEffect(() => {
//     api.get(`/auth/project-view.php?id=${id}`)
//       .then(res => setProject(res.data.project))
//       .catch(() => toast.error("Failed to load project"));

//     api.get(`/auth/project-users.php?project_id=${id}`)
//       .then(res => setMembers(res.data.users || []));

//     fetchAttachments();
//     fetchComments();
//   }, [id]);

//   const fetchAttachments = () => {
//     api.get(`/auth/project-attachments.php?project_id=${id}`)
//       .then(res => setAttachments(res.data.attachments || []))
//       .catch(() => toast.error("Failed to load attachments"));
//   };

//   const fetchComments = () => {
//     api.get(`/auth/project-comments.php?project_id=${id}`)
//       .then(res => setComments(res.data.comments || []))
//       .catch(() => {});
//   };

//   /* 📎 Upload file */
//   const handleFileUpload = async () => {
//     if (!file) return toast.error("Select a file");

//     const formData = new FormData();
//     formData.append("project_id", id);
//     formData.append("file", file);

//     try {
//       await api.post("/auth/project-attachment-upload.php", formData);
//       toast.success("File uploaded");
//       setFile(null);
//       fetchAttachments();
//     } catch {
//       toast.error("Upload failed");
//     }
//   };

//   /* 🔗 Add link */
//   const handleAddLink = async () => {
//     if (!link.trim()) return toast.error("Enter a link");

//     try {
//       await api.post("/auth/project-attachment-link.php", {
//         project_id: id,
//         link_url: link
//       });
//       toast.success("Link added");
//       setLink("");
//       fetchAttachments();
//     } catch {
//       toast.error("Failed to add link");
//     }
//   };

//   /* 💬 Add comment */
//   const handleAddComment = async () => {
//     if (!newComment.trim()) return;

//     try {
//       await api.post("/auth/project-comment-add.php", {
//         project_id: id,
//         comment: newComment
//       });
//       setNewComment("");
//       fetchComments();
//     } catch {
//       toast.error("Failed to add comment");
//     }
//   };

//   if (!project) return <p className="p-8">Loading...</p>;

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <UserSidebar />

//       {/* Main */}
//       <main className="flex-1 p-8 overflow-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-6">
//           <div>
//             <h2 className="text-2xl font-bold">{project.name}</h2>
//             <p className="text-gray-600">Project Details</p>
//           </div>
//           <button
//             onClick={() => navigate("/user/projects")}
//             className="text-indigo-600 hover:underline"
//           >
//             ← Back to Projects
//           </button>
//         </div>

//         {/* Project Info */}
//         <div className="bg-white rounded-xl shadow-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="md:col-span-2">
//             <b>Description:</b>
//             <p className="text-gray-600 mt-1">{project.description || "No description"}</p>
//           </div>
          
//           <p><b>Status:</b> 
//             <span className={`ml-2 px-3 py-1 rounded-full text-xs ${
//               project.status === "IN_PROGRESS" 
//                 ? "bg-orange-100 text-orange-600" 
//                 : project.status === "ASSIGNED" 
//                 ? "bg-blue-100 text-blue-600" 
//                 : "bg-green-100 text-green-600"
//             }`}>
//               {project.status.replace("_", " ")}
//             </span>
//           </p>
          
//           <p><b>Priority:</b> 
//             <span className={`ml-2 px-3 py-1 rounded-full text-xs ${
//               project.priority === "HIGH" 
//                 ? "bg-red-100 text-red-600" 
//                 : project.priority === "MEDIUM" 
//                 ? "bg-yellow-100 text-yellow-600" 
//                 : "bg-green-100 text-green-600"
//             }`}>
//               {project.priority}
//             </span>
//           </p>
          
//           <p><b>Assigned By:</b> {project.owner_name}</p>
//           <p><b>Start Date:</b> {project.start_date || "-"}</p>
//           <p><b>End Date:</b> {project.end_date || "-"}</p>
//           <p><b>Progress:</b> {project.progress}%</p>
//         </div>

//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Team Members */}
//           <section>
//             <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//               <span>👥</span> Team Members
//             </h3>
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               {members.length === 0 ? (
//                 <p className="text-gray-500">No team members</p>
//               ) : (
//                 <ul className="space-y-3">
//                   {members.map(u => (
//                     <li key={u.id} className="flex items-center gap-3">
//                       <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-medium">
//                         {u.name.charAt(0)}
//                       </div>
//                       <span>{u.name}</span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </section>

//           {/* Attachments */}
//           <section>
//             <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//               <span>📎</span> Attachments
//             </h3>
            
//             {/* File Upload */}
//             <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
//               <div className="mb-4">
//                 <label className="block text-sm font-medium mb-2">Upload File</label>
//                 <input
//                   type="file"
//                   onChange={e => setFile(e.target.files[0])}
//                   className="w-full border rounded-lg p-2"
//                 />
//                 <button
//                   onClick={handleFileUpload}
//                   className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
//                 >
//                   Upload File
//                 </button>
//               </div>

//               {/* Link Add */}
//               <div>
//                 <label className="block text-sm font-medium mb-2">Add Link</label>
//                 <div className="flex gap-2">
//                   <input
//                     type="text"
//                     placeholder="Paste link here"
//                     value={link}
//                     onChange={e => setLink(e.target.value)}
//                     className="flex-1 border rounded-lg p-2"
//                   />
//                   <button
//                     onClick={handleAddLink}
//                     className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
//                   >
//                     Add Link
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Attachments List */}
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               {attachments.length === 0 ? (
//                 <p className="text-gray-500">No attachments yet</p>
//               ) : (
//                 <ul className="space-y-3">
//                   {attachments.map(a => (
//                     <li key={a.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg">
//                       {a.type === "FILE" ? (
//                         <a
//                           href={a.file_path.replace("..", "http://localhost/PMS")}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="text-indigo-600 hover:underline flex items-center gap-2"
//                         >
//                           📄 {a.file_name}
//                         </a>
//                       ) : (
//                         <a
//                           href={a.link_url}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="text-indigo-600 hover:underline flex items-center gap-2"
//                         >
//                           🔗 {a.link_url}
//                         </a>
//                       )}
//                       <span className="text-xs text-gray-500">
//                         by {a.uploaded_by_name}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </section>
//         </div>

//         {/* Comments (Full Width) */}
//         <section className="mt-8">
//           <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
//             <span>💬</span> Comments
//           </h3>
          
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
//             <textarea
//               placeholder="Write a comment..."
//               value={newComment}
//               onChange={e => setNewComment(e.target.value)}
//               className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//               rows="3"
//             />
//             <button
//               onClick={handleAddComment}
//               className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg"
//             >
//               Add Comment
//             </button>
//           </div>

//           {comments.length === 0 ? (
//             <p className="text-gray-500 text-center py-4">No comments yet</p>
//           ) : (
//             <ul className="space-y-4">
//               {comments.map(c => (
//                 <li key={c.id} className="bg-white rounded-xl shadow-sm p-5">
//                   <p className="text-gray-800 mb-2">{c.comment}</p>
//                   <span className="text-sm text-gray-500">
//                     — {c.commented_by}, {c.created_at}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </section>
//       </main>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import UserSidebar from "../components/UserSidebar";
import ProjectTasks from "../components/ProjectTasks"; // ✅ ADD THIS

export default function UserProjectView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [comments, setComments] = useState([]);

  const [file, setFile] = useState(null);
  const [link, setLink] = useState("");
  const [newComment, setNewComment] = useState("");

  /* 🔄 Load data */
  useEffect(() => {
    api.get(`/auth/project-view.php?id=${id}`)
      .then(res => setProject(res.data.project))
      .catch(() => toast.error("Failed to load project"));

    api.get(`/auth/project-users.php?project_id=${id}`)
      .then(res => setMembers(res.data.users || []));

    fetchAttachments();
    fetchComments();
  }, [id]);

  const fetchAttachments = () => {
    api.get(`/auth/project-attachments.php?project_id=${id}`)
      .then(res => setAttachments(res.data.attachments || []))
      .catch(() => toast.error("Failed to load attachments"));
  };

  const fetchComments = () => {
    api.get(`/auth/project-comments.php?project_id=${id}`)
      .then(res => setComments(res.data.comments || []))
      .catch(() => {});
  };

  /* 📎 Upload file */
  const handleFileUpload = async () => {
    if (!file) return toast.error("Select a file");

    const formData = new FormData();
    formData.append("project_id", id);
    formData.append("file", file);

    try {
      await api.post("/auth/project-attachment-upload.php", formData);
      toast.success("File uploaded");
      setFile(null);
      fetchAttachments();
    } catch {
      toast.error("Upload failed");
    }
  };

  /* 🔗 Add link */
  const handleAddLink = async () => {
    if (!link.trim()) return toast.error("Enter a link");

    try {
      await api.post("/auth/project-attachment-link.php", {
        project_id: id,
        link_url: link
      });
      toast.success("Link added");
      setLink("");
      fetchAttachments();
    } catch {
      toast.error("Failed to add link");
    }
  };

  /* 💬 Add comment */
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      await api.post("/auth/project-comment-add.php", {
        project_id: id,
        comment: newComment
      });
      setNewComment("");
      fetchComments();
    } catch {
      toast.error("Failed to add comment");
    }
  };

  if (!project) return <p className="p-8">Loading...</p>;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <UserSidebar />

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">{project.name}</h2>
            <p className="text-gray-600">Project Details</p>
          </div>
          <button
            onClick={() => navigate("/user/projects")}
            className="text-indigo-600 hover:underline"
          >
            ← Back to Projects
          </button>
        </div>

        {/* Project Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <b>Description:</b>
            <p className="text-gray-600 mt-1">{project.description || "No description"}</p>
          </div>

          <p><b>Status:</b> {project.status}</p>
          <p><b>Priority:</b> {project.priority}</p>
          <p><b>Assigned By:</b> {project.owner_name}</p>
          <p><b>Start Date:</b> {project.start_date || "-"}</p>
          <p><b>End Date:</b> {project.end_date || "-"}</p>
          <p><b>Progress:</b> {project.progress}%</p>
        </div>

        {/* 👥 Team + 📎 Attachments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Team */}
          <section>
            <h3 className="text-xl font-semibold mb-4">👥 Team Members</h3>
            <div className="bg-white rounded-xl shadow-sm p-6">
              {members.length === 0 ? (
                <p className="text-gray-500">No team members</p>
              ) : (
                <ul className="space-y-3">
                  {members.map(u => (
                    <li key={u.id} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-medium">
                        {u.name.charAt(0)}
                      </div>
                      <span>{u.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* Attachments */}
          <section>
            <h3 className="text-xl font-semibold mb-4">📎 Attachments</h3>
            <div className="bg-white rounded-xl shadow-sm p-6 mb-4">
              <input type="file" onChange={e => setFile(e.target.files[0])} />
              <button onClick={handleFileUpload} className="ml-2 bg-indigo-600 text-white px-4 py-2 rounded">
                Upload
              </button>

              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Paste link"
                  value={link}
                  onChange={e => setLink(e.target.value)}
                  className="flex-1 border rounded p-2"
                />
                <button onClick={handleAddLink} className="bg-green-600 text-white px-4 py-2 rounded">
                  Add Link
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              {attachments.length === 0 ? (
                <p className="text-gray-500">No attachments</p>
              ) : (
                <ul className="space-y-3">
                  {attachments.map(a => (
                    <li key={a.id}>
                      {a.type === "FILE" ? (
                        <a href={a.file_path.replace("..", "http://localhost/PMS")} target="_blank" rel="noreferrer">
                          📄 {a.file_name}
                        </a>
                      ) : (
                        <a href={a.link_url} target="_blank" rel="noreferrer">
                          🔗 {a.link_url}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>

        {/* 🧩 TASKS SECTION (NEW) */}
        <section className="mt-10">
          <h3 className="text-xl font-semibold mb-4">🧩 Tasks</h3>
          <ProjectTasks projectId={id} />
        </section>

        {/* 💬 Comments */}
        <section className="mt-10">
          <h3 className="text-xl font-semibold mb-4">💬 Comments</h3>

          <textarea
            className="w-full border rounded p-3"
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button
            onClick={handleAddComment}
            className="mt-2 bg-indigo-600 text-white px-6 py-2 rounded"
          >
            Add Comment
          </button>

          <ul className="mt-4 space-y-3">
            {comments.map(c => (
              <li key={c.id} className="bg-white p-4 rounded shadow-sm">
                <p>{c.comment}</p>
                <span className="text-sm text-gray-500">
                  — {c.commented_by}, {c.created_at}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
