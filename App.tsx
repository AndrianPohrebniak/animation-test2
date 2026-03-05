import React from 'react';
import { GridBackground } from './components/GridBackground';

const App: React.FC = () => {
  return (
    // The prompt asks for a background 1440x600px. 
    // We remove flex items-center so the 300vh scrolling document starts at the top
    // Instead of being vertically centered and clipping the top off.
    <div className="min-h-screen w-full bg-[#181A1B]">
      <div className='min-h-screen bg-amber-200'></div>
      <GridBackground />
      <div className='min-h-screen bg-amber-200'></div>
    </div>
  );
};

export default App;