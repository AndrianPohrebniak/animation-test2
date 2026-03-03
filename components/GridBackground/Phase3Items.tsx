import React from "react";
import { motion } from "framer-motion";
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
        <motion.div
            className="absolute inset-0 w-full h-full flex flex-col md:flex-row items-center justify-center gap-[130px] md:gap-[230px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
                <motion.path
                    d={isMobile ? `M ${width / 2} 0 L ${width / 2} ${height}` : `M 0 ${dCenterY} L 1200 ${dCenterY}`}
                    stroke="#12B8DF"
                    strokeWidth="1.5"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 1 }}
                    animate={{
                        pathLength: [0, 1, 1],
                        opacity: [1, 1, 0]
                    }}
                    transition={{
                        duration: 3,
                        times: [0, 0.8, 1],
                        ease: "linear"
                    }}
                />
            </svg>

            <motion.div
                className="relative flex-shrink-0"
                style={{ width: 70, height: 70, zIndex: 10 }}
            >
                <div className="relative w-full h-full">
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 0.75, times: [0, 0.4, 0.999, 1], delay: 0, ease: "linear" }}
                    >
                        <UserIcon isActive={false} className="absolute inset-0" />
                    </motion.div>
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0, delay: 0.75 }}
                    >
                        <UserIcon isActive={true} className="absolute inset-0" />
                    </motion.div>
                </div>
                <motion.div
                    className={`absolute flex ${isMobile ? 'flex-row items-center justify-between w-[300px] -left-[115px] top-0 h-full' : 'flex-col left-[10px] top-[75px] w-[400px]'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                >
                    <h2 className={`font-['Manrope'] font-extralight text-[#E7E7D7] leading-tight ${isMobile ? 'text-[24px] w-[100px] text-right pr-4' : 'text-[36px] mb-2'}`}>
                        User / Agent
                    </h2>
                    <p className={`font-aeonik text-[#6E695A] leading-tight ${isMobile ? 'text-[12px] w-[100px] text-left pl-4' : 'text-[14px]'}`}>
                        Knocks on the door
                    </p>
                </motion.div>
            </motion.div>

            <motion.div
                className="relative flex-shrink-0"
                style={{ width: 70, height: 70, zIndex: 10 }}
            >
                <div className="relative w-full h-full">
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 1.3, times: [0, 0.23, 0.999, 1], delay: 0.2, ease: "linear" }}
                    >
                        <ScanIcon isActive={false} className="absolute inset-0" />
                    </motion.div>
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0, delay: 1.5 }}
                    >
                        <ScanIcon isActive={true} className="absolute inset-0" />
                    </motion.div>
                </div>
                <motion.div
                    className={`absolute flex ${isMobile ? 'flex-row items-center justify-between w-[300px] -left-[115px] top-0 h-full' : 'flex-col left-[10px] top-[75px] w-[400px]'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.55, ease: "easeOut" }}
                >
                    <h2 className={`font-['Manrope'] font-extralight text-[#E7E7D7] leading-tight ${isMobile ? 'text-[24px] w-[100px] text-right pr-4' : 'text-[36px] mb-2'}`}>
                        Layr8
                    </h2>
                    <p className={`font-aeonik text-[#6E695A] leading-tight ${isMobile ? 'text-[12px] w-[100px] text-left pl-4' : 'text-[14px]'}`}>
                        Checks identity, opens door
                    </p>
                </motion.div>
            </motion.div>

            <motion.div
                className="relative flex-shrink-0"
                style={{ width: 70, height: 70, zIndex: 10 }}
            >
                <div className="relative w-full h-full">
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 1.85, times: [0, 0.16, 0.999, 1], delay: 0.4, ease: "linear" }}
                    >
                        <EndpointIcon isActive={false} className="absolute inset-0" />
                    </motion.div>
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0, delay: 2.25 }}
                    >
                        <EndpointIcon isActive={true} className="absolute inset-0" />
                    </motion.div>
                </div>
                <motion.div
                    className={`absolute flex ${isMobile ? 'flex-row items-center justify-between w-[300px] -left-[115px] top-0 h-full' : 'flex-col left-[10px] top-[75px] w-[400px]'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.3, ease: "easeOut" }}
                >
                    <h2 className={`font-['Manrope'] font-extralight text-[#E7E7D7] leading-tight ${isMobile ? 'text-[24px] w-[100px] text-right pr-4' : 'text-[36px] mb-2'}`}>
                        Your APIs
                    </h2>
                    <p className={`font-aeonik text-[#6E695A] leading-tight ${isMobile ? 'text-[12px] w-[100px] text-left pl-4' : 'text-[14px]'}`}>
                        REST, MCP, any endpoint
                    </p>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};
