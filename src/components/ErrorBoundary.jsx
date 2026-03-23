import { Component } from 'react';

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
        <div className="min-h-screen bg-[#0e0e0e] flex flex-col items-center justify-center px-6 text-center">
          <h1 className="font-headline text-6xl font-black text-[#FFCC00] mb-6">Oops</h1>
          <p className="text-neutral-400 text-lg mb-8 max-w-md">
            Something went wrong. Please refresh the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#FFCC00] text-black px-10 py-4 font-headline font-bold tracking-widest uppercase text-sm hover:bg-yellow-400 transition-colors"
          >
            Refresh
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
