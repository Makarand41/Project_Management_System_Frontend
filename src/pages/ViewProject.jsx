import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import AdminSidebar from "../components/AdminSidebar";
import ProjectDescription from "../components/project/ProjectDescription";
import TeamMembers from "../components/project/TeamMembers";
import Tasks from "../components/project/Tasks";
import Attachments from "../components/project/Attachments";
import Comments from "../components/project/Comments";
import { toast } from "react-toastify";

export default function ViewProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [comments, setComments] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* 🔄 LOAD DATA */
  useEffect(() => {
    api.get(`/auth/project-view.php?id=${id}`)
      .then(res => setProject(res.data.project))
      .finally(() => setLoading(false));

    fetchAttachments();
    api.get(`/auth/project-users.php?project_id=${id}`)
      .then(res => setTeamMembers(res.data.users || []));

    fetchComments();
    fetchTasks();
    
    const userData = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user") || "{}");
    setCurrentUser(userData);
  }, [id]);

  const fetchComments = () => {
    api.get(`/auth/project-comments.php?project_id=${id}`)
      .then(res => setComments(res.data.comments || []));
  };

  const fetchTasks = () => {
    api.get(`/auth/project-tasks.php?project_id=${id}`)
      .then(res => setTasks(res.data.tasks || []));
  };

  const fetchAttachments = () => {
    api.get(`/auth/project-attachments.php?project_id=${id}`)
      .then(res => setAttachments(res.data.attachments || []));
  };

  /* 💬 ADD COMMENT */
  const handleAddComment = async (commentText) => {
    try {
      await api.post("/auth/project-comment-add.php", {
        project_id: id,
        comment: commentText
      });
      fetchComments();
      toast.success("Comment added successfully");
      return true;
    } catch (error) {
      toast.error("Failed to add comment");
      return false;
    }
  };

  /* 🧩 ADD TASK */
  const handleAddTask = async (title, description) => {
    try {
      await api.post("/auth/task-create.php", {
        project_id: id,
        title,
        description
      });
      fetchTasks();
      toast.success("Task added successfully");
      return true;
    } catch (error) {
      toast.error("Failed to add task");
      return false;
    }
  };

  /* 📎 UPLOAD FILE ATTACHMENT */
  const handleUploadFile = async (file) => {
    const formData = new FormData();
    formData.append("project_id", id);
    formData.append("file", file);

    try {
      await api.post("/auth/project-attachment-upload.php", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("File uploaded successfully");
      fetchAttachments();
      return true;
    } catch (error) {
      toast.error("Failed to upload file");
      return false;
    }
  };

  /* 🔗 ADD LINK ATTACHMENT */
  const handleAddLink = async (linkUrl) => {
    try {
      await api.post("/auth/project-attachment-link.php", {
        project_id: id,
        link_url: linkUrl
      });
      toast.success("Link added successfully");
      fetchAttachments();
      return true;
    } catch (error) {
      toast.error("Failed to add link");
      return false;
    }
  };

  /* 💬 EDIT COMMENT */
  const handleEditComment = async (commentId, newCommentText) => {
    try {
      await api.post("/auth/edit-comment.php", {
        comment_id: commentId,
        comment: newCommentText
      });
      toast.success("Comment updated successfully");
      fetchComments();
      return true;
    } catch (error) {
      toast.error("Failed to update comment");
      return false;
    }
  };

  /* 🗑️ DELETE COMMENT */
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return false;
    
    try {
      await api.post("/auth/delete-comment.php", { comment_id: commentId });
      toast.success("Comment deleted successfully");
      fetchComments();
      return true;
    } catch (error) {
      toast.error("Failed to delete comment");
      return false;
    }
  };

  /* 🗑️ DELETE ATTACHMENT */
  const handleDeleteAttachment = async (attachmentId) => {
    if (!window.confirm("Are you sure you want to delete this attachment?")) return false;
    
    try {
      await api.post("/auth/delete-attachment.php", {
        attachment_id: attachmentId,
        project_id: id
      });
      toast.success("Attachment deleted successfully");
      fetchAttachments();
      return true;
    } catch (error) {
      toast.error("Failed to delete attachment");
      return false;
    }
  };

  if (loading) return <p className="p-8">Loading...</p>;
  if (!project) return <p className="p-8">Project not found</p>;

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Project Details</h2>
          <button
            onClick={() => navigate("/admin/projects")}
            className="text-indigo-600 hover:underline"
          >
            ← Back to Projects
          </button>
        </div>

        {/* Project Description */}
        <ProjectDescription project={project} />

        {/* Team Members */}
        <TeamMembers 
          teamMembers={teamMembers} 
          projectId={id} 
          navigate={navigate} 
        />

        {/* Tasks */}
        <Tasks 
          tasks={tasks}
          onAddTask={handleAddTask}
        />

        {/* Attachments */}
        <Attachments 
          attachments={attachments}
          onUploadFile={handleUploadFile}
          onAddLink={handleAddLink}
          onDeleteAttachment={handleDeleteAttachment}
        />

        {/* Comments */}
        <Comments 
          comments={comments}
          currentUser={currentUser}
          onAddComment={handleAddComment}
          onEditComment={handleEditComment}
          onDeleteComment={handleDeleteComment}
        />
      </main>
    </div>
  );
}