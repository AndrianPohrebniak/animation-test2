import React from 'react';
import { IconBox } from './IconBox';

export const KeyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <IconBox {...props} width="68" height="68" viewBox="0 0 68 68">
      <path d="M33.0459 32.9499L39.4099 26.5832M33.0459 32.9499C34.8028 34.7075 34.8041 37.5576 33.0473 39.3152C31.2894 41.0739 28.4385 41.0739 26.6806 39.3152C24.9238 37.5576 24.9245 34.7082 26.6813 32.9506C28.4384 31.1927 31.2888 31.192 33.0459 32.9499ZM42.5919 23.3999L41.5312 24.461M41.5312 24.461L42.9454 25.8758M41.5312 24.461L39.4099 26.5832M39.4099 26.5832L41.8848 29.0592" stroke="#FF6157" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconBox>
  );
};
