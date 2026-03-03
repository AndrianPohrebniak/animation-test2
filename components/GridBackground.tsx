import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useNodeTracking } from "../hooks/useNodeTracking";
import { NativeLines } from "./GridBackground/NativeLines";
import { TextPlaceholder } from "./icons/TextPlaceholder";
import { BackgroundLayer } from "./GridBackground/BackgroundLayer";
import { NodeContractor, NodeChangeLocks, NodeHopeNobody, NodeNoIdea } from "./GridBackground/Phase1Items";
import { NodeGetIn, NodeNobodyKey, NodeFullLog } from "./GridBackground/Phase2Items";
import { Phase3Items } from "./GridBackground/Phase3Items";

// A helper wrapper to trigger Xarrow recalculations when a layout animation changes its dimensions.
const AnimatedLayoutDiv: React.FC<any> = ({ children, ...props }) => {
  return (
    <motion.div
      layout
      onUpdate={() => window.dispatchEvent(new Event('resize'))}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const GridBackground: React.FC = () => {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Animation State
  const [canShowNewWay, setCanShowNewWay] = useState(false);
  const [isNewWay, setIsNewWay] = useState(false);
  const [canShowHowItWorks, setCanShowHowItWorks] = useState(false);
  const [isHowItWorks, setIsHowItWorks] = useState(false);

  // Scroll Tracking
  const { scrollYProgress } = useScroll();

  const stateRef = useRef({ canShowNewWay, isNewWay, canShowHowItWorks, isHowItWorks });
  const scrollRef = useRef(0);
  const lastScrollPos = useRef(0);

  useEffect(() => {
    stateRef.current = { canShowNewWay, isNewWay, canShowHowItWorks, isHowItWorks };
  }, [canShowNewWay, isNewWay, canShowHowItWorks, isHowItWorks]);
  // Track X,Y element positions inside the parent DOM wrapper
  const positions = useNodeTracking([
    'node-1', 'node-2', 'node-3', 'node-4', 'node-5', 'node-6', 'node-7', 'blue-exit', 'node-8', 'node-9', 'node-10'
  ], isNewWay + "-" + isHowItWorks);


  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Only process if we are actually scrolling down
    const isScrollingDown = latest > lastScrollPos.current;
    lastScrollPos.current = latest;
    scrollRef.current = latest;

    if (isScrollingDown) {
      if (latest > 0.60 && stateRef.current.canShowNewWay && !stateRef.current.isNewWay) {
        setIsNewWay(true);
      }

      // Phase 3 only triggers if the timeout finished (canShow) AND the user actively scrolls past 60%
      if (latest > 0.60 && stateRef.current.canShowHowItWorks && !stateRef.current.isHowItWorks) {
        setIsHowItWorks(true);
      }
    }
  });

  useEffect(() => {
    if (isNewWay) {
      const timer = setTimeout(() => {
        setCanShowHowItWorks(true);
      }, 2670);
      return () => clearTimeout(timer);
    }
  }, [isNewWay]);

  // Used for sequence tracking
  const [redActive, setRedActive] = useState(false);
  useEffect(() => {
    // Just arbitrarily triggering the 'redLength' visibility simulation for Phase 1
    const t = setTimeout(() => setRedActive(true), 100);
    // Trigger Phase 2 unlock after Phase 1 animation completes (approx 6.5s)
    const t2 = setTimeout(() => setCanShowNewWay(true), 6500);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  const w = isMobile ? "100%" : "100%";
  const h = isMobile ? "100vh" : "100vh";

  // Red node delays
  const d1 = 1.5, d2 = 3.0, d3 = 4.5;
  // Blue node delays
  const b1 = 1.5, b2 = 3.0, b3 = 4.5;

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-[#181A1B]">
      <div
        className="sticky top-0 shrink-0 flex items-center justify-center overflow-hidden"
        style={{
          width: w,
          height: h,
          margin: "0 auto",
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center tracker-container">

          <BackgroundLayer
            width={isMobile ? 360 : 1200}
            height={isMobile ? 800 : 600}
            cols={isMobile ? 4 : 8}
            rows={isMobile ? 8 : 4}
            isHowItWorks={isHowItWorks}
          />

          <div className={`absolute inset-0 z-20 phase-content ${isHowItWorks ? "phase1-exit" : ""}`}>
            <NativeLines
              positions={positions}
              isNewWay={isNewWay}
              redActive={redActive}
              isMobile={isMobile}
              isHowItWorks={isHowItWorks}
              renderPhase={12}
            />

            <div className="flex flex-col md:flex-row items-center justify-center w-full h-full md:gap-[50px] gap-8 p-4">

              {/* Node 1: Contractor (Entry Point) */}
              <AnimatedLayoutDiv className="flex-shrink-0">
                <NodeContractor id="node-1" isNewWay={isNewWay} />
              </AnimatedLayoutDiv>

              {/* Consequences Branches */}
              <AnimatedLayoutDiv className="flex flex-row-reverse md:flex-col justify-center items-start md:items-center gap-4 md:gap-[150px] md:ml-[30px]">
                {/* Phase 2: Blue Sequence */}
                {isNewWay && (
                  <AnimatedLayoutDiv
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex flex-col md:flex-row items-center gap-6 md:gap-[16px]"
                  >
                    <NodeGetIn id="node-5" delay={b1} isNewWay={isNewWay} />
                    <NodeNobodyKey id="node-6" delay={b2} isNewWay={isNewWay} />
                    <NodeFullLog id="node-7" delay={b3} isNewWay={isNewWay} />
                  </AnimatedLayoutDiv>
                )}

                {/* Phase 1: Red Sequence */}
                {redActive && (
                  <AnimatedLayoutDiv className="flex flex-col md:flex-row items-center gap-6 md:gap-[16px]">
                    <NodeChangeLocks id="node-2" delay={d1} />
                    <NodeHopeNobody id="node-3" delay={d2} />
                    <NodeNoIdea id="node-4" delay={d3} />
                  </AnimatedLayoutDiv>
                )}
              </AnimatedLayoutDiv>

            </div>

            {/* Trajectory Out hidden endpoint */}
            <div id="blue-exit" className="absolute pointer-events-none" style={{ right: 0, top: '50%' }} />

          </div>

          {isHowItWorks && (
            <div className="absolute inset-0 pointer-events-none z-20">
              <Phase3Items layout={{ isMobile }} isMobile={isMobile} />
              <NativeLines
                positions={positions}
                isNewWay={isNewWay}
                redActive={redActive}
                isMobile={isMobile}
                isHowItWorks={isHowItWorks}
                renderPhase={3}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
