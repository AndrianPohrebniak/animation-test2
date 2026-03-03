import React from 'react';
import { motion } from 'framer-motion';

interface NativeLinesProps {
    positions: Record<string, { x: number, y: number, top: number, bottom: number, left: number, right: number }>;
    isNewWay: boolean;
    redActive: boolean;
    isMobile: boolean;
    isHowItWorks?: boolean;
    renderPhase?: 12 | 3;
}

export const NativeLines: React.FC<NativeLinesProps> = ({ positions, isNewWay, redActive, isMobile, isHowItWorks, renderPhase }) => {
    // Safe lookup for positions
    const getPos = (id: string, anchor: 'center' | 'top' | 'bottom' | 'left' | 'right') => {
        const pos = positions[id];
        if (!pos) return { x: 0, y: 0 };

        switch (anchor) {
            case 'top': return { x: pos.x, y: pos.top };
            case 'bottom': return { x: pos.x, y: pos.bottom };
            case 'left': return { x: pos.left, y: pos.y };
            case 'right': return { x: pos.right, y: pos.y };
            case 'center': default: return { x: pos.x, y: pos.y };
        }
    };

    // Helper to generate a path with 12px rounded corners on any right-angle turn
    const roundedPath = (points: { x: number, y: number }[], radius: number = 12) => {
        if (points.length === 0) return "";
        let d = `M ${points[0].x} ${points[0].y}`;

        for (let i = 1; i < points.length - 1; i++) {
            const prev = points[i - 1];
            const curr = points[i];
            const next = points[i + 1];

            const dx1 = curr.x - prev.x;
            const dy1 = curr.y - prev.y;
            const len1 = Math.sqrt(dx1 * dx1 + dy1 * dy1) || 1;

            const dx2 = next.x - curr.x;
            const dy2 = next.y - curr.y;
            const len2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 1;

            const r = Math.min(radius, len1 / 2, len2 / 2);

            const startX = curr.x - (dx1 / len1) * r;
            const startY = curr.y - (dy1 / len1) * r;

            const endX = curr.x + (dx2 / len2) * r;
            const endY = curr.y + (dy2 / len2) * r;

            d += ` L ${startX} ${startY}`;
            d += ` Q ${curr.x} ${curr.y} ${endX} ${endY}`;
        }

        const last = points[points.length - 1];
        if (points.length > 1) {
            d += ` L ${last.x} ${last.y}`;
        }

        return d;
    };

    // Build the "grid" style right angle path
    const buildGridPath = (startId: string, endId: string, startAnchor: 'top' | 'bottom' | 'left' | 'right', endAnchor: 'top' | 'bottom' | 'left' | 'right', extendStart = 0) => {
        const s = getPos(startId, startAnchor);
        const e = getPos(endId, endAnchor);
        if (s.x === 0 && s.y === 0) return "";

        // For right to left flow
        if (startAnchor === 'right' && endAnchor === 'left') {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x + extendStart, y: s.y },
                { x: s.x + extendStart, y: e.y },
                { x: e.x, y: e.y }
            ]);
        }

        // For bottom to top flow
        if (startAnchor === 'bottom' && endAnchor === 'top') {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x, y: s.y + extendStart },
                { x: e.x, y: s.y + extendStart },
                { x: e.x, y: e.y }
            ]);
        }

        // Phase 1 Loopback Desktop (Node 4 Right -> Node 1 Bottom)
        if (startAnchor === 'right' && endAnchor === 'bottom') {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x + 30, y: s.y },
                { x: s.x + 30, y: s.y + extendStart },
                { x: e.x, y: s.y + extendStart },
                { x: e.x, y: e.y }
            ]);
        }

        // Phase 1 Loopback Mobile/Alternate (Node 4 Bottom -> Node 1 Left)
        if (startAnchor === 'bottom' && endAnchor === 'left') {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x, y: s.y + extendStart / 4 },
                { x: e.x - 110, y: s.y + extendStart / 4 },
                { x: e.x - 110, y: e.y },
                { x: e.x, y: e.y }
            ]);
        }

        return `M ${s.x} ${s.y} L ${e.x} ${e.y}`;
    }

    // Build a generic straight path
    const buildStraightPath = (startId: string, endId: string, startAnchor: 'top' | 'bottom' | 'left' | 'right', endAnchor: 'top' | 'bottom' | 'left' | 'right') => {
        const s = getPos(startId, startAnchor);
        const e = getPos(endId, endAnchor);
        if (s.x === 0 && s.y === 0) return "";

        return `M ${s.x} ${s.y} L ${e.x} ${e.y}`;
    }

    // For when we want a bezier curve (e.g. node 1 -> node 2 on desktop phase 1)
    const buildSmoothPath = (startId: string, endId: string, startAnchor: 'top' | 'bottom' | 'left' | 'right', endAnchor: 'top' | 'bottom' | 'left' | 'right') => {
        const s = getPos(startId, startAnchor);
        const e = getPos(endId, endAnchor);
        if (s.x === 0 && s.y === 0) return "";

        if (startAnchor === 'right' && endAnchor === 'left') {
            const midX = s.x + (e.x - s.x) / 2;
            return `M ${s.x} ${s.y} C ${midX} ${s.y}, ${midX} ${e.y}, ${e.x} ${e.y}`;
        }

        return `M ${s.x} ${s.y} L ${e.x} ${e.y}`;
    }


    return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>

            {(!renderPhase || renderPhase === 12) && (
                <>
                    {/* Phase 1 (Red) */}
                    {redActive && (
                        <>
                            <motion.path
                                d={!isNewWay ? buildGridPath('node-1', 'node-2', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left', isMobile ? 30 : 50,) : buildGridPath('node-1', 'node-2', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left', isMobile ? 30 : 50)}
                                stroke="#CB5A53" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.0, delay: 0.5, ease: "easeInOut" }}
                            />
                            <motion.path d={buildStraightPath('node-2', 'node-3', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#CB5A53" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.0, delay: 2.0, ease: "easeInOut" }} />
                            <motion.path d={buildStraightPath('node-3', 'node-4', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#CB5A53" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.0, delay: 3.5, ease: "easeInOut" }} />

                            {/* Loop Back for Red */}

                            <motion.path
                                d={buildGridPath(
                                    'node-4',
                                    'node-1',
                                    isMobile ? 'bottom' : 'right',
                                    isMobile ? 'left' : 'bottom',
                                    isMobile ? 100 : 80
                                )}
                                stroke="#CB5A53" strokeWidth="1.5" fill="none"
                                strokeDasharray="10, 5"
                                initial={{ pathLength: 0, }}
                                animate={{ pathLength: 1, }}
                                transition={{ duration: 1.5, delay: 5.0, ease: "easeInOut" }}
                            />

                        </>
                    )}

                    {/* Phase 2 (Blue) */}
                    {isNewWay && (
                        <>
                            <motion.path
                                d={buildGridPath('node-1', 'node-5', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left', isMobile ? 30 : 50)}
                                stroke="#1897C2" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.0, delay: 0.5, ease: "easeInOut" }}
                            />
                            <motion.path d={buildStraightPath('node-5', 'node-6', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#1897C2" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.0, delay: 2.0, ease: "easeInOut" }} />
                            <motion.path d={buildStraightPath('node-6', 'node-7', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#1897C2" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.0, delay: 3.5, ease: "easeInOut" }} />

                            {/* Exit Path */}
                            <motion.path
                                d={isMobile
                                    ? roundedPath([
                                        { x: getPos('node-7', 'bottom').x, y: getPos('node-7', 'bottom').y },
                                        { x: getPos('node-7', 'bottom').x, y: getPos('node-7', 'bottom').y + 25 },
                                        { x: window.innerWidth / 2, y: getPos('node-7', 'bottom').y + 25 },
                                        { x: getPos('node-1', 'bottom').x, y: window.innerHeight }
                                    ])
                                    : roundedPath([
                                        { x: getPos('node-7', 'right').x, y: getPos('node-7', 'right').y },
                                        { x: getPos('node-7', 'right').x + 30, y: getPos('node-7', 'right').y },
                                        { x: getPos('node-7', 'right').x + 30, y: getPos('node-1', 'right').y },
                                        { x: window.innerWidth, y: getPos('node-1', 'right').y }
                                    ])
                                }
                                stroke="#1897C2" strokeWidth="1.5" fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.5, delay: 5.0, ease: "easeInOut" }}
                            />
                        </>
                    )}
                </>
            )}

            {(!renderPhase || renderPhase === 3) && isHowItWorks && getPos('node-8', 'center').x !== 0 && (
                <motion.g
                    initial={{ opacity: 1, }}
                    animate={{ opacity: 0, }}
                    transition={{ duration: 1.5, delay: 3.0, ease: "easeOut" }}
                >
                    {/* Node 8 Entry */}
                    <motion.path
                        d={isMobile
                            ? `M ${getPos('node-8', 'top').x} 0 L ${getPos('node-8', 'top').x} ${getPos('node-8', 'top').y}`
                            : `M 0 ${getPos('node-8', 'left').y} L ${getPos('node-8', 'left').x} ${getPos('node-8', 'left').y}`
                        }
                        stroke="#12B8DF" strokeWidth="1.5" fill="none"
                        initial={{ pathLength: 0, }}
                        animate={{ pathLength: 1, }}
                        transition={{ duration: 0.75, delay: 0, ease: "linear" }}
                    />

                    {/* Node 8 -> 9 */}
                    <motion.path
                        d={buildStraightPath('node-8', 'node-9', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')}
                        stroke="#12B8DF" strokeWidth="1.5" fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.75, delay: 0.75, ease: "linear" }}
                    />

                    {/* Node 9 -> 10 */}
                    <motion.path
                        d={buildStraightPath('node-9', 'node-10', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')}
                        stroke="#12B8DF" strokeWidth="1.5" fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.75, delay: 1.5, ease: "linear" }}
                    />


                </motion.g>
            )}
        </svg>
    );
}
