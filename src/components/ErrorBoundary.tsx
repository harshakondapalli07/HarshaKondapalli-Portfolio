import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application Error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
          <div className="w-full max-w-md bg-surface-card border border-border-strong rounded-DEFAULT p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-error">
              <AlertTriangle className="w-5 h-5 shrink-0" strokeWidth={2} />
              <h1 className="font-headline text-headline-md text-on-surface">
                Something went wrong
              </h1>
            </div>
            <p className="font-body text-body-md text-on-surface-muted">
              A connection or rendering issue interrupted this view. Please reload the page to try again.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-5 py-3 rounded-DEFAULT font-label text-label-lg transition-colors duration-150"
            >
              <RotateCcw className="w-4 h-4" strokeWidth={2} />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
