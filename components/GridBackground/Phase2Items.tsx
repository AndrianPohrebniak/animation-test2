import React from "react";

import { TextPlaceholder } from "../icons/TextPlaceholder";
import { ShieldIcon } from "../icons/ShieldIcon";

export const NodeGetIn = ({ id }: { id: string }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <div className="w-full h-full target-node-5" style={{ opacity: 0, scale: 0.5 }}>
            <TextPlaceholder className="w-full h-full" />
            <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]">
                <span className="text-[14px] font-semibold text-[#39D9FF] font-['Manrope'] leading-tight">
                    They just can't<br />get in anymore.
                </span>
            </div>
        </div>
        <div className={`absolute top-[-50%] left-1/2 -translate-x-1/2 w-max text-center hidden md:block target-node-5-text`} style={{ opacity: 0, transform: 'translateY(10px)' }}>
            <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                Everyone else's<br />access unchanged.
            </span>
        </div>
    </div>
);

export const NodeNobodyKey = ({ id }: { id: string }) => (
    <div className="relative z-20 w-[68px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[12px] top-[12px] w-[44px] h-[44px] pointer-events-none" />
        <div className="w-full h-full target-node-6" style={{ opacity: 0, scale: 0.5 }}>
            <ShieldIcon className="w-full h-full" />
        </div>
        <div className={`absolute top-[-50%] left-1/2 -translate-x-1/2 w-max text-center hidden md:block target-node-6-text`} style={{ opacity: 0, transform: 'translateY(10px)' }}>
            <span className="text-[12px] font-normal text-[#6E695A] font-['Manrope'] leading-tight block">
                Nobody ever had<br />a key to copy.
            </span>
        </div>
    </div>
);

export const NodeFullLog = ({ id }: { id: string }) => (
    <div className="relative z-20 w-[164px] h-[68px] shrink-0">
        <div id={id} className="absolute left-[18px] top-[12px] w-[128px] h-[44px] pointer-events-none" />
        <div className="w-full h-full target-node-7" style={{ opacity: 0, scale: 0.5 }}>
            <TextPlaceholder className="w-full h-full" />
            <div className="absolute inset-0 flex items-center justify-center text-center px-4 pb-[4px]">
                <span className="text-[14px] font-semibold text-[#39D9FF] font-['Manrope'] leading-tight">
                    Full log of<br />every entry.
                </span>
            </div>
        </div>

    </div>
);
