export default function HowItWorks() {
    return (
        <section className="bg-gray-800 text-white py-16">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-4">
                        <h3 className="text-2xl font-semibold text-blue-400">📤 Upload Resume</h3>
                        <p className="text-gray-300">Upload your resume and let AI analyze your skills.</p>
                    </div>
                    <div className="p-4">
                        <h3 className="text-2xl font-semibold text-green-400">🎯 Select Preferences</h3>
                        <p className="text-gray-300">Choose job roles, tech stacks, and desired locations.</p>
                    </div>
                    <div className="p-4">
                        <h3 className="text-2xl font-semibold text-yellow-400">🤖 Auto Apply</h3>
                        <p className="text-gray-300">Our AI applies to the best-matched jobs for you.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
