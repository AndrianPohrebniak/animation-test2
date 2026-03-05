import React from 'react';


interface NativeLinesProps {
    positions: Record<string, { x: number, y: number, top: number, bottom: number, left: number, right: number }>;
    isMobile: boolean;
}

export const NativeLines: React.FC<NativeLinesProps> = ({ positions, isMobile }) => {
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
                { x: s.x - extendStart + 45, y: s.y + extendStart / 4 },
                { x: s.x - extendStart + 45, y: e.y },
                { x: e.x, y: e.y }
            ]);
        }

        return `M ${s.x} ${s.y} L ${e.x} ${e.y}`;
    }

    const buildLoopPath = (startId: string, endId: string, isMobile: boolean) => {
        const s = getPos(startId, isMobile ? 'bottom' : 'right');
        const e = getPos(endId, isMobile ? 'left' : 'bottom');
        if (s.x === 0 && s.y === 0) return "";

        if (isMobile) {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x, y: s.y + 40 },
                { x: e.x - 40, y: s.y + 40 },
                { x: e.x - 40, y: e.y },
                { x: e.x, y: e.y }
            ]);
        } else {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x + 40, y: s.y },
                { x: s.x + 40, y: e.y + 120 },
                { x: e.x, y: e.y + 120 },
                { x: e.x, y: e.y }
            ]);
        }
    }

    const buildPhase2Exit = (startId: string, baseId: string, isMobile: boolean) => {
        const s = getPos(startId, isMobile ? 'bottom' : 'right');
        const base = getPos(baseId, 'center');
        if (s.x === 0 && s.y === 0) return "";

        if (isMobile) {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x, y: s.y + 40 },
                { x: base.x, y: s.y + 40 },
                { x: base.x, y: window.innerHeight }
            ]);
        } else {
            return roundedPath([
                { x: s.x, y: s.y },
                { x: s.x + 40, y: s.y },
                { x: s.x + 40, y: base.y },
                { x: window.innerWidth, y: base.y }
            ]);
        }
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

            {/* Phase 1 (Red) */}
            <path
                id="path-red-1"
                d={buildGridPath('node-1', 'node-2', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left', isMobile ? 30 : 50)}
                stroke="#CB5A53" strokeWidth="1.5" fill="none"
            />
            <path id="path-red-2" d={buildStraightPath('node-2', 'node-3', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#CB5A53" strokeWidth="1.5" fill="none" />
            <path id="path-red-3" d={buildStraightPath('node-3', 'node-4', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#CB5A53" strokeWidth="1.5" fill="none" />

            {/* Loop Back for Red */}
            <path
                id="path-red-loop"
                d={buildGridPath('node-4', 'node-1', isMobile ? 'bottom' : 'right', isMobile ? 'left' : 'bottom', isMobile ? 140 : 50)}
                stroke="#CB5A53" strokeWidth="1.5" fill="none"
                strokeDasharray="10, 5"
            />

            {/* Phase 2 (Blue) */}
            <path
                id="path-blue-1"
                d={buildGridPath('node-1', 'node-5', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left', isMobile ? 30 : 50)}
                stroke="#1897C2" strokeWidth="1.5" fill="none"
            />
            <path id="path-blue-2" d={buildStraightPath('node-5', 'node-6', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#1897C2" strokeWidth="1.5" fill="none" />
            <path id="path-blue-3" d={buildStraightPath('node-6', 'node-7', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')} stroke="#1897C2" strokeWidth="1.5" fill="none" />

            {/* Exit Path */}
            <path
                id="path-blue-exit"
                d={buildPhase2Exit('node-7', 'node-1', isMobile)}
                stroke="#1897C2" strokeWidth="1.5" fill="none"
            />

            <g id="phase3-cyan-group">
                {/* Node 8 Entry */}
                <path
                    id="path-cyan-1"
                    d={isMobile
                        ? `M ${getPos('node-8', 'top').x} 0 L ${getPos('node-8', 'top').x} ${getPos('node-8', 'top').y}`
                        : `M 0 ${getPos('node-8', 'left').y} L ${getPos('node-8', 'left').x} ${getPos('node-8', 'left').y}`
                    }
                    stroke="#12B8DF" strokeWidth="1.5" fill="none"
                />

                {/* Node 8 -> 9 */}
                <path
                    id="path-cyan-2"
                    d={buildStraightPath('node-8', 'node-9', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')}
                    stroke="#12B8DF" strokeWidth="1.5" fill="none"
                />

                {/* Node 9 -> 10 */}
                <path
                    id="path-cyan-3"
                    d={buildStraightPath('node-9', 'node-10', isMobile ? 'bottom' : 'right', isMobile ? 'top' : 'left')}
                    stroke="#12B8DF" strokeWidth="1.5" fill="none"
                />


            </g>
        </svg>
    );
}
