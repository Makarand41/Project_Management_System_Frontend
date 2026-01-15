// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../services/api";
// import { toast } from "react-toastify";
// import UserSidebar from "../components/UserSidebar";
// import ProjectTasks from "../components/ProjectTasks";
// import Comments from "../components/project/Comments"; // ✅ REUSE SAME COMMENTS COMPONENT

// export default function UserProjectView() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [project, setProject] = useState(null);
//   const [members, setMembers] = useState([]);
//   const [attachments, setAttachments] = useState([]);
//   const [comments, setComments] = useState([]);
//   const [currentUser, setCurrentUser] = useState(null);

//   const [file, setFile] = useState(null);
//   const [link, setLink] = useState("");

//   /* 🔄 Load data */
//   useEffect(() => {
//     api.get(`/auth/project-view.php?id=${id}`)
//       .then(res => setProject(res.data.project))
//       .catch(() => toast.error("Failed to load project"));

//     api.get(`/auth/project-users.php?project_id=${id}`)
//       .then(res => setMembers(res.data.users || []));

//     fetchAttachments();
//     fetchComments();

//     // ✅ LOAD CURRENT USER
//     const userData = JSON.parse(
//       localStorage.getItem("user") ||
//       sessionStorage.getItem("user") ||
//       "{}"
//     );
//     setCurrentUser(userData);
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

//   /* 💬 ADD COMMENT */
//   const handleAddComment = async (commentText) => {
//     try {
//       await api.post("/auth/project-comment-add.php", {
//         project_id: id,
//         comment: commentText
//       });
//       fetchComments();
//       toast.success("Comment added");
//       return true;
//     } catch {
//       toast.error("Failed to add comment");
//       return false;
//     }
//   };

//   /* ✏️ EDIT COMMENT */
//   const handleEditComment = async (commentId, newText) => {
//     try {
//       await api.post("/auth/edit-comment.php", {
//         comment_id: commentId,
//         comment: newText
//       });
//       fetchComments();
//       toast.success("Comment updated");
//       return true;
//     } catch {
//       toast.error("Failed to update comment");
//       return false;
//     }
//   };

//   /* 🗑 DELETE COMMENT */
//   const handleDeleteComment = async (commentId) => {
//     try {
//       await api.post("/auth/delete-comment.php", {
//         comment_id: commentId
//       });
//       fetchComments();
//       toast.success("Comment deleted");
//       return true;
//     } catch {
//       toast.error("Failed to delete comment");
//       return false;
//     }
//   };

//   if (!project) return <p className="p-4 sm:p-8">Loading...</p>;

//   return (
//     <div className="flex flex-col md:flex-row h-screen bg-gray-100">
//       {/* Sidebar */}
//       <UserSidebar />

//       {/* Main */}
//       <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-6">
//           <div>
//             <h2 className="text-xl sm:text-2xl font-bold">{project.name}</h2>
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
//         <div className="bg-white rounded-lg shadow-sm p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="md:col-span-2">
//             <b>Description:</b>
//             <p className="text-gray-600 mt-1">
//               {project.description || "No description"}
//             </p>
//           </div>
//           <p><b>Status:</b> {project.status}</p>
//           <p><b>Priority:</b> {project.priority}</p>
//           <p><b>Assigned By:</b> {project.owner_name}</p>
//           <p><b>Start Date:</b> {project.start_date || "-"}</p>
//           <p><b>End Date:</b> {project.end_date || "-"}</p>
//           <p><b>Progress:</b> {project.progress}%</p>
//         </div>

//         {/* Team + Attachments */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Team */}
//           <section>
//             <h3 className="text-xl font-semibold mb-3">👥 Team Members</h3>
//             <div className="bg-white p-6 rounded-lg shadow-sm">
//               {members.length === 0 ? (
//                 <p className="text-gray-500">No team members</p>
//               ) : (
//                 <ul className="space-y-3">
//                   {members.map(u => (
//                     <li key={u.id} className="flex items-center gap-3">
//                       <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-medium">
//                         {u.name.charAt(0)}
//                       </div>
//                       {u.name}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </section>

