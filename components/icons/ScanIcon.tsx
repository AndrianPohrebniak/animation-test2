import React from 'react';
import { IconBox } from './IconBox';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    isActive?: boolean;
}

export const ScanIcon: React.FC<IconProps> = ({ isActive, ...props }) => {
    const color = isActive ? "#EFA13A" : "#151618"; // Guessing the active color, matching user pattern
    return (
        <IconBox {...props}>
            <path d="M25 24H21V28" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
            <path d="M45 24H49V28" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
            <path d="M25 42H21V38" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
            <path d="M45 42H49V38" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
            <circle cx="35" cy="33" r="6" stroke={color} strokeWidth="1.5" fill="none" />
            <path d="M35 23V25 M35 41V43 M25 33H27 M43 33H45" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        </IconBox>
    );
};
