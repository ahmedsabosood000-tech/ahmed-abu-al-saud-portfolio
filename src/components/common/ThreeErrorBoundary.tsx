'use client';

import React, { Component, ReactNode, ErrorInfo } from 'react';

interface ThreeErrorBoundaryProps {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface ThreeErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ThreeErrorBoundary extends Component<
  ThreeErrorBoundaryProps,
  ThreeErrorBoundaryState
> {
  state: ThreeErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ThreeErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[ThreeErrorBoundary] 3D scene runtime failure caught:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default sleek 2D fallback matching dark portfolio aesthetic
      return (
        <div className="w-full h-full flex items-center justify-center bg-black/80 border border-zinc-900/60 p-6 text-center select-none">
          <div className="flex flex-col items-center gap-2 max-w-sm">
            <div className="w-8 h-8 rounded-full border border-zinc-700/60 flex items-center justify-center text-zinc-500 font-mono text-xs">
              3D
            </div>
            <p className="text-xs uppercase font-mono tracking-widest text-zinc-400">
              Interactive 3D Viewport Standby
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
