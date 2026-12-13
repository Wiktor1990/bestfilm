import { Component, type ErrorInfo, type ReactNode } from "react";
import { Alert, Box, Button, Typography } from "@mui/material";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary:", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box sx={{ py: 8, display: "flex", justifyContent: "center" }}>
          <Alert
            severity="error"
            sx={{ maxWidth: 520, width: "100%" }}
            action={
              <Button color="inherit" size="small" onClick={this.handleReset}>
                Повторить
              </Button>
            }
          >
            <Typography sx={{ fontWeight: 700 }}>Что-то пошло не так</Typography>
            <Typography variant="body2">
              Попробуйте обновить страницу или перейти в другой раздел.
            </Typography>
          </Alert>
        </Box>
      );
    }

    return this.props.children;
  }
}
