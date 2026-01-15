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
    <section className="mb-6 sm:mb-8">
      <div className="flex justify-between items-center mb-2 sm:mb-3">
        <h3 className="text-lg sm:text-xl font-semibold">Attachments</h3>
      </div>

      {/* File Upload Form */}
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm mb-4 sm:mb-6">
        <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Add Attachment</h4>
        
        {/* Type Selection */}
        <div className="flex gap-2 sm:gap-4 mb-3 sm:mb-4">
          <button
            onClick={() => setAttachmentType("FILE")}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border text-xs sm:text-sm ${attachmentType === "FILE" ? "bg-blue-50 border-blue-300 text-blue-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            📄 Upload File
          </button>
          <button
            onClick={() => setAttachmentType("LINK")}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border text-xs sm:text-sm ${attachmentType === "LINK" ? "bg-green-50 border-green-300 text-green-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
          >
            🔗 Add Link
          </button>
        </div>

        {/* File Upload */}
        {attachmentType === "FILE" && (
          <div className="space-y-3 sm:space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center">
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                  <span className="text-lg sm:text-xl">📄</span>
                </div>
                <p className="text-gray-700 font-medium mb-1 text-sm sm:text-base">
                  {file ? file.name : "Click to select a file"}
                </p>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {file ? "Click to change file" : "or drag and drop"}
                </p>
              </label>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleUpload}
                disabled={uploading || !file}
                className="px-4 sm:px-6 py-1.5 sm:py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {uploading ? "Uploading..." : "Upload File"}
              </button>
            </div>
          </div>
        )}

        {/* Link Input */}
        {attachmentType === "LINK" && (
          <div className="space-y-3 sm:space-y-4">
            <div className="space-y-2 sm:space-y-3">
              <input
                type="url"
                placeholder="https://example.com"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base"
              />
              <p className="text-xs sm:text-sm text-gray-500">
                Enter a valid URL (e.g., Google Drive link, Figma design, documentation)
              </p>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleUpload}
                disabled={uploading || !linkUrl.trim()}
                className="px-4 sm:px-6 py-1.5 sm:py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {uploading ? "Adding..." : "Add Link"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Attachments List */}
      {attachments.length === 0 ? (
        <p className="text-gray-500 text-sm sm:text-base">No attachments uploaded.</p>
      ) : (
        <ul className="space-y-1 sm:space-y-2">
          {attachments.map(a => (
            <li
              key={a.id}
              className="bg-white p-3 sm:p-4 rounded-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                {a.type === "FILE" ? (
                  <a
                    href={a.file_path?.replace("..", "http://localhost/PMS")}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline flex items-center gap-1 sm:gap-2"
                  >
                    <span className="text-base sm:text-lg">📄</span>
                    <span className="text-sm sm:text-base truncate max-w-[150px] sm:max-w-md">{a.file_name}</span>
                  </a>
                ) : (
                  <a
                    href={a.link_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 hover:underline flex items-center gap-1 sm:gap-2"
                  >
                    <span className="text-base sm:text-lg">🔗</span>
                    <span className="text-sm sm:text-base truncate max-w-[150px] sm:max-w-md">{a.link_url}</span>
                  </a>
                )}
                <span className="text-xs text-gray-500 ml-1 sm:ml-2">
                  by {a.uploaded_by_name || 'Unknown'}
                </span>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 mt-1 sm:mt-0">
                <span className="text-xs text-gray-500">
                  {new Date(a.created_at).toLocaleDateString()}
                </span>
                <button 
                  onClick={() => onDeleteAttachment(a.id)}
                  className="text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 sm:px-3 sm:py-1 rounded text-xs sm:text-sm"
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