import { Component } from 'react';
import get from 'lodash/get';
import ErrorPage from '@/pages/ErrorPage';

class ErrorBoundary extends Component {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: any, errorInfo: any) {
    // logErrorToMyService(error, errorInfo);
    console.warn(error, errorInfo);
  }

  override render() {
    if (get(this.state, 'hasError')) {
      return <ErrorPage />;
    }

    return get(this.props, 'children') ?? null;
  }
}

export default ErrorBoundary;
