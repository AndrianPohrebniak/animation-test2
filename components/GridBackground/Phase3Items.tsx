import React from "react";

import { UserIcon } from "../icons/UserIcon";
import { ScanIcon } from "../icons/ScanIcon";
import { EndpointIcon } from "../icons/EndpointIcon";

interface Phase3ItemsProps {
    layout: any;
    isMobile: boolean;
}

export const Phase3Items: React.FC<Phase3ItemsProps> = ({
    layout, isMobile
}) => {
    const width = isMobile ? 360 : 1200;
    const height = isMobile ? 800 : 600;
    const dCenterY = 300;

    return (
        <div
            className="absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-center gap-[130px] md:gap-[230px] phase3-fade"
            style={{ opacity: 0 }}
        >
            <div
                className="relative flex-shrink-0"
                style={{ width: 70, height: 70, zIndex: 10 }}
            >
                <div id="node-8" className="absolute left-[13px] top-[13px] w-[44px] h-[44px] pointer-events-none" />
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 target-node-8-inactive" style={{ opacity: 0 }}>
                        <UserIcon isActive={false} className="absolute inset-0" />
                    </div>
                    <div className="absolute inset-0 target-node-8-active" style={{ opacity: 0 }}>
                        <UserIcon isActive={true} className="absolute inset-0" />
                    </div>
                </div>
                <div
                    className={`absolute flex ${isMobile ? 'flex-row items-center justify-between w-[300px] -left-[115px] top-0 h-full' : 'flex-col left-[10px] top-[75px] w-[400px]'} target-node-8-text`}
                    style={{ opacity: 0, transform: 'translateY(10px)' }}
                >
                    <h2 className={`font-['Manrope'] font-extralight text-[#E7E7D7] leading-tight ${isMobile ? 'text-[24px] w-[100px] text-right pr-4' : 'text-[36px] mb-2'}`}>
                        User / Agent
                    </h2>
                    <p className={`font-aeonik text-[#6E695A] leading-tight ${isMobile ? 'text-[12px] w-[100px] text-left pl-4' : 'text-[14px]'}`}>
                        Knocks on the door
                    </p>
                </div>
            </div>

            <div
                className="relative flex-shrink-0"
                style={{ width: 70, height: 70, zIndex: 10 }}
            >
                <div id="node-9" className="absolute left-[13px] top-[13px] w-[44px] h-[44px] pointer-events-none" />
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 target-node-9-inactive" style={{ opacity: 0 }}>
                        <ScanIcon isActive={false} className="absolute inset-0" />
                    </div>
                    <div className="absolute inset-0 target-node-9-active" style={{ opacity: 0 }}>
                        <ScanIcon isActive={true} className="absolute inset-0" />
                    </div>
                </div>
                <div
                    className={`absolute flex ${isMobile ? 'flex-row items-center justify-between w-[300px] -left-[115px] top-0 h-full' : 'flex-col left-[10px] top-[75px] w-[400px]'} target-node-9-text`}
                    style={{ opacity: 0, transform: 'translateY(10px)' }}
                >
                    <h2 className={`font-['Manrope'] font-extralight text-[#E7E7D7] leading-tight ${isMobile ? 'text-[24px] w-[100px] text-right pr-4' : 'text-[36px] mb-2'}`}>
                        Layr8
                    </h2>
                    <p className={`font-aeonik text-[#6E695A] leading-tight ${isMobile ? 'text-[12px] w-[100px] text-left pl-4' : 'text-[14px]'}`}>
                        Checks identity, opens door
                    </p>
                </div>
            </div>

            <div
                className="relative flex-shrink-0"
                style={{ width: 70, height: 70, zIndex: 10 }}
            >
                <div id="node-10" className="absolute left-[13px] top-[13px] w-[44px] h-[44px] pointer-events-none" />
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 target-node-10-inactive" style={{ opacity: 0 }}>
                        <EndpointIcon isActive={false} className="absolute inset-0" />
                    </div>
                    <div className="absolute inset-0 target-node-10-active" style={{ opacity: 0 }}>
                        <EndpointIcon isActive={true} className="absolute inset-0" />
                    </div>
                </div>
                <div
                    className={`absolute flex ${isMobile ? 'flex-row items-center justify-between w-[300px] -left-[115px] top-0 h-full' : 'flex-col left-[10px] top-[75px] w-[400px]'} target-node-10-text`}
                    style={{ opacity: 0, transform: 'translateY(10px)' }}
                >
                    <h2 className={`font-['Manrope'] font-extralight text-[#E7E7D7] leading-tight ${isMobile ? 'text-[24px] w-[100px] text-right pr-4' : 'text-[36px] mb-2'}`}>
                        Your APIs
                    </h2>
                    <p className={`font-aeonik text-[#6E695A] leading-tight ${isMobile ? 'text-[12px] w-[100px] text-left pl-4' : 'text-[14px]'}`}>
                        REST, MCP, any endpoint
                    </p>
                </div>
            </div>
        </div >
    );
};
