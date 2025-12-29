import { useState } from "react";

export default function Attachments({ attachments, onUploadFile, onAddLink, onDeleteAttachment }) {
  const [file, setFile] = useState(null);
  const [linkUrl, setLinkUrl] = useState("");
  const [attachmentType, setAttachmentType] = useState("FILE");
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (attachmentType === "FILE" && file) {
      setUploading(true);
      await onUploadFile(file);
      setUploading(false);
      setFile(null);
    } else if (attachmentType === "LINK" && linkUrl.trim()) {
      setUploading(true);
      await onAddLink(linkUrl);
      setUploading(false);
      setLinkUrl("");
    }
  };

  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-semibold">Attachments</h3>
      </div>

      {/* File Upload Form */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h4 className="font-semibold mb-4">Add Attachment</h4>
        
        {/* Type Selection */}
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setAttachmentType("FILE")}
            className={`px-4 py-2 rounded-lg border ${attachmentType === "FILE" ? "bg-blue-50 border-blue-300 text-blue-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            📄 Upload File
          </button>
          <button
            onClick={() => setAttachmentType("LINK")}
            className={`px-4 py-2 rounded-lg border ${attachmentType === "LINK" ? "bg-green-50 border-green-300 text-green-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            🔗 Add Link
          </button>
        </div>

        {/* File Upload */}
        {attachmentType === "FILE" && (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">📄</span>
                </div>
                <p className="text-gray-700 font-medium mb-1">
                  {file ? file.name : "Click to select a file"}
                </p>
                <p className="text-gray-500 text-sm">
                  {file ? "Click to change file" : "or drag and drop"}
                </p>
              </label>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleUpload}
                disabled={uploading || !file}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? "Uploading..." : "Upload File"}
              </button>
            </div>
          </div>
        )}

        {/* Link Input */}
        {attachmentType === "LINK" && (
          <div className="space-y-4">
            <div className="space-y-3">
              <input
                type="url"
                placeholder="https://example.com"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <p className="text-sm text-gray-500">
                Enter a valid URL (e.g., Google Drive link, Figma design, documentation)
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleUpload}
                disabled={uploading || !linkUrl.trim()}
                className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? "Adding..." : "Add Link"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Attachments List */}
      {attachments.length === 0 ? (
        <p className="text-gray-500">No attachments uploaded.</p>
      ) : (
        <ul className="space-y-2">
          {attachments.map(a => (
            <li
              key={a.id}
              className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center"
            >
              <div className="flex items-center gap-3">
                {a.type === "FILE" ? (
                  <a
                    href={a.file_path?.replace("..", "http://localhost/PMS")}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline flex items-center gap-2"
                  >
                    <span className="text-lg">📄</span>
                    <span>{a.file_name}</span>
                  </a>
                ) : (
                  <a
                    href={a.link_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline flex items-center gap-2"
                  >
                    <span className="text-lg">🔗</span>
                    <span className="truncate max-w-md">{a.link_url}</span>
                  </a>
                )}
                <span className="text-xs text-gray-500 ml-2">
                  by {a.uploaded_by_name || 'Unknown'}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500">
                  {new Date(a.created_at).toLocaleDateString()}
                </span>
                <button 
                  onClick={() => onDeleteAttachment(a.id)}
                  className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded"
                >
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}