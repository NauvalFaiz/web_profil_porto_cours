import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-red-900/20 border border-red-500/50 rounded-3xl text-red-400 text-center">
          <svg className="w-12 h-12 mb-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-lg font-bold mb-2">Failed to load 3D Component</h3>
          <p className="text-sm opacity-80 max-w-xs">
            {this.state.error?.message || "An error occurred."}
          </p>
          <p className="text-xs opacity-60 mt-4">
            (Hint: Make sure card.glb and lanyard.png are in the public/assets/ folder)
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
