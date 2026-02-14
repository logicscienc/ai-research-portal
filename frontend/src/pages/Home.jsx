import { useState } from "react";
import { analyzeDocument } from "../api";

import UploadCard from "../components/UploadCard";
import ResultCard from "../components/ResultCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorBanner from "../components/ErrorBanner";

export default function Home() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload a PDF file");
      return;
    }

    try {
      setError("");
      setLoading(true);
      setResult(null);

      const response = await analyzeDocument(file);
      setResult(response.data);
    } catch (err) {
      setError("Failed to analyze document. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError("");
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col items-center">
      
      {/* Header */}
      <div className="mt-16 text-center space-y-3">
        <h1 className="text-4xl font-bold text-white">
          Earnings Call Analyzer
        </h1>
        <p className="text-gray-300">
          AI-powered insights from earnings call transcripts
        </p>
      </div>

      {/* Glassmorphic Card */}
      <div className="mt-12 w-full max-w-xl px-4">
        <div
          className="
            bg-white/10
            backdrop-blur-lg
            border border-white/20
            rounded-3xl
            shadow-2xl
            p-8
            space-y-6
          "
        >
          {error && <ErrorBanner message={error} />}

          <UploadCard
            file={file}
            setFile={setFile}
            onAnalyze={handleAnalyze}
            onReset={handleReset}
            loading={loading}
            hasResult={!!result}
          />

          {loading && (
            <div className="flex justify-center pt-4">
              <LoadingSpinner />
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="w-full max-w-5xl px-4 mt-10">
          <ResultCard data={result} />
        </div>
      )}
    </div>
  );
}


