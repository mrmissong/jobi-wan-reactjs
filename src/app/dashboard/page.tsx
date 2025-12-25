"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const router = useRouter();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    // State for form fields
    const [jobTitle, setJobTitle] = useState("");
    const [locations, setLocations] = useState<string[]>([]);
    const [newLocation, setNewLocation] = useState("");
    const [techStack, setTechStack] = useState<string[]>([]);
    const [newTech, setNewTech] = useState("");
    const [matchScore, setMatchScore] = useState(70);

    useEffect(() => {
        if (!user) {
            console.log("🚨 No user found. Redirecting to /auth...");
            router.push("/auth");
        } else {
            setLoading(false);
        }
    }, [user, router]);

    if (loading) return <p className="text-white text-center mt-10">Loading...</p>;

    // Add a tech stack item
    const addTechStack = () => {
        if (newTech && techStack.length < 10) {
            setTechStack([...techStack, newTech]);
            setNewTech("");
        }
    };

    // Remove a tech stack item
    const removeTechStack = (index: number) => {
        setTechStack(techStack.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-col min-h-screen p-6">
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>

            <div className="bg-gray-800 p-6 rounded-lg mt-6 w-full max-w-4xl mx-auto">
                <button
                    onClick={() => router.push('/resume/upload')}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
                    Upload Resume
                </button>

                {/* Job Title Input */}
                <input
                    type="text"
                    placeholder="Job Title"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full p-2 mt-4 bg-gray-700 text-white rounded border border-gray-600"
                />

                {/* Location Input */}
                <div className="mt-4">
                    <input
                        type="text"
                        placeholder="Location (Remote or City)"
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        className="w-full p-2 bg-gray-700 text-white rounded border border-gray-600"
                    />
                    <button
                        onClick={() => {
                            if (newLocation.trim() && locations.length < 3 && !locations.includes(newLocation.trim())) {
                                setLocations([...locations, newLocation.trim()]);
                                setNewLocation("");
                            }
                        }}
                        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Add Location
                    </button>

                    {/* Display Locations */}
                    <div className="mt-2 flex flex-wrap gap-2">
                        {locations.map((loc, index) => (
                            <div key={index} className="bg-gray-600 text-white px-3 py-1 rounded-lg flex items-center">
                                {loc}
                                <button
                                    onClick={() => setLocations(locations.filter((_, i) => i !== index))}
                                    className="ml-2 text-red-400 hover:text-red-600">
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Stack Input */}
                <div className="mt-4">
                    <input
                        type="text"
                        placeholder="Tech Stack (e.g., React, Python)"
                        value={newTech}
                        onChange={(e) => setNewTech(e.target.value)}
                        className="w-full p-2 bg-gray-700 text-white rounded border border-gray-600"
                    />
                    <button
                        onClick={addTechStack}
                        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                        Add Skill
                    </button>

                    {/* Display Tech Stack */}
                    <div className="mt-2 flex flex-wrap gap-2">
                        {techStack.map((tech, index) => (
                            <div key={index} className="bg-gray-600 text-white px-3 py-1 rounded-lg flex items-center">
                                {tech}
                                <button
                                    onClick={() => removeTechStack(index)}
                                    className="ml-2 text-red-400 hover:text-red-600">
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Match Score Slider */}
                <div className="mt-6">
                    <label className="text-white">Match Score: {matchScore}%</label>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={matchScore}
                        onChange={(e) => setMatchScore(Number(e.target.value))}
                        className="w-full mt-2"
                    />
                </div>

                {/* Submit Button */}
                <button
                    className={`mt-4 px-6 py-3 rounded-lg ${jobTitle && locations.length > 0 && techStack.length > 0 ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-gray-500 text-gray-300 cursor-not-allowed'}`}
                    disabled={!jobTitle || locations.length === 0 || techStack.length === 0}>
                    Start Applying
                </button>
            </div>

            {/* Fixed Footer */}
            <footer className="bg-gray-800 text-gray-300 p-4 text-center mt-auto">
                &copy; {new Date().getFullYear()} Jobi-Wan Kenobi. All rights reserved.
            </footer>
        </div>
    );
}
