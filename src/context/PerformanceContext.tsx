'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';

export type QualityTier = 'high' | 'balanced' | 'low';
export type WebGLCapability = 'unknown' | 'available' | 'unavailable';

export interface PerformanceSettings {
  tier: QualityTier;
  dpr: number;
  maxParticles: number;
  geometryDetailFactor: number;
  enablePostProcessing: boolean;
  enableEnvironmentMap: boolean;
}

interface PerformanceContextType {
  webglCapability: WebGLCapability;
  qualityTier: QualityTier;
  settings: PerformanceSettings;
  reducedMotion: boolean;
  setQualityTier: (tier: QualityTier) => void;
  reportCanvasInitResult: (sceneId: string, success: boolean) => void;
  reportFpsSample: (sceneId: string, fps: number, isVisible: boolean) => void;
}

const TIER_SETTINGS: Record<QualityTier, PerformanceSettings> = {
  high: {
    tier: 'high',
    dpr: 1.5,
    maxParticles: 300,
    geometryDetailFactor: 1.0,
    enablePostProcessing: true,
    enableEnvironmentMap: true,
  },
  balanced: {
    tier: 'balanced',
    dpr: 1.25,
    maxParticles: 180,
    geometryDetailFactor: 0.75,
    enablePostProcessing: true,
    enableEnvironmentMap: true,
  },
  low: {
    tier: 'low',
    dpr: 1.0,
    maxParticles: 60,
    geometryDetailFactor: 0.5,
    enablePostProcessing: false,
    enableEnvironmentMap: false,
  },
};

const PerformanceContext = createContext<PerformanceContextType | null>(null);

