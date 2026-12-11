import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { RippleOverlay, useTactileRipple } from './TactileFeedback';

interface PWAInstallButtonProps {
  onFallbackAction?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  onFallbackAction,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { ripples, triggerRipple } = useTactileRipple();

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={(e) => {
          triggerRipple(e);
          install();
        }}
        className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RippleOverlay ripples={ripples} tone="light" />
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={(e) => {
            triggerRipple(e);
            setShowIOSGuide(true);
          }}
          className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-100 hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RippleOverlay ripples={ripples} tone="accent" />
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Install on iOS</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-[#12161F] p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <h3
                  id="ios-install-title"
                  className="text-base font-semibold text-slate-100"
                >
                  Install Null Trace on iOS
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="tactile-press flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-sky-400 mt-0.5">01.</span>
                  <span>
                    Tap the{' '}
                    <span className="inline-flex items-center gap-1 font-medium text-slate-100">
                      <Share className="h-3.5 w-3.5" aria-hidden="true" /> Share
                    </span>{' '}
                    button in Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-sky-400 mt-0.5">02.</span>
                  <span>
                    Scroll down and choose{' '}
                    <span className="font-medium text-slate-100">
                      Add to Home Screen
                    </span>
                    .
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="tactile-press mt-5 min-h-[44px] w-full rounded-xl bg-slate-800 py-2.5 text-sm font-medium text-slate-100 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (onFallbackAction) {
    return (
      <button
        type="button"
        onClick={(e) => {
          triggerRipple(e);
          onFallbackAction();
        }}
        className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center justify-center rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0E14] whitespace-nowrap shrink-0 cursor-pointer"
      >
        <RippleOverlay ripples={ripples} tone="light" />
        <span>Encrypt</span>
      </button>
    );
  }

  return null;
};
