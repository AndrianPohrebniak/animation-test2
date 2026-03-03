import React from "react";
import { motion } from "framer-motion";
import { TextPlaceholder } from "../icons/TextPlaceholder";
import { ShieldIcon } from "../icons/ShieldIcon";

export const NodeGetIn = ({ id, delay, isNewWay }: { id: string; delay: number; isNewWay: boolean }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <motion.div
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isNewWay ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.5, delay: isNewWay ? delay : 0, ease: [0.34, 1.56, 0.64, 1] }}
        >
            <TextPlaceholder className="w-full h-full" />
            <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]">
                <span className="text-[14px] font-semibold text-[#39D9FF] font-['Manrope'] leading-tight">
                    They just can't<br />get in anymore.
                </span>
            </div>
            <div className={`absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-max text-center hidden md:block`}>
                <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                    Everyone else's<br />access unchanged.
                </span>
            </div>
        </motion.div>
    </div>
);

export const NodeNobodyKey = ({ id, delay, isNewWay }: { id: string; delay: number; isNewWay: boolean }) => (
    <div className="relative z-20 w-[68px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[12px] top-[12px] w-[44px] h-[44px] pointer-events-none" />
        <motion.div
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isNewWay ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.5, delay: isNewWay ? delay : 0, ease: [0.34, 1.56, 0.64, 1] }}
        >
            <ShieldIcon className="w-full h-full" />
            <div className={`absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-max text-center hidden md:block`}>
                <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                    Nobody ever had<br />a key to copy.
                </span>
            </div>
        </motion.div>
    </div>
);

export const NodeFullLog = ({ id, delay, isNewWay }: { id: string; delay: number; isNewWay: boolean }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <motion.div
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isNewWay ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.5, delay: isNewWay ? delay : 0, ease: [0.34, 1.56, 0.64, 1] }}
        >
            <TextPlaceholder className="w-full h-full" />
            <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]">
                <span className="text-[14px] font-semibold text-[#39D9FF] font-['Manrope'] leading-tight">
                    Full log of<br />every entry.
                </span>
            </div>
        </motion.div>
    </div>
);
