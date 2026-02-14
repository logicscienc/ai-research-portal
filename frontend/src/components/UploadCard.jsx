import React from "react";

export default function UploadCard({
  file,
  setFile,
  onAnalyze,
  onReset,
  loading,
  hasResult,
}) {
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  return (
    <div
      className="
        bg-white/10
        backdrop-blur-lg
        border border-white/20
        rounded-3xl
        shadow-2xl
        p-8
        space-y-6
        text-white
      "
    >
      <h2 className="text-xl font-semibold text-center">
        Upload Earnings Call PDF
      </h2>

      {/* File input */}
      <input
  type="file"
  accept="application/pdf"
  onChange={handleFileChange}
  disabled={loading}
  className="
    block w-full text-sm text-gray-200
    file:mr-4 file:py-2 file:px-4
    file:rounded-full file:border-0
    file:text-sm file:font-semibold
    file:bg-pink-200 file:text-gray-900
    hover:file:bg-pink-300
    cursor-pointer
  "
/>


      {file && (
        <p className="text-sm text-gray-300 text-center">
          Selected: <span className="font-medium">{file.name}</span>
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-center gap-4 pt-4">
        <button
          onClick={onAnalyze}
          disabled={loading || !file}
          className="
            px-6 py-2
            rounded-full
            bg-pink-400
            text-gray-900
            font-semibold
            hover:bg-pink-500
            cursor-pointer
            disabled:opacity-50
            disabled:cursor-not-allowed
            transition
          "
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {hasResult && (
          <button
            onClick={onReset}
            className="
              px-6 py-2
              rounded-full
              border border-pink-300
              cursor-pointer
              text-pink-300
              hover:bg-pink-300 hover:text-gray-900
              transition
            "
          >
            New Upload
          </button>
        )}
      </div>
    </div>
  );
}



