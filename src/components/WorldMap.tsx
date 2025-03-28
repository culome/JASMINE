'use client';

import { useEffect, useRef } from 'react';

const locations = [
  { name: 'America', x: 25, y: 35 },
  { name: 'Mexico', x: 22, y: 42 },
  { name: 'Brazil', x: 33, y: 55 },
  { name: 'UK', x: 47, y: 30 },
  { name: 'Spain', x: 45, y: 38 },
  { name: 'France', x: 48, y: 33 },
  { name: 'Germany', x: 50, y: 30 },
  { name: 'Italy', x: 51, y: 35 },
  { name: 'Russia', x: 65, y: 25 },
  { name: 'Middle East', x: 60, y: 40 },
  { name: 'Beijing', x: 75, y: 32 },
  { name: 'Shanghai', x: 78, y: 38 },
  { name: 'Japan', x: 83, y: 35 },
  { name: 'Korea', x: 80, y: 35 },
  { name: 'Guangzhou', x: 77, y: 42 },
  { name: 'Thailand', x: 75, y: 45 },
  { name: 'Philippine', x: 82, y: 45 },
  { name: 'Indonesia', x: 78, y: 52 },
  { name: 'Singapore', x: 75, y: 50 },
];

export default function WorldMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      drawMap();
    };

    // Draw the dotted world map
    const drawMap = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw dots for the world map
      const dotSize = 2;
      const dotSpacing = 10;
      const rows = Math.floor(canvas.height / dotSpacing);
      const cols = Math.floor(canvas.width / dotSpacing);

      // Create world map shape with dots
      ctx.fillStyle = '#e5e5e5';

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // Skip dots to create the shape of continents
          // This is a simplified approach - in a real implementation you'd use a proper map shape
          const shouldDrawDot = isPartOfMap(x, y, cols, rows);

          if (shouldDrawDot) {
            ctx.beginPath();
            ctx.arc(
              x * dotSpacing + dotSpacing / 2,
              y * dotSpacing + dotSpacing / 2,
              dotSize / 2,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        }
      }

      // Draw location markers
      locations.forEach((location) => {
        const x = (location.x / 100) * canvas.width;
        const y = (location.y / 100) * canvas.height;

        // Draw pink circle
        ctx.beginPath();
        ctx.fillStyle = '#ec4899';
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();

        // Draw white border
        ctx.beginPath();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    // Helper function to determine if a dot should be part of the map
    // This is a simplified approach - in a real implementation you'd use GeoJSON data
    const isPartOfMap = (x: number, y: number, cols: number, rows: number) => {
      // Create a simplified world map shape
      // North America
      if (x < cols * 0.3 && y > rows * 0.2 && y < rows * 0.45) return true;

      // South America
      if (
        x > cols * 0.2 &&
        x < cols * 0.35 &&
        y > rows * 0.45 &&
        y < rows * 0.7
      )
        return true;

      // Europe and Africa
      if (x > cols * 0.4 && x < cols * 0.55 && y > rows * 0.2 && y < rows * 0.6)
        return true;

      // Asia and Australia
      if (
        x > cols * 0.55 &&
        x < cols * 0.85 &&
        y > rows * 0.2 &&
        y < rows * 0.65
      )
        return true;

      return false;
    };

    // Initial draw and setup resize listener
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block' }}
    />
  );
}
