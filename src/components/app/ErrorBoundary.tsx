import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { reportError } from "@/lib/crashReporting";

interface Props {
  children: ReactNode;
  /** Called when the person taps "Try again". Defaults to reloading the app. */
  onReset?: () => void;
}

interface State {
  hasError: boolean;
}

/**
 * Catches render errors so a bug shows a plain-language screen instead of a
 * blank white app, and sends the error to crash reporting when it's on.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportError(error, { componentStack: info.componentStack });
  }

  private reset = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) this.props.onReset();
    else window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div role="alert" className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-sm text-center space-y-4">
          <h1 className="text-xl font-semibold">Something went wrong</h1>
          <p className="text-base text-muted-foreground">
            Sorry, this screen stopped working. Tap Try again to reload it.
          </p>
          <Button className="min-h-11 w-full" onClick={this.reset}>
            Try again
          </Button>
        </div>
      </div>
    );
  }
}
