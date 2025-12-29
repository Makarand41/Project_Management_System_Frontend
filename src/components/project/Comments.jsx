import { useState } from "react";

export default function Comments({ comments, currentUser, onAddComment, onEditComment, onDeleteComment }) {
  const [newComment, setNewComment] = useState("");

  const handleSubmit = async () => {
    if (!newComment.trim()) return;
    const success = await onAddComment(newComment);
    if (success) setNewComment("");
  };

  const handleEdit = async (commentId, currentText) => {
    const newText = prompt("Edit your comment:", currentText);
    if (!newText || newText.trim() === "" || newText === currentText) return;
    await onEditComment(commentId, newText.trim());
  };

  const handleDelete = async (commentId) => {
    await onDeleteComment(commentId);
  };

  return (
    <section>
      <h3 className="text-xl font-semibold mb-3">Comments</h3>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
        <textarea
          className="w-full border rounded p-3"
          placeholder="Write a comment..."
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Add Comment
        </button>
      </div>

      {comments.length === 0 ? (
        <p className="text-gray-500">No comments yet.</p>
      ) : (
        <ul className="space-y-3">
          {comments.map(c => {
            const isCurrentUserComment = currentUser && c.commented_by === currentUser.name;
            
            return (
              <li key={c.id} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex justify-between items-start">
                  <p className="flex-1">{c.comment}</p>
                  
                  {isCurrentUserComment && (
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEdit(c.id, c.comment)}
                        className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2 py-1 rounded text-sm"
                        title="Edit comment"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 rounded text-sm"
                        title="Delete comment"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  )}
                </div>
                
                <span className="text-xs text-gray-500 block mt-2">
                  — {c.commented_by}, {c.created_at}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}