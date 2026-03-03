import React, { useMemo } from "react";

interface BackgroundLayerProps {
    width: number;
    height: number;
    cols: number;
    rows: number;
    isHowItWorks: boolean;
}

export const BackgroundLayer: React.FC<BackgroundLayerProps> = ({
    width, height, cols, rows, isHowItWorks
}) => {
    const maskImage = useMemo(() => {
        const cellW = width / cols;
        const cellH = height / rows;
        let pathD = "";
        for (let i = 0; i <= cols; i++) {
            const x = i === cols ? i * cellW - 0.5 : i * cellW + 0.5;
            pathD += `M${x} 0V${height} `;
        }
        for (let i = 0; i <= rows; i++) {
            const y = i === rows ? i * cellH - 0.5 : i * cellH + 0.5;
            pathD += `M0 ${y}H${width} `;
        }
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><path d="${pathD.trim()}" stroke="white" stroke-width="1" fill="none" shape-rendering="crispEdges" /></svg>`;
        return `url("data:image/svg+xml,${encodeURIComponent(svg.trim())}")`;
    }, [width, height, cols, rows]);

    const gradientStyle = {
        background:
            "radial-gradient(50.04% 49.92% at 50% 50%, rgba(29, 187, 236, 0.125) 0%, rgba(74, 103, 178, 0.25) 50.48%, rgba(119, 21, 122, 0.10) 100%)",
    };

    return (
        <>
            <style>{`
        .phase-content {
             transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease-in-out;
        }
        .phase1-exit {
            transform: translateX(-100vw);
            opacity: 0;
        }
        @media (max-width: 767px) {
            .phase1-exit {
                transform: translateY(-100vh);
            }
        }
      `}</style>
            <div
                className="absolute inset-0 z-0"
                style={{
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    ...gradientStyle,
                    WebkitMaskImage: maskImage,
                    maskImage: maskImage,
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                }}
            />
        </>
    );
};
