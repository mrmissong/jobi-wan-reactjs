import { FC } from "react";

interface HeroProps {
    onGetStarted: () => void;
}

const Hero: FC<HeroProps> = ({ onGetStarted }) => {
    return (
        <section className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
            <h1 className="text-4xl font-bold mb-4">Welcome to Jobi-Wan Kenobi</h1>
            <p className="text-lg text-gray-300 mb-6">
                AI-powered job search & resume optimization
            </p>
            <button
                onClick={onGetStarted}
                className="bg-blue-500 hover:bg-blue-600 p-3 rounded text-lg font-semibold"
            >
                Get Started
            </button>
        </section>
    );
};

export default Hero;
