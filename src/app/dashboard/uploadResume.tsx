"use client";
import { useState } from "react";

export default function UploadResume() {
    const [file, setFile] = useState<File | null>(null);
    const [resumeText, setResumeText] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Handle file selection
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
            setError(null); // Clear previous errors
            setResumeText(null); // Reset previous resume text
        }
    };

    const API_BASE_URL = "http://127.0.0.1:8000"; // ✅ Ensure it's correct

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            setIsLoading(true);

            const response = await fetch(`${API_BASE_URL}/resume/upload`, { // ✅ Ensure correct URL
                method: "POST", // ✅ Must be POST
                body: formData,
                headers: {
                    // Do **NOT** include Content-Type (Browser sets it automatically)
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Upload failed");
            }

            setResumeText(data.resume_text);
            setError(null);
            alert("✅ Resume uploaded successfully!");
        } catch (error) {
            console.error("❌ Upload error:", error);
            setError("Error uploading resume. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-gray-800 text-white shadow-md rounded">
            <h2 className="text-2xl font-bold text-center">Upload Resume</h2>

            {/* File Input */}
            <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="mt-4 w-full p-2 bg-gray-700 border border-gray-600 rounded"
            />

            {/* Upload Button */}
            <button
                onClick={handleUpload}
                className={`mt-4 w-full py-2 rounded ${isLoading ? "bg-gray-500 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"} text-white`}
                disabled={isLoading}
            >
                {isLoading ? "Uploading..." : "Upload Resume"}
            </button>

            {/* Error Message */}
            {error && <p className="mt-4 text-red-500">{error}</p>}

            {/* Extracted Resume Text */}
            {resumeText && (
                <div className="mt-6 p-4 bg-gray-700 rounded">
                    <h3 className="text-lg font-bold">Extracted Resume Text:</h3>
                    <pre className="text-sm mt-2 whitespace-pre-wrap">{resumeText}</pre>
                </div>
            )}
        </div>
    );
}
