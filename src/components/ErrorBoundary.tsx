import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F7F1] text-[#123D29] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#FDFCF8] border border-[#B99A62]/40 border-t-[3px] border-t-[#123D29] rounded-[4px] p-8 text-center space-y-4 shadow-md">
            <h1 className="font-display text-[28px] text-[#123D29]">
              Something went wrong
            </h1>
            <p className="text-[14.5px] leading-[1.65] text-[#4A5B52]">
              Please reload the page. If this keeps happening after connecting
              Firebase, check that your database and Storage rules are active.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[48px] px-7 py-2.5 bg-[#123D29] hover:bg-[#1B5138] text-[#FFFFFF] text-[14px] font-semibold rounded-[4px] cursor-pointer"
            >
              Reload Website
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
