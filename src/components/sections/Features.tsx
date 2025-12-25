export default function Features() {
    return (
        <section className="bg-gray-900 text-white py-16">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-6">Why Use Jobi-Wan Kenobi?</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="p-4">
                        <h3 className="text-xl font-semibold text-blue-400">🚀 AI-Powered Job Search</h3>
                        <p className="text-gray-300">Find jobs from Google, LinkedIn, and more.</p>
                    </div>
                    <div className="p-4">
                        <h3 className="text-xl font-semibold text-green-400">📝 Resume Optimization</h3>
                        <p className="text-gray-300">Tailor your resume for each job application.</p>
                    </div>
                    <div className="p-4">
                        <h3 className="text-xl font-semibold text-yellow-400">🤖 Automated Applications</h3>
                        <p className="text-gray-300">Sit back while AI applies to jobs for you.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
