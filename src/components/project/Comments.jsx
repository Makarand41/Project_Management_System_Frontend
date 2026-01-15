
import { useState } from "react";

export default function Comments({
  comments,
  currentUser,
  onAddComment,
  onEditComment,
  onDeleteComment
}) {
  const [newComment, setNewComment] = useState("");
  const [editComment, setEditComment] = useState(null); // ✅ modal state

  /* ➕ ADD COMMENT */
  const handleSubmit = async () => {
    if (!newComment.trim()) return;
    const success = await onAddComment(newComment);
    if (success) setNewComment("");
  };

  /* ✏️ UPDATE COMMENT */
  const handleUpdate = async () => {
    if (!editComment.comment.trim()) return;

    const success = await onEditComment(
      editComment.id,
      editComment.comment.trim()
    );

    if (success) setEditComment(null);
  };

  /* 🗑 DELETE COMMENT */
  const handleDelete = async (commentId) => {
    await onDeleteComment(commentId);
  };

  return (
    <section>
      <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
        Comments
      </h3>

      {/* ➕ ADD COMMENT */}
      <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm mb-3 sm:mb-4">
        <textarea
          className="w-full border rounded p-2 sm:p-3 text-sm sm:text-base"
          placeholder="Write a comment..."
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
          rows="3"
        />
        <button
          onClick={handleSubmit}
          className="mt-2 bg-indigo-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded hover:bg-indigo-700 text-sm sm:text-base"
        >
          Add Comment
        </button>
      </div>

      {/* 📋 COMMENT LIST */}
      {comments.length === 0 ? (
        <p className="text-gray-500 text-sm sm:text-base">
          No comments yet.
        </p>
      ) : (
        <ul className="space-y-2 sm:space-y-3">
          {comments.map(c => {
            const isCurrentUser =
              currentUser && c.commented_by === currentUser.name;

            return (
              <li
                key={c.id}
                className="bg-white p-3 sm:p-4 rounded-lg shadow-sm"
              >
                <div className="flex justify-between gap-2">
                  <p className="text-sm sm:text-base">{c.comment}</p>

                  {isCurrentUser && (
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          setEditComment({ id: c.id, comment: c.comment })
                        }
                        className="px-2 py-1 text-xs sm:text-sm border rounded hover:bg-gray-100"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(c.id)}
                        className="px-2 py-1 text-xs sm:text-sm border border-red-500 text-red-600 rounded hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                <span className="text-xs text-gray-500 block mt-1 sm:mt-2">
                  — {c.commented_by}, {c.created_at}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {/* ✏️ EDIT COMMENT MODAL */}
      {editComment && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold">Edit Comment</h3>

            <textarea
              value={editComment.comment}
              onChange={e =>
                setEditComment({
                  ...editComment,
                  comment: e.target.value
                })
              }
              className="w-full border rounded px-3 py-2"
              rows="3"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditComment(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
