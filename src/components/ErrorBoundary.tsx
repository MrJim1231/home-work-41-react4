import { Component } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <p style={{ color: "red" }}>
          ❌ Сталася помилка: {this.state.error?.message}
        </p>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