//           {/* Attachments */}
//           <section>
//             <h3 className="text-xl font-semibold mb-3">📎 Attachments</h3>
//             <div className="bg-white p-6 rounded-lg shadow-sm mb-4">
//               <div className="flex gap-2 mb-3">
//                 <input type="file" onChange={e => setFile(e.target.files[0])} />
//                 <button
//                   onClick={handleFileUpload}
//                   className="bg-indigo-600 text-white px-4 py-2 rounded"
//                 >
//                   Upload
//                 </button>
//               </div>

//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   placeholder="Paste link"
//                   value={link}
//                   onChange={e => setLink(e.target.value)}
//                   className="flex-1 border rounded p-2"
//                 />
//                 <button
//                   onClick={handleAddLink}
//                   className="bg-green-600 text-white px-4 py-2 rounded"
//                 >
//                   Add Link
//                 </button>
//               </div>
//             </div>

//             <div className="bg-white p-6 rounded-lg shadow-sm">
//               {attachments.length === 0 ? (
//                 <p className="text-gray-500">No attachments</p>
//               ) : (
//                 <ul className="space-y-2">
//                   {attachments.map(a => (
//                     <li key={a.id}>
//                       {a.type === "FILE" ? (
//                         <a
//                           href={a.file_path.replace("..", "http://localhost/PMS")}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:underline"
//                         >
//                           📄 {a.file_name}
//                         </a>
//                       ) : (
//                         <a
//                           href={a.link_url}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="hover:underline"
//                         >
//                           🔗 {a.link_url}
//                         </a>
//                       )}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           </section>
//         </div>

//         {/* Tasks */}
//         <section className="mt-10">
//           <h3 className="text-xl font-semibold mb-4">🧩 Tasks</h3>
//           <ProjectTasks projectId={id} />
//         </section>

//         {/* ✅ COMMENTS (FULL FEATURED) */}
//         <section className="mt-10">
//           <Comments
//             comments={comments}
//             currentUser={currentUser}
//             onAddComment={handleAddComment}
//             onEditComment={handleEditComment}
//             onDeleteComment={handleDeleteComment}
//           />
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
import ProjectTasks from "../components/ProjectTasks";
import Comments from "../components/project/Comments";
import Attachments from "../components/project/Attachments"; // ✅ IMPORTANT

