import { useState, useEffect, useCallback } from 'react';

// Returns absolute center coordinates of an element relative to the viewport/scroll container
export const useNodeTracking = (nodeIds: string[], dependencyTrigger: any) => {
    const [positions, setPositions] = useState<Record<string, { x: number, y: number, top: number, bottom: number, left: number, right: number }>>({});

    const computePositions = useCallback(() => {
        const newPos: Record<string, { x: number, y: number, top: number, bottom: number, left: number, right: number }> = {};
        let changed = false;

        nodeIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();

                // We use fixed offset calculations instead of relative to whole screen
                // because our parent container might be sticky
                const parent = el.closest('.phase-content') || el.closest('.tracker-container');
                const parentRect = parent ? parent.getBoundingClientRect() : { left: 0, top: 0 };

                // Calculate center relative to its container
                const x = (rect.left - parentRect.left) + (rect.width / 2);
                const y = (rect.top - parentRect.top) + (rect.height / 2);

                const top = rect.top - parentRect.top;
                const bottom = rect.bottom - parentRect.top;
                const left = rect.left - parentRect.left;
                const right = rect.right - parentRect.left;

                if (!positions[id] ||
                    Math.abs(positions[id].x - x) > 1 ||
                    Math.abs(positions[id].y - y) > 1) {
                    changed = true;
                }

                newPos[id] = { x, y, top, bottom, left, right };
            }
        });

        if (changed) {
            setPositions(newPos);
        }
    }, [nodeIds, dependencyTrigger]);

    useEffect(() => {
        computePositions();

        // Re-compute on window resize
        window.addEventListener('resize', computePositions);

        // Also observe mutations or layout shifts
        const observer = new MutationObserver(computePositions);
        observer.observe(document.body, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });

        return () => {
            window.removeEventListener('resize', computePositions);
            observer.disconnect();
        };
    }, [computePositions]);

    return positions;
};
