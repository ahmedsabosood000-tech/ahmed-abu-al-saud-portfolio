'use client';

import React, { useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { usePerformance } from '@/context/PerformanceContext';

interface SceneContainerProps {
  sceneId: string;
  camera: { position: [number, number, number]; fov: number };
  gl?: Record<string, unknown>;
  dpr?: number | [number, number];
  children: ReactNode;
  fallbackGraphic: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

// 1. Time-based FPS reporting probe (~100ms cadence)
function SceneFpsProbe({ sceneId, isVisible }: { sceneId: string; isVisible: boolean }) {
  const { reportFpsSample } = usePerformance();
  const accRef = useRef<{ frames: number; elapsed: number }>({ frames: 0, elapsed: 0 });

  useFrame((_, delta) => {
    if (!isVisible || delta <= 0 || delta > 0.5) return;

    const acc = accRef.current;
    acc.frames += 1;
    acc.elapsed += delta;

    // Report a smoothed sample every ~100ms (0.10s)
    if (acc.elapsed >= 0.1 && acc.frames > 0) {
      const avgDelta = acc.elapsed / acc.frames;
      const smoothedFps = 1 / avgDelta;
      acc.frames = 0;
      acc.elapsed = 0;

      reportFpsSample(sceneId, smoothedFps, isVisible);
    }
  });

  return null;
}

// 2. Scene recovery verification probe (runs inside Canvas during restoration)
function SceneVerificationProbe({
  lastFrameAtLoss,
  onVerified,
}: {
  lastFrameAtLoss: number;
  onVerified: () => void;
}) {
  const hasReportedRef = useRef(false);

  useFrame(({ gl }) => {
    if (
      !hasReportedRef.current &&
      gl.getContext().isContextLost() === false &&
            gl.info.render.frame > lastFrameAtLoss
    ) {
      hasReportedRef.current = true;
      onVerified();
    }
  });

  return null;
}

// 3. Continuous frame counter sync probe
function FrameSyncProbe({ onFrame }: { onFrame: (frame: number) => void }) {
  useFrame(({ gl }) => {
    onFrame(gl.info.render.frame);
  });
  return null;
}

export default function SceneContainer({
  sceneId,
  camera,
  gl,
  dpr,
  children,
  fallbackGraphic,
  className = 'w-full h-full relative',
  style,
}: SceneContainerProps) {
  const { webglCapability, reportCanvasInitResult, settings } = usePerformance();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [isContextLost, setIsContextLost] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);

  const lastFrameAtLossRef = useRef(0);
  const currentRenderFrameRef = useRef(0);
  const recoveryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pendingRestorationRef = useRef(false);

  // Native IntersectionObserver with cleanup
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = entry?.isIntersecting ?? true;
        setIsVisible(visible);

        // If restoration occurred while offscreen, start verification now that scene is visible
        if (visible && pendingRestorationRef.current) {
          pendingRestorationRef.current = false;
          setIsRestoring(true);

          if (recoveryTimeoutRef.current) {
            clearTimeout(recoveryTimeoutRef.current);
          }

          recoveryTimeoutRef.current = setTimeout(() => {
            setIsRestoring(false);
            setIsContextLost(true); // Permanent fallback if verification fails
          }, 2500);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (recoveryTimeoutRef.current) {
        clearTimeout(recoveryTimeoutRef.current);
      }
    };
  }, []);

  // WebGL context event listeners on canvas DOM element
  const handleContextLost = useCallback((e: Event) => {
    e.preventDefault(); // Tells browser that restoration will be attempted
    lastFrameAtLossRef.current = currentRenderFrameRef.current;
    setIsContextLost(true);
    setIsRestoring(false);

    if (recoveryTimeoutRef.current) {
      clearTimeout(recoveryTimeoutRef.current);
      recoveryTimeoutRef.current = null;
    }
  }, []);

  const handleContextRestored = useCallback(() => {
    // If visible, verify immediately; if offscreen, defer until visible
    if (isVisible) {
      setIsRestoring(true);
      pendingRestorationRef.current = false;

      if (recoveryTimeoutRef.current) {
        clearTimeout(recoveryTimeoutRef.current);
      }

      recoveryTimeoutRef.current = setTimeout(() => {
        setIsRestoring(false);
        setIsContextLost(true); // Permanent fallback if verification fails within 2.5s
      }, 2500);
    } else {
      pendingRestorationRef.current = true;
    }
  }, [isVisible]);

  const handleRecoveryVerified = useCallback(() => {
    if (recoveryTimeoutRef.current) {
      clearTimeout(recoveryTimeoutRef.current);
      recoveryTimeoutRef.current = null;
    }
    pendingRestorationRef.current = false;
    setIsRestoring(false);
    setIsContextLost(false);
  }, []);

  // Canvas creation handler
  const handleCanvasCreated = useCallback(
    (state: { gl: { domElement: HTMLCanvasElement } }) => {
      reportCanvasInitResult(sceneId, true);
      const canvasEl = state.gl.domElement;
      canvasRef.current = canvasEl;

      canvasEl.addEventListener('webglcontextlost', handleContextLost, false);
      canvasEl.addEventListener('webglcontextrestored', handleContextRestored, false);
    },
    [sceneId, reportCanvasInitResult, handleContextLost, handleContextRestored]
  );

  // Clean up canvas event listeners
  useEffect(() => {
    return () => {
      const canvasEl = canvasRef.current;
      if (canvasEl) {
        canvasEl.removeEventListener('webglcontextlost', handleContextLost);
        canvasEl.removeEventListener('webglcontextrestored', handleContextRestored);
      }
    };
  }, [handleContextLost, handleContextRestored]);

  const handleFrameSync = useCallback((frame: number) => {
    currentRenderFrameRef.current = frame;
  }, []);

  // Fallback state: WebGL unavailable in browser or context lost without recovery
  if (webglCapability === 'unavailable' || (isContextLost && !isRestoring)) {
    return (
      <div ref={containerRef} className={className} style={style}>
        {fallbackGraphic}
      </div>
    );
  }

  const effectiveDpr = dpr ?? [1, settings.dpr];

  return (
    <div ref={containerRef} className={className} style={style}>
      <Canvas
        camera={camera}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          ...gl,
        }}
        dpr={effectiveDpr}
        frameloop={isVisible ? 'always' : 'never'}
        onCreated={handleCanvasCreated}
        style={{ background: 'transparent' }}
      >
        <FrameSyncProbe onFrame={handleFrameSync} />
        <SceneFpsProbe sceneId={sceneId} isVisible={isVisible} />
        {isRestoring && (
          <SceneVerificationProbe
            lastFrameAtLoss={lastFrameAtLossRef.current}
            onVerified={handleRecoveryVerified}
          />
        )}
        {children}
      </Canvas>
    </div>
  );
}
