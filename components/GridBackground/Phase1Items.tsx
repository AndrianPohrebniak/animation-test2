import React from "react";

import { TextPlaceholder } from "../icons/TextPlaceholder";
import { KeyIcon } from "../icons/KeyIcon";

export const NodeContractor = ({ id }: { id: string }) => {
    return (
        <div className="relative z-20 w-[164px] h-[68px] shrink-0">
            <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
            <div className="relative w-full h-full target-node-1" style={{ opacity: 0, scale: 0.5 }}>
                <TextPlaceholder className="w-full h-full" />
                <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px] target-node-1-text" style={{ opacity: 0, transform: 'translateY(10px)' }}>
                    <span className="text-[14px] font-semibold text-[#F6F5F2] font-['Manrope'] leading-tight">
                        Change the<br />contractor?
                    </span>
                </div>
                <svg className="absolute inset-0 w-full h-full pointer-events-none phase1-contractor-svg" viewBox="0 0 164 68">
                    <rect x="18" y="12" width="128" height="44" rx="8" stroke="#F6F5F2" strokeWidth="1.5" fill="none" />
                </svg>
            </div>
        </div>
    );
};

export const NodeChangeLocks = ({ id }: { id: string }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <div className="absolute inset-0 target-node-2" style={{ opacity: 0, scale: 0.5 }}>
            <TextPlaceholder className="w-full h-full" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px] target-node-2-text" style={{ opacity: 0, transform: 'translateY(10px)' }}>
            <span className="text-[14px] font-semibold text-[#FF6157] font-['Manrope'] leading-tight">
                Change<br />all the locks.
            </span>
        </div>
    </div>
);

export const NodeHopeNobody = ({ id }: { id: string }) => (
    <div className="relative z-20 w-[68px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[12px] top-[12px] w-[44px] h-[44px] pointer-events-none" />
        <div className="absolute inset-0 target-node-3" style={{ opacity: 0, scale: 0.5 }}>
            <KeyIcon className="w-full h-full" />
        </div>
        <div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-max text-center hidden md:block target-node-3-text" style={{ opacity: 0, transform: 'translateY(10px)' }}>
            <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                Hope nobody<br />made extra copies.
            </span>
        </div>
    </div>
);

export const NodeNoIdea = ({ id }: { id: string }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <div className="absolute inset-0 target-node-4" style={{ opacity: 0, scale: 0.5 }}>
            <TextPlaceholder className="w-full h-full" />
        </div>
        <div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-max text-center hidden md:block target-node-4-text" style={{ opacity: 0, transform: 'translateY(10px)' }}>
            <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                No idea who<br />came and went.
            </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px] target-node-4-text" style={{ opacity: 0, transform: 'translateY(10px)' }}>
            <span className="text-[14px] font-semibold text-[#6D6D6D] font-['Manrope'] leading-tight">
                Give new keys<br />to everyone else.
            </span>
        </div>
    </div>
);
