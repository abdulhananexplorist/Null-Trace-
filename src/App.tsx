import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Github,
  Instagram,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import {
  MAX_LENGTH,
  MIN_LENGTH,
  obfuscatePassword,
} from './utils/obfuscator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RippleOverlay, useTactileRipple } from './components/TactileFeedback';
import { Toast, type ToastState } from './components/Toast';
import { useOnlineStatus } from './hooks/useOnlineStatus';

export default function App() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [urlSafeMode, setUrlSafeMode] = useState(false);
  const [outputValue, setOutputValue] = useState('');
  const [generationCount, setGenerationCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const isOnline = useOnlineStatus();

  const accordionRipple = useTactileRipple();
  const eyeRipple = useTactileRipple();
  const generateRipple = useTactileRipple();
  const clearRipple = useTactileRipple();
  const copyRipple = useTactileRipple();
  const heroGithubRipple = useTactileRipple();
  const heroInstaRipple = useTactileRipple();
  const footerGithubRipple = useTactileRipple();
  const footerInstaRipple = useTactileRipple();

  const showToast = useCallback(
    (message: string, variant: 'success' | 'error') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleOpenAndFocus = () => {
    setIsExpanded(true);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
  };

  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const len = inputValue.length;

    if (len < MIN_LENGTH || len > MAX_LENGTH) {
      showToast(
        `Input must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters.`,
        'error'
      );
      inputRef.current?.focus();
      return;
    }

    const result = obfuscatePassword(inputValue, urlSafeMode);
    setOutputValue(result);
    setGenerationCount((c) => c + 1);
    setCopied(false);
  };

  const handleToggleUrlSafe = () => {
    const nextUrlSafe = !urlSafeMode;
    setUrlSafeMode(nextUrlSafe);

    if (
      outputValue &&
      inputValue.length >= MIN_LENGTH &&
      inputValue.length <= MAX_LENGTH
    ) {
      setOutputValue(obfuscatePassword(inputValue, nextUrlSafe));
      setGenerationCount((c) => c + 1);
      setCopied(false);
    }
  };

  const handleCopy = async () => {
    if (!outputValue) return;
    try {
      await navigator.clipboard.writeText(outputValue);
      setCopied(true);
      showToast('Encrypted password copied!', 'success');
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      showToast('Unable to access clipboard in this browser.', 'error');
    }
  };

  const handleClear = () => {
    setInputValue('');
    setOutputValue('');
    setCopied(false);
    inputRef.current?.focus();
  };

  const lengthValid =
    inputValue.length >= MIN_LENGTH && inputValue.length <= MAX_LENGTH;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0B0E14] text-slate-100 overflow-x-hidden">
        {/* Top Bar — 3-Zone Contract */}
        <header className="border-b border-slate-800/80 bg-[#0B0E14]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 sm:gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
            {/* Zone 1: Brand wordmark */}
            <a
              href="#top"
              className="tactile-press inline-flex min-h-[44px] items-center gap-2.5 text-base font-semibold tracking-tight text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg px-1"
            >
              <svg
                className="h-6 w-6 shrink-0"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  width="32"
                  height="32"
                  rx="8"
                  fill="#121722"
                  stroke="#1E293B"
                  strokeWidth="1.5"
                />
                <circle
                  cx="16"
                  cy="16"
                  r="7.5"
                  stroke="#F1F5F9"
                  strokeWidth="2.2"
                />
                <line
                  x1="10.5"
                  y1="21.5"
                  x2="21.5"
                  y2="10.5"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Null Trace</span>
            </a>

            {/* Zone 2: Single-line navigation links */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400"
            >
              <a
                href="#generator"
                className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm py-1"
              >
                Generator
              </a>
              <a
                href="#privacy"
                className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm py-1"
              >
                Privacy
              </a>
              <a
                href="https://github.com/abdulhananexplorist/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm py-1"
              >
                GitHub
              </a>
              <a
                href="https://www.instagram.com/abdulhananexplorist/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm py-1"
              >
                Instagram
              </a>
            </nav>

            {/* Zone 3: Primary action */}
            <div className="flex items-center shrink-0">
              <PWAInstallButton onFallbackAction={handleOpenAndFocus} />
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main
          id="top"
          className="flex-1 mx-auto flex w-full max-w-5xl flex-col justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
        >
          {/* Hero Header & Developer Attribution */}
          <section className="animate-card-enter flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl [text-wrap:balance]">
                Null Trace
              </h1>
              <p className="mt-1.5 text-sm font-medium text-sky-400">
                Developed by Abdul Hanan Explorist
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Deterministic password obfuscation built for calm, repeatable
                local transforms with zero network activity and zero stored data.
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-400">
                <span>100% Client-Side</span>
                <span aria-hidden="true">·</span>
                <span>Zero Storage</span>
                <span aria-hidden="true">·</span>
                <span>Offline Ready</span>
              </div>
            </div>

            {/* Clean Social Links */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://github.com/abdulhananexplorist/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={heroGithubRipple.triggerRipple}
                aria-label="Abdul Hanan Explorist on GitHub"
                className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-800 bg-[#12161F] px-4 py-2 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
              >
                <RippleOverlay ripples={heroGithubRipple.ripples} tone="accent" />
                <Github className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.instagram.com/abdulhananexplorist/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={heroInstaRipple.triggerRipple}
                aria-label="Abdul Hanan Explorist on Instagram"
                className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-800 bg-[#12161F] px-4 py-2 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
              >
                <RippleOverlay ripples={heroInstaRipple.ripples} tone="accent" />
                <Instagram className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </section>

          {/* Core Generator Card */}
          <section
            id="generator"
            className="mt-7 sm:mt-9 animate-card-enter rounded-2xl border border-slate-800 bg-[#12161F] shadow-xl"
          >
            {/* Expandable Header Trigger */}
            <div className="p-3 sm:px-5 sm:py-4">
              <button
                type="button"
                onClick={(e) => {
                  accordionRipple.triggerRipple(e);
                  setIsExpanded((prev) => !prev);
                }}
                aria-expanded={isExpanded}
                aria-controls="generator-panel"
                className="tactile-press relative overflow-hidden flex min-h-[52px] w-full items-center justify-between gap-4 rounded-xl px-2.5 py-2 text-left hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer group"
              >
                <RippleOverlay ripples={accordionRipple.ripples} tone="accent" />
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0B0E14] text-sky-400 transition-colors group-hover:border-sky-500/40">
                    <KeyRound className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-base font-semibold text-slate-100 group-hover:text-sky-300 transition-colors duration-150">
                      Encrypt
                    </span>
                    <span className="block truncate text-xs text-slate-400">
                      {isExpanded
                        ? 'Enter 8–20 characters to generate a deterministic output'
                        : 'Tap to open the obfuscation generator'}
                    </span>
                  </div>
                </div>
                <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B0E14] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors group-hover:border-slate-700 group-hover:text-slate-100 whitespace-nowrap shrink-0">
                  <span>{isExpanded ? 'Collapse' : 'Open'}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ease-out ${
                      isExpanded ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>

            {/* Expandable Body */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id="generator-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: 0.26,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="overflow-hidden border-t border-slate-800/80"
                >
                  <form
                    onSubmit={handleGenerate}
                    className="grid gap-6 p-4 sm:p-7 lg:grid-cols-12 lg:gap-8"
                  >
                    {/* Left Column: Input & Controls */}
                    <div className="space-y-5 lg:col-span-7">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <label
                            htmlFor="passphrase-input"
                            className="text-sm font-medium text-slate-200"
                          >
                            Source passphrase
                          </label>
                          <div className="flex items-center gap-2 text-xs">
                            <span
                              className={
                                inputValue.length === 0
                                  ? 'text-slate-400'
                                  : lengthValid
                                    ? 'text-emerald-400'
                                    : 'text-amber-400'
                              }
                            >
                              {inputValue.length === 0
                                ? '8–20 characters'
                                : lengthValid
                                  ? 'Valid length'
                                  : 'Min 8 characters'}
                            </span>
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                            <span
                              className={`font-mono tabular-nums font-medium ${
                                lengthValid
                                  ? 'text-emerald-300'
                                  : 'text-slate-300'
                              }`}
                            >
                              {inputValue.length}/{MAX_LENGTH}
                            </span>
                          </div>
                        </div>

                        <div className="relative">
                          <input
                            ref={inputRef}
                            id="passphrase-input"
                            type={showPassword ? 'text' : 'password'}
                            maxLength={MAX_LENGTH}
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Enter 8 to 20 characters"
                            autoComplete="off"
                            spellCheck={false}
                            className="min-h-[48px] w-full rounded-xl border border-slate-700/90 bg-[#0B0E14] py-3 pl-4 pr-14 font-mono text-sm sm:text-base text-slate-100 placeholder:font-sans placeholder:text-slate-500 transition-colors duration-150 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              eyeRipple.triggerRipple(e);
                              setShowPassword((prev) => !prev);
                            }}
                            aria-label={
                              showPassword ? 'Hide passphrase' : 'Show passphrase'
                            }
                            className="tactile-press overflow-hidden absolute right-1.5 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                          >
                            <RippleOverlay ripples={eyeRipple.ripples} tone="accent" />
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* URL-Safe Mode Toggle */}
                      <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-800/90 bg-[#0B0E14]/70 px-4 py-3.5">
                        <div className="pr-2">
                          <label
                            htmlFor="url-safe-toggle"
                            className="block text-sm font-medium text-slate-200 cursor-pointer"
                          >
                            URL-safe mode
                          </label>
                          <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                            Restricts symbols to{' '}
                            <code className="font-mono text-slate-300">-_.~@</code>{' '}
                            and sanitizes output to{' '}
                            <code className="font-mono text-slate-300">
                              [A-Za-z0-9\-_.~@]
                            </code>
                            .
                          </p>
                        </div>
                        <button
                          id="url-safe-toggle"
                          type="button"
                          role="switch"
                          aria-checked={urlSafeMode}
                          onClick={handleToggleUrlSafe}
                          className={`tactile-press relative inline-flex h-7 w-12 min-h-[28px] shrink-0 items-center rounded-full border transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12161F] cursor-pointer ${
                            urlSafeMode
                              ? 'border-sky-400 bg-sky-500 shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                              : 'border-slate-700 bg-slate-800'
                          }`}
                        >
                          <span className="sr-only">Toggle URL-safe mode</span>
                          <motion.span
                            initial={false}
                            animate={{ x: urlSafeMode ? 23 : 3 }}
                            transition={{
                              type: 'spring',
                              stiffness: 520,
                              damping: 32,
                            }}
                            className="inline-block h-5 w-5 rounded-full bg-white shadow-sm"
                          />
                        </button>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="submit"
                          onClick={generateRipple.triggerRipple}
                          className="tactile-press relative overflow-hidden inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12161F] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RippleOverlay ripples={generateRipple.ripples} tone="light" />
                          <Lock className="h-4 w-4" aria-hidden="true" />
                          <span>Generate</span>
                        </button>

                        {(inputValue.length > 0 || outputValue.length > 0) && (
                          <button
                            type="button"
                            onClick={(e) => {
                              clearRipple.triggerRipple(e);
                              handleClear();
                            }}
                            className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-600 hover:bg-slate-800/60 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <RippleOverlay ripples={clearRipple.ripples} tone="accent" />
                            <RotateCcw className="h-4 w-4" aria-hidden="true" />
                            <span>Clear</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Obfuscated Output */}
                    <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B0E14] p-4 sm:p-5 lg:col-span-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-slate-200">
                            Obfuscated output
                          </span>
                          {outputValue && (
                            <span className="font-mono text-xs tabular-nums text-slate-400">
                              {outputValue.length} chars
                            </span>
                          )}
                        </div>

                        <div
                          key={generationCount}
                          className={`mt-4 flex min-h-[88px] items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                            outputValue
                              ? 'animate-output-reveal border-sky-500/35 bg-[#121926]'
                              : 'border-slate-800/90 bg-[#10141C]'
                          }`}
                        >
                          {outputValue ? (
                            <output
                              htmlFor="passphrase-input"
                              className="font-mono text-base font-medium tracking-wide text-slate-50 break-all select-all"
                            >
                              {outputValue}
                            </output>
                          ) : (
                            <span className="text-sm text-slate-500">
                              Generated string will appear here.
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                        <span className="text-xs text-slate-400">
                          {urlSafeMode ? 'URL-safe charset' : 'Standard charset'}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            copyRipple.triggerRipple(e);
                            handleCopy();
                          }}
                          disabled={!outputValue}
                          className={`tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                            outputValue
                              ? 'border border-slate-700 bg-slate-800/85 text-slate-100 hover:border-slate-500 hover:bg-slate-800 hover:shadow-[0_0_16px_rgba(56,189,248,0.16)] cursor-pointer'
                              : 'border border-slate-800 bg-slate-900/40 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <RippleOverlay ripples={copyRipple.ripples} tone="accent" />
                          {copied ? (
                            <>
                              <Check
                                className="h-4 w-4 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </main>

        {/* Compact Footer with Privacy & Disclaimer + Developer Copyright + Social Links */}
        <footer
          id="privacy"
          className="border-t border-slate-800/80 bg-[#0B0E14]"
        >
          <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 space-y-4">
            {/* Compact Privacy & Disclaimer Note */}
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400">
              <ShieldCheck
                className="h-4 w-4 text-sky-400 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p>
                <span className="font-medium text-slate-200">
                  Privacy & Disclaimer:
                </span>{' '}
                Runs 100% locally in your browser with zero storage or network
                transmission. Null Trace performs deterministic obfuscation
                rather than cryptographic encryption—identical inputs under the
                same mode always produce the same output.
              </p>
            </div>

            {/* Copyright & Social Links */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-800/60 pt-4 text-sm text-slate-400 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-300">
                <span>
                  © 2026 Null Trace by Abdul Hanan Explorist. All rights reserved.
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>
                  Built by{' '}
                  <a
                    href="https://abdulhananexplorist.vercel.app/"
                    target="_blank"
                    rel="noopener"
                    className="font-medium text-sky-400 underline decoration-sky-400/40 underline-offset-4 transition-colors duration-150 hover:text-sky-300 hover:decoration-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                  >
                    Abdul Hanan Explorist
                  </a>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/abdulhananexplorist/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={footerGithubRipple.triggerRipple}
                  className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-800/80 bg-[#12161F] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                >
                  <RippleOverlay
                    ripples={footerGithubRipple.ripples}
                    tone="accent"
                  />
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.instagram.com/abdulhananexplorist/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={footerInstaRipple.triggerRipple}
                  className="tactile-press relative overflow-hidden inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-800/80 bg-[#12161F] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:border-slate-600 hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 whitespace-nowrap shrink-0"
                >
                  <RippleOverlay
                    ripples={footerInstaRipple.ripples}
                    tone="accent"
                  />
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Offline Indicator */}
        {!isOnline && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-[#1B1710]/95 px-3.5 py-2 text-xs font-medium text-amber-200 shadow-lg backdrop-blur-md"
          >
            <WifiOff className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>Offline — running locally from cache</span>
          </div>
        )}

        {/* Toast Notifications */}
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
