import React from 'react';
import { BUSINESS_INFO } from '../data/content';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Log cleanly without crashing or exposing sensitive details to visitors
    if (typeof console !== 'undefined' && console.error) {
      console.error('Application render error:', error, info.componentStack);
    }
  }

  handleReload = () => {
    try {
      window.location.reload();
    } catch {
      this.setState({ hasError: false });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#030508] text-slate-100 flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full rounded-2xl border border-cyan-500/30 bg-slate-950/95 p-8 space-y-5 shadow-2xl">
            <h1 className="text-2xl font-heading font-black text-white tracking-tight uppercase">
              {BUSINESS_INFO.name}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Something interrupted loading the page on this browser. Please tap below to reload or text us directly to book your detail.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-heading font-bold text-sm uppercase tracking-wider cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href={BUSINESS_INFO.smsLink}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 border border-cyan-500/40 text-cyan-300 font-heading font-bold text-sm uppercase tracking-wider"
              >
                Text {BUSINESS_INFO.displayPhone}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
