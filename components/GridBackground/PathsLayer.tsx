import React, { RefObject } from "react";
import { motion } from "framer-motion";

interface PathsLayerProps {
    redPathRef: RefObject<SVGPathElement>;
    bluePathRef: RefObject<SVGPathElement>;
    redPath: string;
    bluePath: string;
    redArrow: string;
    redLength: number;
    isNewWay: boolean;
}

export const PathsLayer: React.FC<PathsLayerProps> = ({
    redPathRef,
    bluePathRef,
    redPath,
    bluePath,
    redArrow,
    redLength,
    isNewWay
}) => {
    return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
            <defs>
                <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6D6D6D" />
                    <stop offset="100%" stopColor="#FF6157" />
                </linearGradient>
                <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F6F5F2" />
                    <stop offset="50%" stopColor="#39D9FF" />
                    <stop offset="100%" stopColor="rgba(57, 217, 255, 1)" />
                </linearGradient>
            </defs>

            <motion.path
                ref={redPathRef}
                initial={{ pathLength: 0, d: redPath }}
                animate={redLength > 0 ? { pathLength: 1, d: redPath } : { d: redPath }}
                transition={{
                    pathLength: { duration: 2.67, ease: "linear" },
                    d: { duration: 2, ease: [0.4, 0, 0.2, 1] }
                }}
                stroke="url(#redGradient)"
                strokeWidth="1.5"
                fill="none"
            />

            <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 2.67 }}
                d={redArrow}
                stroke="#6D6D6D"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            <motion.path
                ref={bluePathRef}
                initial={{ pathLength: 0, opacity: 0, d: bluePath }}
                animate={isNewWay ? { pathLength: 1, opacity: 1, d: bluePath } : { opacity: 0, d: bluePath }}
                transition={{
                    pathLength: { duration: 2.67, ease: "linear" },
                    opacity: { duration: 0.1 },
                    d: { duration: 2, ease: [0.4, 0, 0.2, 1] }
                }}
                stroke="url(#blueGradient)"
                strokeWidth="1.5"
                fill="none"
            />
        </svg>
    );
};
