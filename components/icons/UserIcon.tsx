import React from 'react';
import { IconBox } from './IconBox';

interface IconProps extends React.SVGProps<SVGSVGElement> {
    isActive?: boolean;
}

export const UserIcon: React.FC<IconProps> = ({ isActive, ...props }) => {
    const color = isActive ? "#12b8dfff" : "#151618";
    return (
        <IconBox {...props}>
            <path d="M27.1684 37.1211C28.2822 34.615 30.7674 33 33.5098 33H36.4902C39.2326 33 41.7178 34.615 42.8316 37.1211C43.8514 39.4156 42.1718 42 39.6609 42H30.3391C27.8282 42 26.1486 39.4156 27.1684 37.1211Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M32 27C32 25.3431 33.3431 24 35 24C36.6569 24 38 25.3431 38 27C38 28.6569 36.6569 30 35 30C33.3431 30 32 28.6569 32 27Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        </IconBox>
    );
};
