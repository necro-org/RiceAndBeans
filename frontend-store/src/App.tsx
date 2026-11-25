import QueryClientProvider from "@providers/QueryClientProvider";
import RouterProvider from "@providers/RouterProvider";

export default function App() {
  return (
    <QueryClientProvider>
      <RouterProvider />
    </QueryClientProvider>
  );
}
