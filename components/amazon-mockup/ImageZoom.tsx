import React, { useState, useRef } from 'react';

interface ImageZoomProps {
  src: string;
  alt: string;
}

const ImageZoom: React.FC<ImageZoomProps> = ({ src, alt }) => {
  const [isZooming, setIsZooming] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const ZOOM = 2.5;

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  return (
    <div className="relative group flex-1 flex justify-center items-start">
      <div
        ref={containerRef}
        className="relative cursor-crosshair"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        <img src={src} alt={alt} className="max-w-full max-h-[600px] object-contain" />

        {isZooming && (
          <div
            className="absolute border-2 border-[#007185] bg-[#007185]/10 pointer-events-none rounded-sm"
            style={{
              width: 120,
              height: 120,
              left: `calc(${pos.x}% - 60px)`,
              top: `calc(${pos.y}% - 60px)`,
            }}
          />
        )}
      </div>

      {isZooming && (
        <div className="absolute top-0 left-full ml-4 w-[350px] h-[350px] border border-[#e7e7e7] bg-white shadow-lg overflow-hidden z-50 hidden lg:block">
          <img
            src={src}
            alt={`${alt} zoomed`}
            className="absolute max-w-none"
            style={{
              width: `${ZOOM * 100}%`,
              height: `${ZOOM * 100}%`,
              left: `${-(pos.x * ZOOM - 50)}%`,
              top: `${-(pos.y * ZOOM - 50)}%`,
            }}
          />
        </div>
      )}

      <p className="absolute bottom-[-20px] text-xs text-[#565959] text-center w-full opacity-0 group-hover:opacity-100 transition-opacity">
        Roll over image to zoom in
      </p>
    </div>
  );
};

export default ImageZoom;
