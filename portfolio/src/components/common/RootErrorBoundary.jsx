import React, { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Silently capture or log to telemetry
    if (typeof console !== 'undefined') {
      console.warn('Recovered from component crash:', error, errorInfo);
    }
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF8EE] text-[#243E32] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl bg-[#F6F1E2] border border-[#243E32]/15 p-8 text-center shadow-lg">
            <div className="w-12 h-12 rounded-2xl bg-[#D45A45]/15 text-[#D45A45] flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display font-bold text-2xl text-[#243E32]">
              A hiccup in Tiny Tech Town
            </h1>
            <p className="mt-2 text-sm text-[#466155] leading-relaxed">
              An unexpected display glitch occurred. The town engine has been paused so you can reload cleanly.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#244C3C] text-[#FBF8EE] text-sm font-semibold hover:bg-[#1a382c] transition-colors cursor-pointer shadow-sm"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reload Town</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
