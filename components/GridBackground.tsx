import React, { useState, useEffect, useRef } from "react";
import { useAnimeSequence } from "../hooks/useAnimeSequence";
import { useNodeTracking } from "../hooks/useNodeTracking";
import { NativeLines } from "./GridBackground/NativeLines";
import { TextPlaceholder } from "./icons/TextPlaceholder";
import { BackgroundLayer } from "./GridBackground/BackgroundLayer";
import { NodeContractor, NodeChangeLocks, NodeHopeNobody, NodeNoIdea } from "./GridBackground/Phase1Items";
import { NodeGetIn, NodeNobodyKey, NodeFullLog } from "./GridBackground/Phase2Items";
import { Phase3Items } from "./GridBackground/Phase3Items";

// A simple layout wrapper
const AnimatedLayoutDiv: React.FC<any> = ({ children, className, id, style }) => {
  return (
    <div
      className={className}
      id={id}
      style={{ ...style, transition: 'all 0.5s ease-in-out' }}
    >
      {children}
    </div>
  );
};

const TRACKED_NODES = [
  'node-1', 'node-2', 'node-3', 'node-4', 'node-5', 'node-6', 'node-7', 'blue-exit', 'node-8', 'node-9', 'node-10'
];

export const GridBackground: React.FC = () => {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- SCROLL DRIVEN ANIMATION LOGIC ---
  const masterTimeline = useAnimeSequence(isMobile);

  // Track X,Y element positions inside the parent DOM wrapper (static tracker to feed SVGs)
  const positions = useNodeTracking(TRACKED_NODES, "static");

  useEffect(() => {
    const handleScroll = () => {
      // Calculate overall scroll progress from 0.0 to 1.0
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

      // Scrub Anime.js timeline directly via scroll percentage
      if (masterTimeline.current) {
        masterTimeline.current.seek(masterTimeline.current.duration * progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Sync timeline with current scroll position immediately on mount
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [masterTimeline]);

  const w = isMobile ? "100%" : "100%";
  const h = isMobile ? "100vh" : "100vh";

  return (
    <div ref={containerRef} className="relative w-full h-[1200vh] bg-[#181A1B]">
      <div
        className="sticky top-0 shrink-0 flex items-center justify-center overflow-hidden"
        style={{ width: w, height: h, margin: "0 auto" }}
      >
        <div className="relative w-full h-full flex items-center justify-center tracker-container">

          <BackgroundLayer
            width={isMobile ? 360 : 1200}
            height={isMobile ? 800 : 600}
            cols={isMobile ? 4 : 8}
            rows={isMobile ? 8 : 4}
            isHowItWorks={false}
          />

          <div className="absolute inset-0 z-20 phase-content">
            <NativeLines positions={positions} isMobile={isMobile} />

            <div className="flex flex-col md:flex-row items-center justify-center w-full h-full md:gap-[50px] gap-8 p-4 relative z-30">

              {/* Node 1: Contractor (Entry Point) */}
              <div className="relative flex-shrink-0 z-30">
                <NodeContractor id="node-1" />
              </div>

              {/* Consequences Branches */}
              <div className="relative flex justify-center items-center w-[164px] h-[252px] md:h-[68px] md:w-[424px]">

                {/* Phase 1: Red Sequence */}
                <div id="phase1-group" className="absolute top-0 left-0 flex flex-col md:flex-row items-center gap-6 md:gap-[16px] w-full h-full z-20">
                  <NodeChangeLocks id="node-2" />
                  <NodeHopeNobody id="node-3" />
                  <NodeNoIdea id="node-4" />
                </div>

                {/* Phase 2: Blue Sequence */}
                <div id="phase2-group" className="absolute top-0 left-0 flex flex-col md:flex-row items-center gap-6 md:gap-[16px] w-full h-full z-10" style={{ opacity: 0 }}>
                  <NodeGetIn id="node-5" />
                  <NodeNobodyKey id="node-6" />
                  <NodeFullLog id="node-7" />
                </div>

              </div>

            </div>

            {/* Trajectory Out hidden endpoint */}
            <div id="blue-exit" className="absolute pointer-events-none" style={{ right: 0, top: '50%' }} />

          </div>

          {/* Phase 3 Sequence */}
          <div id="phase3-group" className="absolute inset-0 pointer-events-none z-20" style={{ opacity: 0 }}>
            <Phase3Items layout={{ isMobile }} isMobile={isMobile} />
          </div>

        </div>
      </div>
    </div>
  );
};
