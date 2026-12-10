import { Component } from 'react';

/**
 * Fallback boundary to prevent a hard blank-page crash if a mobile browser
 * extension or WebView throws an unexpected rendering exception.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#101010] flex items-center justify-center px-6 text-center">
          <div className="max-w-sm space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F4511E]">
              Ramees C
            </p>
            <h1 className="text-xl font-extrabold uppercase tracking-tight">
              Something went wrong
            </h1>
            <p className="text-sm text-[#555555]">
              Please reload the page to restore the portfolio view.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#101010] text-white text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-[#F4511E] active:bg-[#F4511E] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
