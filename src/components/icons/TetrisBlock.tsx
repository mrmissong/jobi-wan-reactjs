// src/components/icons/TetrisBlock.tsx
import React from 'react';

interface TetrisBlockProps {
    color: string;
    size?: number;
}

const TetrisBlock: React.FC<TetrisBlockProps> = ({ color, size = 24 }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="inline-block"
        >
            <rect width="24" height="24" rx="4" fill={color} />
        </svg>
    );
};

export default TetrisBlock;
