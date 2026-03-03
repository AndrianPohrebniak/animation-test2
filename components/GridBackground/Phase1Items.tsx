import React from "react";
import { motion } from "framer-motion";
import { TextPlaceholder } from "../icons/TextPlaceholder";
import { KeyIcon } from "../icons/KeyIcon";

export const NodeContractor = ({ id, isNewWay }: { id: string; isNewWay: boolean }) => {
    return (
        <div className="relative z-20 w-[164px] h-[68px] shrink-0">
            <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
            <motion.div
                className="relative w-full h-full"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0, ease: [0.34, 1.56, 0.64, 1] }}
            >
                <TextPlaceholder className="w-full h-full" />
                <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]">
                    <span className="text-[14px] font-semibold text-[#F6F5F2] font-['Manrope'] leading-tight">
                        Change the<br />contractor?
                    </span>
                </div>
                <svg className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${isNewWay ? "opacity-0" : "opacity-100"}`} viewBox="0 0 164 68">
                    <rect x="18" y="12" width="128" height="44" rx="8" stroke="#F6F5F2" strokeWidth="1.5" fill="none" />
                </svg>
            </motion.div>
        </div>
    );
};

export const NodeChangeLocks = ({ id, delay }: { id: string; delay: number }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay, ease: [0.34, 1.56, 0.64, 1] }}
        >
            <TextPlaceholder className="w-full h-full" />
        </motion.div>
        <motion.div
            className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.2, ease: "easeOut" }}
        >
            <span className="text-[14px] font-semibold text-[#FF6157] font-['Manrope'] leading-tight">
                Change<br />all the locks.
            </span>
        </motion.div>
    </div>
);

export const NodeHopeNobody = ({ id, delay }: { id: string; delay: number }) => (
    <div className="relative z-20 w-[68px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[12px] top-[12px] w-[44px] h-[44px] pointer-events-none" />
        <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay, ease: [0.34, 1.56, 0.64, 1] }}
        >
            <KeyIcon className="w-full h-full" />
        </motion.div>
        <motion.div
            className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-max text-center hidden md:block"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay + 1, ease: "easeOut" }}
        >
            <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                Hope nobody<br />made extra copies.
            </span>
        </motion.div>
    </div>
);

export const NodeNoIdea = ({ id, delay }: { id: string; delay: number }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay, ease: [0.34, 1.56, 0.64, 1] }}
        >
            <TextPlaceholder className="w-full h-full" />
        </motion.div>
        <motion.div
            className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-max text-center hidden md:block"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay + 1, ease: "easeOut" }}
        >
            <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                No idea who<br />came and went.
            </span>
        </motion.div>
        <motion.div
            className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.2, ease: "easeOut" }}
        >
            <span className="text-[14px] font-semibold text-[#6D6D6D] font-['Manrope'] leading-tight">
                Give new keys<br />to everyone else.
            </span>
        </motion.div>
    </div>
);