export default function UserProjectView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [comments, setComments] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  /* 🔄 LOAD DATA */
  useEffect(() => {
    api.get(`/auth/project-view.php?id=${id}`)
      .then(res => setProject(res.data.project))
      .catch(() => toast.error("Failed to load project"));

    api.get(`/auth/project-users.php?project_id=${id}`)
      .then(res => setMembers(res.data.users || []));

    fetchAttachments();
    fetchComments();

    // ✅ LOAD CURRENT USER
    const userData = JSON.parse(
      localStorage.getItem("user") ||
      sessionStorage.getItem("user") ||
      "{}"
    );
    setCurrentUser(userData);
  }, [id]);

  const fetchAttachments = () => {
    api.get(`/auth/project-attachments.php?project_id=${id}`)
      .then(res => setAttachments(res.data.attachments || []))
      .catch(() => toast.error("Failed to load attachments"));
  };

  const fetchComments = () => {
    api.get(`/auth/project-comments.php?project_id=${id}`)
      .then(res => setComments(res.data.comments || []));
  };

  /* 📎 UPLOAD FILE (USED BY <Attachments />) */
  const handleUploadFile = async (file) => {
    const formData = new FormData();
    formData.append("project_id", id);
    formData.append("file", file);

    try {
      await api.post("/auth/project-attachment-upload.php", formData);
      toast.success("File uploaded");
      fetchAttachments();
      return true;
    } catch {
      toast.error("Upload failed");
      return false;
    }
  };

  /* 🔗 ADD LINK (USED BY <Attachments />) */
  const handleAddLink = async (linkUrl) => {
    try {
      await api.post("/auth/project-attachment-link.php", {
        project_id: id,
        link_url: linkUrl
      });
      toast.success("Link added");
      fetchAttachments();
      return true;
    } catch {
      toast.error("Failed to add link");
      return false;
    }
  };

  /* 🗑 DELETE ATTACHMENT */
  const handleDeleteAttachment = async (attachmentId) => {
    try {
      await api.post("/auth/delete-attachment.php", {
        attachment_id: attachmentId,
        project_id: id
      });
      toast.success("Attachment deleted");
      fetchAttachments();
      return true;
    } catch {
      toast.error("Failed to delete attachment");
      return false;
    }
  };

  /* 💬 ADD COMMENT */
  const handleAddComment = async (commentText) => {
    try {
      await api.post("/auth/project-comment-add.php", {
        project_id: id,
        comment: commentText
      });
      fetchComments();
      toast.success("Comment added");
      return true;
    } catch {
      toast.error("Failed to add comment");
      return false;
    }
  };

  /* ✏️ EDIT COMMENT */
  const handleEditComment = async (commentId, newText) => {
    try {
      await api.post("/auth/edit-comment.php", {
        comment_id: commentId,
        comment: newText
      });
      fetchComments();
      toast.success("Comment updated");
      return true;
    } catch {
      toast.error("Failed to update comment");
      return false;
    }
  };

  /* 🗑 DELETE COMMENT */
  const handleDeleteComment = async (commentId) => {
    try {
      await api.post("/auth/delete-comment.php", { comment_id: commentId });
      fetchComments();
      toast.success("Comment deleted");
      return true;
    } catch {
      toast.error("Failed to delete comment");
      return false;
    }
  };

  if (!project) return <p className="p-6">Loading...</p>;

  return (
    <div className="flex h-screen bg-gray-100">
      <UserSidebar />

      <main className="flex-1 p-6 overflow-auto">
        {/* HEADER */}
        <div className="flex justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">{project.name}</h2>
            <p className="text-gray-600">Project Details</p>
          </div>
          <button
            onClick={() => navigate("/user/projects")}
            className="text-indigo-600 hover:underline"
          >
            ← Back
          </button>
        </div>

        {/* PROJECT INFO */}
        <div className="bg-white p-6 rounded-lg shadow-sm grid grid-cols-2 gap-4 mb-8">
          <div className="col-span-2">
            <b>Description:</b>
            <p className="text-gray-600">{project.description || "-"}</p>
          </div>
          <p><b>Status:</b> {project.status}</p>
          <p><b>Priority:</b> {project.priority}</p>
          <p><b>Assigned By:</b> {project.owner_name}</p>
          {/* <p><b>Progress:</b> {project.progress}%</p> */}
        </div>

        {/* TEAM */}
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-3">👥 Team Members</h3>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            {members.map(m => (
              <p key={m.id}>{m.name}</p>
            ))}
          </div>
        </section>

        {/* ✅ ATTACHMENTS (FIXED) */}
        <Attachments
          attachments={attachments}
          onUploadFile={handleUploadFile}
          onAddLink={handleAddLink}
          onDeleteAttachment={handleDeleteAttachment}
        />

        {/* TASKS */}
        <section className="mt-10">
          <h3 className="text-xl font-semibold mb-4">🧩 Tasks</h3>
          <ProjectTasks projectId={id} />
        </section>

        {/* COMMENTS */}
        <section className="mt-10">
          <Comments
            comments={comments}
            currentUser={currentUser}
            onAddComment={handleAddComment}
            onEditComment={handleEditComment}
            onDeleteComment={handleDeleteComment}
          />
        </section>
      </main>
    </div>
  );
}
