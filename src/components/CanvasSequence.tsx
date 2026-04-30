"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface CanvasSequenceProps {
  onProgress?: (progress: number) => void;
}

export function CanvasSequence({ onProgress }: CanvasSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 112;
  
  // High-Performance Resolution (4K - 3840x2160)
  const width = 3840;
  const height = 2160;

  // Preload images with progress tracking
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    const updateProgress = () => {
      const progress = (loadedCount / frameCount) * 100;
      onProgress?.(progress);
    };

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/assert/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        updateProgress();
        
        // Initial render of first frame
        if (i === 1 && canvasRef.current) {
          renderFrame(img);
        }
      };

      img.onerror = () => {
        loadedCount++; // Count even on error to avoid stuck loading
        updateProgress();
      };

      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const renderFrame = (img: HTMLImageElement) => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d', { 
      alpha: false,
      desynchronized: true 
    });
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';
    
    // Draw directly over for speed
    ctx.drawImage(img, 0, 0, width, height);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Non-linear Frame Mapping (Weighted Scrubbing)
  // We use a slightly curved mapping to give the animation "weight"
  const frameIndex = useTransform(
    scrollYProgress, 
    [0.1, 0.4, 0.6, 0.9], 
    [0, frameCount * 0.4, frameCount * 0.6, frameCount - 1]
  );
  
  // Cinematic Atmospheric Lighting
  // The brightness and contrast shift as you scroll to mimic camera exposure
  const brightness = useTransform(scrollYProgress, [0.1, 0.5, 0.9], ["100%", "150%", "100%"]);
  const contrast = useTransform(scrollYProgress, [0.1, 0.5, 0.9], ["100%", "110%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const currentIndex = Math.floor(latest);
    if (images[currentIndex]) {
      requestAnimationFrame(() => renderFrame(images[currentIndex]));
    }
  });

  return (
    <section ref={containerRef} className="relative h-[250vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ 
            opacity,
            filter: `brightness(${brightness.get()}) contrast(${contrast.get()})`
          }}
          className="relative w-full h-full flex items-center justify-center pointer-events-none mix-blend-screen"
        >
          {/* Internal gradient vignette to blend edges to black */}
          <div className="absolute inset-0 z-10 shadow-[inset_0_0_200px_rgba(0,0,0,1)] pointer-events-none" />
          
          {/* Top Gradient to blend with Hero - Smaller & More Transparent */}
          <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />
          
          <canvas
            ref={canvasRef}
            width={width}
            height={height}
            className="w-full h-full object-cover filter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          />
          
          <motion.div 
            style={{ 
              opacity: useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]),
              y: useTransform(scrollYProgress, [0.3, 0.7], ["20px", "-20px"])
            }}
            className="absolute bottom-20 left-0 right-0 text-center z-20"
          >
            <h2 className="text-2xl md:text-5xl font-heading font-light tracking-[0.4em] text-white/80 uppercase drop-shadow-2xl">
              Architecting Resilience
            </h2>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
