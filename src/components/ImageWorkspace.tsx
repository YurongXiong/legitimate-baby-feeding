
import React, { useRef, useEffect, useState } from 'react';
import { GripHorizontal } from 'lucide-react';

interface ImageWorkspaceProps {
  image: HTMLImageElement;
  splitY: number;
  onSplitChange: (y: number) => void;
}

export const ImageWorkspace: React.FC<ImageWorkspaceProps> = ({ image, splitY, onSplitChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayHeight, setDisplayHeight] = useState(0);
  const [scale, setScale] = useState(1);
  const isDragging = useRef(false);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        // Calculate the scale to fit the image in the container width
        const renderScale = rect.width / image.width;
        setScale(renderScale);
        setDisplayHeight(image.height * renderScale);
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [image]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    document.body.style.cursor = 'ns-resize';
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const relativeY = e.clientY - rect.top;
    
    // Convert display Y to image Y
    const newSplitY = Math.max(0, Math.min(image.height, relativeY / scale));
    onSplitChange(newSplitY);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    document.body.style.cursor = 'default';
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [scale]); // Re-bind if scale changes (though scale is used in callback via closure, best to use ref or dependency)
  
  // Using ref for scale in event listener might be safer or just rely on state if effect re-runs
  
  // Calculate top position of the line in percentage to be responsive
  const lineTopPercentage = (splitY / image.height) * 100;

  return (
    <div className="relative w-full select-none" ref={containerRef}>
      <img 
        src={image.src} 
        alt="Workspace" 
        className="w-full block select-none pointer-events-none"
      />
      
      {/* Overlay Mask to darken the area ABOVE the split line (optional, maybe just show line) */}
      {/* Actually, the area BELOW is the subtitle area. Maybe highlight it? */}
      <div 
        className="absolute bottom-0 left-0 right-0 bg-black/30 pointer-events-none border-t-2 border-dashed border-white/50"
        style={{ top: `${lineTopPercentage}%` }}
      >
         <div className="absolute top-2 left-2 text-white/80 text-xs bg-black/50 px-2 py-1 rounded flex flex-col items-start">
            <span>字幕区域</span>
            <span className="text-[10px] opacity-80">Subtitle Area</span>
         </div>
      </div>

      {/* The Draggable Line */}
      <div 
        className="absolute left-0 right-0 h-1 bg-blue-500 hover:bg-blue-400 cursor-ns-resize flex items-center justify-center group z-10"
        style={{ top: `${lineTopPercentage}%`, transform: 'translateY(-50%)' }}
        onMouseDown={handleMouseDown}
      >
        <div className="bg-blue-500 rounded-full p-1 shadow-md group-hover:scale-110 transition-transform">
          <GripHorizontal size={16} className="text-white" />
        </div>
        
        {/* Tooltip */}
        <div className="absolute left-full ml-2 bg-black/70 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none flex flex-col">
          <span>拖动调整切割高度</span>
          <span className="text-[10px] opacity-80">Drag to adjust split height</span>
        </div>
      </div>
    </div>
  );
};
