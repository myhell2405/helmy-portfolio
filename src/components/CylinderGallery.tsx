"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export interface CylinderGalleryProps {
  images: string[];
  radius?: number;
  duration?: number;
  imageAlts?: string[];
  onImageClick?: (image: string, index: number) => void;
}

export default function CylinderGallery({
  images,
  radius = 320,
  duration = 20,
  imageAlts,
  onImageClick,
}: CylinderGalleryProps) {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isHovered = useRef(false);
  const heldPointerId = useRef<number | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setHasEntered(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const releasePointer = (event: PointerEvent) => {
      if (heldPointerId.current !== event.pointerId) return;

      heldPointerId.current = null;
      setIsPaused(isHovered.current);
    };

    window.addEventListener("pointerup", releasePointer);
    window.addEventListener("pointercancel", releasePointer);
    return () => {
      window.removeEventListener("pointerup", releasePointer);
      window.removeEventListener("pointercancel", releasePointer);
    };
  }, []);

  if (images.length === 0) return null;

  const staggerDuration = 0.9;

  return (
    <div
      role="region"
      aria-label="Rotating certificate gallery"
      className="relative mx-auto h-[350px] w-full overflow-hidden sm:h-[440px]"
      style={{ perspective: "1000px", touchAction: "pan-y" }}
      onMouseEnter={() => {
        isHovered.current = true;
        setIsPaused(true);
      }}
      onMouseLeave={() => {
        isHovered.current = false;
        if (heldPointerId.current === null) setIsPaused(false);
      }}
      onPointerDown={(event) => {
        if (!event.isPrimary) return;
        heldPointerId.current = event.pointerId;
        setIsPaused(true);
      }}
      onPointerUp={(event) => {
        if (heldPointerId.current !== event.pointerId) return;
        heldPointerId.current = null;
        setIsPaused(isHovered.current);
      }}
      onPointerCancel={(event) => {
        if (heldPointerId.current !== event.pointerId) return;
        heldPointerId.current = null;
        setIsPaused(isHovered.current);
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="certificate-cylinder-rotator relative h-0 w-0"
          style={{
            transformStyle: "preserve-3d",
            animationName:
              hasEntered && images.length > 1
                ? "certificate-cylinder-rotate"
                : "none",
            animationDuration: `${duration}s`,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationPlayState: isPaused ? "paused" : "running",
            animationDelay: `${(images.length - 1) * 0.12 + staggerDuration}s`,
          }}
        >
          {images.map((image, index) => {
            const angle = (360 / images.length) * index;
            const alt = imageAlts?.[index] ?? `Certificate ${index + 1}`;

            return (
              <div
                key={`${image}-${index}`}
                className="certificate-cylinder-card absolute left-1/2 top-1/2 h-[clamp(160px,30vw,255px)] w-[clamp(220px,46vw,360px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#111111] shadow-2xl"
                style={{
                  transform: hasEntered
                    ? `rotateY(${angle}deg) translateZ(${radius}px)`
                    : "rotateY(0deg) translateZ(0px)",
                  opacity: hasEntered ? 1 : 0,
                  transitionDelay: hasEntered ? `${index * 0.12}s` : "0s",
                  transitionProperty: "transform, opacity",
                  transitionDuration: `${staggerDuration}s`,
                  transitionTimingFunction:
                    "cubic-bezier(0.22, 1, 0.36, 1)",
                  backfaceVisibility: "hidden",
                }}
              >
                {onImageClick ? (
                  <button
                    type="button"
                    aria-label={`View ${alt}`}
                    onClick={() => onImageClick(image, index)}
                    className="relative block h-full w-full"
                  >
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 46vw, 360px"
                      draggable={false}
                      className="pointer-events-none select-none rounded-xl object-cover"
                    />
                  </button>
                ) : (
                  <div className="relative h-full w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 46vw, 360px"
                      draggable={false}
                      className="pointer-events-none select-none rounded-xl object-cover"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