export function PerformanceProvider({ children }: { children: React.ReactNode }) {
  const [webglCapability, setWebglCapability] = useState<WebGLCapability>('unknown');
  const [qualityTier, setQualityTierState] = useState<QualityTier>('balanced');
  const currentTierRef = useRef<QualityTier>('balanced');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const sceneStatusRef = useRef<Map<string, boolean>>(new Map());
  const currentWindowSamplesRef = useRef<
    Map<string, { lastUpdated: number; frameTimes: number[]; timestamps: number[] }>
  >(new Map());
  const windowStartTimeRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : 0
  );
  const cooldownUntilRef = useRef<number>(0);
  const lowTierDropWindowsRef = useRef<number>(0);
  const highTierRecoveryWindowsRef = useRef<number>(0);
  const visibilityRef = useRef<boolean>(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );

  // Document visibility handling (background tabs)
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      const isVisible = document.visibilityState === 'visible';
      visibilityRef.current = isVisible;

      // On both hidden and return-to-visible: discard samples and reset window
      currentWindowSamplesRef.current.clear();
      lowTierDropWindowsRef.current = 0;
      highTierRecoveryWindowsRef.current = 0;
      windowStartTimeRef.current = performance.now();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Reduced motion media query (browser-only)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    motionQuery.addEventListener('change', handler);
    return () => {
      motionQuery.removeEventListener('change', handler);
    };
  }, []);

  // WebGL capability reporting from scenes
  const reportCanvasInitResult = useCallback((sceneId: string, success: boolean) => {
    sceneStatusRef.current.set(sceneId, success);
    const statuses = Array.from(sceneStatusRef.current.values());
    const anyAvailable = statuses.some((s) => s);
    const allFailed = statuses.length > 0 && statuses.every((s) => !s);

    if (anyAvailable) {
      setWebglCapability('available');
    } else if (allFailed) {
      setWebglCapability('unavailable');
    }
  }, []);

  // Frame-time sampling and quality adaptation
  const reportFpsSample = useCallback(
    (sceneId: string, fps: number, isVisible: boolean) => {
      // Discard if document is hidden, scene is not visible, or invalid FPS
      if (!visibilityRef.current || !isVisible || fps <= 0 || fps > 240 || !Number.isFinite(fps)) {
        return;
      }

      const now = performance.now();

      // Cooldown handling: return early while cooling down
      if (now < cooldownUntilRef.current) {
        return;
      }

      // Reset counters and window on first sample after cooldown expiration
      if (cooldownUntilRef.current !== 0) {
        cooldownUntilRef.current = 0;
        windowStartTimeRef.current = now;
        currentWindowSamplesRef.current.clear();
        lowTierDropWindowsRef.current = 0;
        highTierRecoveryWindowsRef.current = 0;
      }

      const frameTimeMs = 1000 / fps;
      // Discard individual frames longer than 500ms (tab switch / background suspension)
      if (frameTimeMs > 500) return;

      const sceneData = currentWindowSamplesRef.current.get(sceneId) || {
        lastUpdated: now,
        timestamps: [],
        frameTimes: [],
      };
      sceneData.lastUpdated = now;
      sceneData.timestamps.push(now);
      sceneData.frameTimes.push(frameTimeMs);
      currentWindowSamplesRef.current.set(sceneId, sceneData);

      // Check if 2,500ms window clock has elapsed
      if (now - windowStartTimeRef.current >= 2500) {
        const currentWindowStart = windowStartTimeRef.current;
        windowStartTimeRef.current = now;

        // Snapshot current samples before clearing
        const activeEntries = Array.from(currentWindowSamplesRef.current.entries());
        currentWindowSamplesRef.current.clear();

        let worstMedian = 0;
        let worstSceneId = '';
        let validSceneMeasured = false;

        for (const [id, data] of activeEntries) {
          // Discard scenes that stopped reporting within the last 1,000ms (hidden/scrolled away)
          if (now - data.lastUpdated > 1000) continue;

          const validSamples = data.frameTimes.filter((ft) => ft >= 4 && ft <= 500);
          if (validSamples.length < 15) continue;

          // Dual-layer distribution validation:
          // A. Partition window into 5 equal 500ms time buckets. At least 4 of 5 must contain samples.
          const bucketCounts = [0, 0, 0, 0, 0];
          for (const t of data.timestamps) {
            const offset = t - currentWindowStart;
            const bucketIdx = Math.min(4, Math.max(0, Math.floor(offset / 500)));
            bucketCounts[bucketIdx]++;
          }
          const filledBuckets = bucketCounts.filter((c) => c > 0).length;
          if (filledBuckets < 4) continue;

          // B. Maximum gap between consecutive timestamps must not exceed 1,000ms
          const sortedTimestamps = [...data.timestamps].sort((a, b) => a - b);
          let maxGap = 0;
          for (let i = 1; i < sortedTimestamps.length; i++) {
            const gap = sortedTimestamps[i] - sortedTimestamps[i - 1];
            if (gap > maxGap) maxGap = gap;
          }
          if (maxGap > 1000) continue;

          validSceneMeasured = true;
          const sorted = [...validSamples].sort((a, b) => a - b);
          const median = sorted[Math.floor(sorted.length / 2)];

          if (median > worstMedian) {
            worstMedian = median;
            worstSceneId = id;
          }
        }

        // If no valid visible-scene measurement was made, reset consecutive counters immediately
        if (!validSceneMeasured || !worstSceneId || worstMedian <= 0) {
          lowTierDropWindowsRef.current = 0;
          highTierRecoveryWindowsRef.current = 0;
          return;
        }

        // Pure procedural adaptation logic reading synchronized currentTierRef
        const currentTier = currentTierRef.current;
        let nextTier = currentTier;

        if (currentTier === 'high') {
          if (worstMedian > 22.2) {
            // > 22.2ms (< 45 FPS)
            lowTierDropWindowsRef.current += 1;
            if (lowTierDropWindowsRef.current >= 2) {
              nextTier = 'balanced';
              lowTierDropWindowsRef.current = 0;
              highTierRecoveryWindowsRef.current = 0;
              cooldownUntilRef.current = performance.now() + 6000;
              currentWindowSamplesRef.current.clear();
            }
          } else {
            lowTierDropWindowsRef.current = 0;
          }
        } else if (currentTier === 'balanced') {
          if (worstMedian > 35.7) {
            // > 35.7ms (< 28 FPS)
            lowTierDropWindowsRef.current += 1;
            if (lowTierDropWindowsRef.current >= 2) {
              nextTier = 'low';
              lowTierDropWindowsRef.current = 0;
              highTierRecoveryWindowsRef.current = 0;
              cooldownUntilRef.current = performance.now() + 6000;
              currentWindowSamplesRef.current.clear();
            }
          } else if (worstMedian <= 17.5) {
            // <= 17.5ms (>= 57 FPS)
            highTierRecoveryWindowsRef.current += 1;
            if (highTierRecoveryWindowsRef.current >= 3) {
              nextTier = 'high';
              highTierRecoveryWindowsRef.current = 0;
              lowTierDropWindowsRef.current = 0;
              cooldownUntilRef.current = performance.now() + 10000;
              currentWindowSamplesRef.current.clear();
            }
          } else {
            lowTierDropWindowsRef.current = 0;
            highTierRecoveryWindowsRef.current = 0;
          }
        } else if (currentTier === 'low') {
          if (worstMedian <= 20.8) {
            // <= 20.8ms (>= 48 FPS)
            highTierRecoveryWindowsRef.current += 1;
            if (highTierRecoveryWindowsRef.current >= 4) {
              nextTier = 'balanced';
              highTierRecoveryWindowsRef.current = 0;
              lowTierDropWindowsRef.current = 0;
              cooldownUntilRef.current = performance.now() + 10000;
              currentWindowSamplesRef.current.clear();
            }
          } else {
            highTierRecoveryWindowsRef.current = 0;
          }
        }

        // Pure state dispatch only when tier changes
        if (nextTier !== currentTier) {
          currentTierRef.current = nextTier;
          setQualityTierState(nextTier);
        }
      }
    },
    []
  );

  const setQualityTier = useCallback((tier: QualityTier) => {
    currentTierRef.current = tier;
    setQualityTierState(tier);
    cooldownUntilRef.current = performance.now() + 30000;
    currentWindowSamplesRef.current.clear();
    lowTierDropWindowsRef.current = 0;
    highTierRecoveryWindowsRef.current = 0;
  }, []);

  const settings = useMemo(() => TIER_SETTINGS[qualityTier], [qualityTier]);

  const value = useMemo(
    () => ({
      webglCapability,
      qualityTier,
      settings,
      reducedMotion,
      setQualityTier,
      reportCanvasInitResult,
      reportFpsSample,
    }),
    [
      webglCapability,
      qualityTier,
      settings,
      reducedMotion,
      setQualityTier,
      reportCanvasInitResult,
      reportFpsSample,
    ]
  );

  return <PerformanceContext.Provider value={value}>{children}</PerformanceContext.Provider>;
}

export function usePerformance(): PerformanceContextType {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error('usePerformance must be used within a PerformanceProvider');
  }
  return context;
}
