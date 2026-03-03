import React from 'react';
import { IconBox } from './IconBox';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    isActive?: boolean;
}

export const EndpointIcon: React.FC<IconProps> = ({ isActive, ...props }) => {
    const color = isActive ? "#28BA43" : "#151618"; // A green color for active DB or endpoint server
    return (
        <IconBox {...props}>
            <rect x="23" y="19" width="24" height="28" rx="3" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
            <path d="M23 28H47 M23 37H47" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
            <circle cx="28" cy="23.5" r="1.5" fill={color} />
            <circle cx="28" cy="32.5" r="1.5" fill={color} />
            <circle cx="28" cy="41.5" r="1.5" fill={color} />
        </IconBox>
    );
};
