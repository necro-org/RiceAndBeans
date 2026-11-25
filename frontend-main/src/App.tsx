import CssBaseline from "@mui/material/CssBaseline";

import QueryClientProvider from "@providers/QueryClientProvider";
import ThemeProvider from "@providers/ThemeProvider";
import RouterProvider from "@providers/RouterProvider";
import ToastProvider from "@providers/ToastProvider";
import AuthProvider from "@providers/AuthProvider";

export default function App() {
  return (
    <QueryClientProvider>
      <ThemeProvider>
        <ToastProvider>
          <CssBaseline />
          <AuthProvider>
            <RouterProvider />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
