import { useEffect, useRef } from 'react';
import { createTimeline, set, createDrawable, remove, Timeline, utils } from 'animejs';

export const useAnimeSequence = (isMobile: boolean) => {
    const masterTimeline = useRef<Timeline | null>(null);

    useEffect(() => {
        // Initial setup for resting DOM states
        // Phase 1 Initial State
        // Ensure absolutely everything strictly rests at 0 opacity before Timeline takes over
        set(['.target-node-1', '.target-node-2', '.target-node-3', '.target-node-4'], { opacity: 0, scale: 0.5 });
        set(['.target-node-1-text', '.target-node-2-text', '.target-node-3-text', '.target-node-4-text'], { opacity: 0, translateY: 10 });
        set('#path-red-arrow', { offsetDistance: '0%', opacity: 0 });
        set(['#path-red-1', '#path-red-2', '#path-red-3', '#path-red-loop', '.phase1-contractor-svg'], { opacity: 1 });
        set('#phase1-group', { opacity: 1, translateX: 0, translateY: 0 });

        // Phase 2 Initial State
        set(['.target-node-5', '.target-node-6', '.target-node-7'], { opacity: 0, scale: 0.5 });
        set(['.target-node-5-text', '.target-node-6-text', '.target-node-7-text'], { opacity: 0, translateY: 10 });
        set('#phase2-group', { opacity: 1, translateX: 0, translateY: 0 });

        // Phase 3 Initial State
        set('#phase3-group', { opacity: 0 }); // Hard-set 0 initially to fix reverse scroll 0% persistence bug
        set('.phase3-fade', { opacity: 0 }); // Inner content wrapper
        set(['.target-node-8-text', '.target-node-9-text', '.target-node-10-text'], { opacity: 0, translateY: 10 });
        set(['.target-node-8-inactive', '.target-node-9-inactive', '.target-node-10-inactive'], { opacity: 0 });
        set(['.target-node-8-active', '.target-node-9-active', '.target-node-10-active'], { opacity: 0 });
        set('#phase3-cyan-group', { opacity: 0 });

        masterTimeline.current = createTimeline({
            defaults: { ease: 'inOutSine' },
            autoplay: false, // Scroll driven!
        });


        // --- PREPARE DRAWABLES ---
        const drawRed1 = createDrawable('#path-red-1');
        const drawRed2 = createDrawable('#path-red-2');
        const drawRed3 = createDrawable('#path-red-3');
        const drawRedLoop = createDrawable('#path-red-loop');

        const drawBlue1 = createDrawable('#path-blue-1');
        const drawBlue2 = createDrawable('#path-blue-2');
        const drawBlue3 = createDrawable('#path-blue-3');
        const drawBlueExit = createDrawable('#path-blue-exit');

        const drawCyan1 = createDrawable('#path-cyan-1');
        const drawCyan2 = createDrawable('#path-cyan-2');
        const drawCyan3 = createDrawable('#path-cyan-3');

        // Phase 2 translation targets
        const y1 = isMobile ? 0 : 75;
        const x1 = isMobile ? -90 : 0;
        const y2 = isMobile ? 0 : -75;
        const x2 = isMobile ? 90 : 0;

        // Ensure z-index layering is clean
        set('#phase1-group', { zIndex: 20 });
        set('#phase2-group', { zIndex: 10 });

        // Build Master Timeline Sequence
        masterTimeline.current

            // ---------------------------------------------------------
            // PHASE 1: RED SEQUENCE
            // ---------------------------------------------------------
            .add('.target-node-1', { opacity: [0, 1], round: 2, scale: [0.5, 1], duration: 2000, ease: 'outElastic(1, .8)' })
            .add('.target-node-1-text', { opacity: [0, 1], translateY: [10, 0], duration: 3000, ease: 'outQuad' }, '-=300')
            .add(drawRed1, { draw: ['0 0', '0 1'], duration: 1000 }, '-=200')

            .add('.target-node-2', { opacity: [0, 1], round: 2, scale: [0.5, 1], duration: 2000, ease: 'outElastic(1, .8)' }, '-=200')
            .add('.target-node-2-text', { opacity: [0, 1], translateY: [10, 0], duration: 3000, ease: 'outQuad' }, '-=300')
            .add(drawRed2, { draw: ['0 0', '0 1'], duration: 1000 }, '-=300')

            .add('.target-node-3', { opacity: [0, 1], round: 2, scale: [0.5, 1], duration: 2000, ease: 'outElastic(1, .8)' }, '-=200')
            .add('.target-node-3-text', { opacity: [0, 1], translateY: [10, 0], duration: 3000, ease: 'outQuad' }, '-=300')
            .add(drawRed3, { draw: ['0 0', '0 1'], duration: 1000 }, '-=300')

            .add('.target-node-4', { opacity: [0, 1], round: 2, scale: [0.5, 1], duration: 2000, ease: 'outElastic(1, .8)' }, '-=200')
            .add('.target-node-4-text', { opacity: [0, 1], translateY: [10, 0], duration: 3000, ease: 'outQuad' }, '-=300')

            // Draw Path Loop + Arrow
            .add(drawRedLoop, { draw: ['0 0', '0 1'], duration: 1500 })
            .add('#path-red-arrow', { opacity: [0, 1], duration: 100 }, '-=1500')
            .add('#path-red-arrow', { offsetDistance: ['0%', '100%'], duration: 1500 }, '-=1500')
            .add('#path-red-arrow', { opacity: [1, 0], duration: 100 }, '-=100')

            // ---------------------------------------------------------
            // PHASE 2: BLUE SEQUENCE
            // Wait for 1000ms pause to let user process Phase 1 layout
            .add('.target-node-1', { duration: 1000 })

            // SLIDE
            .add('#phase1-group', { translateX: [0, x1], translateY: [0, y1], duration: 1000, ease: 'inOutQuad' })
            .add('#phase2-group', { translateX: [0, x2], translateY: [0, y2], duration: 1000, ease: 'inOutQuad' },)

            // MORPH Paths (Wait for Phase 1 to settle, then fade red lines cleanly out exactly as Phase 2 slider triggers)
            //.add('#path-red-1, #path-red-2, #path-red-3, #path-red-loop, .phase1-contractor-svg', { opacity: [1, 0], duration: 500 }, '-=1000')

            // Draw Blue Path 1
            .add(drawBlue1, { draw: ['0 0', '0 1'], duration: 1000 }, '-=1000')
            .add('.target-node-5', { opacity: [0, 1], scale: [0.5, 1], duration: 500, ease: 'outElastic(1, .8)' }, '-=200')
            .add('.target-node-5-text', { opacity: [0, 1], translateY: [10, 0], duration: 500, ease: 'outQuad' }, '-=300')

            .add(drawBlue2, { draw: ['0 0', '0 1'], duration: 1000 }, '-=300')
            .add('.target-node-6', { opacity: [0, 1], scale: [0.5, 1], duration: 500, ease: 'outElastic(1, .8)' }, '-=200')
            .add('.target-node-6-text', { opacity: [0, 1], translateY: [10, 0], duration: 500, ease: 'outQuad' }, '-=300')

            .add(drawBlue3, { draw: ['0 0', '0 1'], duration: 1000 }, '-=300')
            .add('.target-node-7', { opacity: [0, 1], scale: [0.5, 1], duration: 500, ease: 'outElastic(1, .8)' }, '-=200')
            .add('.target-node-7-text', { opacity: [0, 1], translateY: [10, 0], duration: 500, ease: 'outQuad' }, '-=300')

            .add(drawBlueExit, { draw: ['0 0', '0 1'], duration: 1500 })

            // Hide the Phase 1/2 nodes to reveal Phase 3 underneath cleanly
            // DO NOT fade out `.phase-content` because NativeLines lives in there and we need Phase 3's cyan lines to draw natively!
            .add('.target-node-1', { opacity: [1, 0], scale: [1, 0.5], duration: 1000, ease: 'inOutSine' })
            .add('.target-node-1-text', { opacity: [1, 0], duration: 1000, ease: 'inOutSine' }, '-=1000')
            .add('#phase1-group', { opacity: [1, 0], duration: 1000, ease: 'inOutSine' }, '-=1000')
            .add('#phase2-group', { opacity: [1, 0], duration: 1000, ease: 'inOutSine' }, '-=1000')
            .add('#path-blue-1, #path-blue-2, #path-blue-3, #path-blue-exit', { opacity: [1, 0], duration: 1000, ease: 'inOutSine' }, '-=1000')
            .add('#path-red-1, #path-red-2, #path-red-3, #path-red-loop, .phase1-contractor-svg', { opacity: [1, 0], duration: 500, ease: 'inOutSine' }, '-=1000')
            // ---------------------------------------------------------
            // PHASE 3: CYAN SEQUENCE
            // ---------------------------------------------------------
            // Wait 1 second before doing anything to let Phase 1/2 clear out
            .add('#phase3-group', { opacity: [0, 1], round: 0, duration: 500 }, '+=500')
            .add('.phase3-fade', { opacity: [0, 1], round: 0, duration: 500 }, '-=500')

            // Draw entry to node 8
            .add(drawCyan1, { draw: ['0 0', '0 1'], duration: 1000 })

            // Node 8 Inactive -> Active
            .add('.target-node-8-inactive', { opacity: [0, 1], duration: 250, ease: 'linear' })
            .add('.target-node-8-text', { opacity: [0, 1], translateY: [10, 0], duration: 250, ease: 'outQuad' }, '-=250')
            .add('.target-node-8-active', { opacity: [0, 1], duration: 250, ease: 'linear' })
            .add('.target-node-8-inactive', { opacity: [1, 0], duration: 250, ease: 'linear' }, '-=250')

            // Draw to node 9
            .add(drawCyan2, { draw: ['0 0', '0 1'], duration: 1000 })

            // Node 9 Inactive -> Active
            .add('.target-node-9-inactive', { opacity: [0, 1], duration: 250, ease: 'linear' })
            .add('.target-node-9-text', { opacity: [0, 1], translateY: [10, 0], duration: 250, ease: 'outQuad' }, '-=250')
            .add('.target-node-9-active', { opacity: [0, 1], duration: 250, ease: 'linear' })
            .add('.target-node-9-inactive', { opacity: [1, 0], duration: 250, ease: 'linear' }, '-=250')

            // Draw to node 10
            .add(drawCyan3, { draw: ['0 0', '0 1'], duration: 1000 })

            // Node 10 Inactive -> Active
            .add('.target-node-10-inactive', { opacity: [0, 1], duration: 250, ease: 'linear' })
            .add('.target-node-10-text', { opacity: [0, 1], translateY: [10, 0], duration: 250, ease: 'outQuad' }, '-=250')
            .add('.target-node-10-active', { opacity: [0, 1], duration: 250, ease: 'linear' })
            .add('.target-node-10-inactive', { opacity: [1, 0], duration: 250, ease: 'linear' }, '-=250')


            // Phase 3 fade out at the very end to clear space for anything below it
            .add('#phase3-cyan-group', { opacity: [1, 0], duration: 750, ease: 'outQuad' })
            .add(['.target-node-8-active', '.target-node-9-active', '.target-node-10-active'], { opacity: [1, 1], duration: 2750, ease: 'outQuad' }, '-=750')
            .add(['.target-node-8-text', '.target-node-9-text', '.target-node-10-text'], { opacity: [1, 1], duration: 2750, ease: 'outQuad' }, '-=750')
            .add('.phase3-fade', { opacity: [1, 1], duration: 750, ease: 'outQuad' }, '-=750');

        masterTimeline.current.seek(0);

        return () => {
            if (masterTimeline.current) {
                masterTimeline.current.pause();
                masterTimeline.current.revert();
                masterTimeline.current = null;
            }
        };
    }, [isMobile]); 

    return masterTimeline;
};
