import React from 'react';
import { Sparkles, Cpu, Eye } from 'lucide-react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'card' | 'studio' | 'image-overlay' | 'chat-message' | 'palette';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'text',
}) => {
  if (variant === 'text') {
    return (
      <div
        className={`h-4 bg-gradient-to-r from-slate-800 via-slate-700/50 to-slate-800 rounded-md animate-pulse ${className}`}
      />
    );
  }

  if (variant === 'chat-message') {
    return (
      <div className="flex items-start gap-3 w-full">
        <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 shrink-0 animate-pulse">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="flex-1 space-y-2.5 p-4 rounded-xl bg-slate-900 border border-slate-800 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-1">
            <span className="h-3 w-24 bg-slate-800 rounded animate-pulse" />
            <span className="h-2 w-12 bg-blue-500/20 rounded animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 bg-slate-800 rounded w-11/12 animate-pulse" />
            <div className="h-3.5 bg-slate-800/80 rounded w-4/5 animate-pulse" />
            <div className="h-3.5 bg-slate-800/60 rounded w-2/3 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'image-overlay') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl z-20">
        {/* Subtle scanline */}
        <div className="absolute left-0 right-0 h-0.5 bg-blue-500/60 animate-[scanline-pulse_2s_ease-in-out_infinite]" />
        
        {/* Subtle Ghost Bounding Boxes */}
        <div className="absolute top-[20%] left-[15%] w-[45%] h-[35%] border border-dashed border-blue-400/60 rounded-md animate-pulse bg-blue-500/5 flex items-start justify-between p-1.5">
          <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-1 rounded border border-blue-800">
            PROCESSING TENSOR VECTORS...
          </span>
        </div>

        {/* Center Loading Badge */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px]">
          <div className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-sans text-xs flex items-center gap-2.5 shadow-xl">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span>Multimodal Vision Inference in Progress...</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'palette') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="h-10 rounded-lg bg-slate-800" />
            <div className="h-3 bg-slate-800 rounded w-3/4" />
            <div className="h-2.5 bg-slate-800/60 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'studio') {
    return (
      <div className="space-y-6">
        {/* Main Caption Skeleton */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
              <div className="h-4 w-40 bg-slate-800 rounded animate-pulse" />
            </div>
            <div className="h-5 w-24 bg-slate-800 rounded-full animate-pulse" />
          </div>

          <div className="space-y-2.5 pt-2">
            <div className="h-4 bg-slate-800 rounded w-full animate-pulse" />
            <div className="h-4 bg-slate-800/80 rounded w-11/12 animate-pulse" />
            <div className="h-4 bg-slate-800/70 rounded w-4/5 animate-pulse" />
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-6 w-20 bg-slate-800 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>

        {/* Dual Comparison Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="h-4 w-32 bg-slate-800 rounded animate-pulse" />
            <div className="space-y-2">
              <div className="h-3 bg-slate-800 rounded w-full animate-pulse" />
              <div className="h-3 bg-slate-800/80 rounded w-5/6 animate-pulse" />
            </div>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="h-4 w-44 bg-blue-500/20 rounded animate-pulse" />
            <div className="space-y-2">
              <div className="h-3 bg-slate-800 rounded w-full animate-pulse" />
              <div className="h-3 bg-slate-800/80 rounded w-5/6 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl bg-slate-900 border border-slate-800 p-4 animate-pulse ${className}`}
    />
  );
};
